import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  BarElement,
  TimeScale,
  TimeSeriesScale,
  BarController,
  LineController,
  ChartData,
  ArcElement,
} from "chart.js";
import { Chart } from "react-chartjs-2";
import zoomPlugin from "chartjs-plugin-zoom";
import { useRef } from "react";
import { Button, Card } from "@mui/material";
import { ArrowLeft, ArrowRight, RestartAlt } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import useStackLineChartOptions from "pages/DashboardPage/options/StackLineChart.options";

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  BarController,
  Title,
  Tooltip,
  Legend,
  Filler,
  zoomPlugin,
  TimeScale,
  TimeSeriesScale,
  BarController,
  LineController
);

interface Props {
  max?: number;
  min?: number;
  xAxisName?: string;
  yAxisName?: string;
  datasets?: ChartData["datasets"];
  labels?: ChartData["labels"];
  afterBodyCallback?: (
    context: [{ [key: string]: unknown }]
  ) => string | undefined;
  labelCallback?: (context: { [key: string]: unknown }) => string;
  chartTitle?: string;
  interactionMode?: "index" | "nearest";
  additionalInfo?: string[];
}

export default function CustomChart({
  labels,
  max,
  xAxisName,
  yAxisName,
  datasets,
  afterBodyCallback,
  labelCallback,
  chartTitle,
  min,
  interactionMode,
  additionalInfo,
}: Props) {
  const { t } = useTranslation();
  const { verticalLinePlugin } = useStackLineChartOptions();

  const chartElem = useRef<ChartJS>();

  const zoomOptions = {
    zoom: {
      drag: {
        enabled: true,
      },
      mode: "x",
    },
    pan: {
      enabled: true,
      mode: "x",
      modifierKey: "ctrl",
    },
  };

  const data = {
    labels: labels || [],
    datasets: datasets || [],
  };

  const options = {
    data: data,
    interaction: {
      intersect: false,
      mode: interactionMode || "nearest",
      axis: "xy",
    },

    scales: {
      y: {
        min: min || 0, // Minimum value for y-axis
        max: max || 100, // Maximum value for y-axis
        // You can also include other y-axis scale options here
        title: {
          display: true,
          text: yAxisName || "",
          font: {
            size: 15,
          },
        },
        ticks: {
          font: {
            size: 15,
          },
        },
      },
      x: {
        title: {
          display: true,
          text: xAxisName || "",
          font: {
            size: 15,
          },
        },
        ticks: {
          font: {
            size: 15,
          },
          maxTicksLimit: 20,
        },
      },
    },

    plugins: {
      zoom: zoomOptions,
      legend: {
        position: "top" as const,
        labels: {
          font: {
            size: 15,
          },
        },
      },
      title: {
        display: true,
        text: chartTitle || t("data-not-found"),
        font: {
          size: 15,
        },
      },
      datalabels: {
        display: false, // Disable the data labels
      },
      tooltip: {
        callbacks: {
          label: labelCallback || (() => ""),
          afterBody: afterBodyCallback || (() => ""),
        },
        titleFont: {
          size: 15,
        },
        bodyFont: {
          size: 15,
        },
        footerFont: {
          size: 15, // there is no footer by default
        },
      },
    },
  };

  const resetZoom = () => {
    if (chartElem && chartElem.current) {
      chartElem.current.resetZoom();
    }
  };

  const panLeft = () => {
    if (chartElem && chartElem.current) {
      chartElem.current.pan({ x: 300 }, undefined, "default");
    }
  };

  const panRight = () => {
    if (chartElem && chartElem.current) {
      chartElem.current.pan({ x: -300 }, undefined, "default");
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="border shadow-sm rounded-sm relative">
        <>
          {
            // @ts-expect-error งงหลาย
            <Chart options={options}
              data={data}
              ref={chartElem}
              plugins={[verticalLinePlugin]}
            />
          }

          {additionalInfo ? (
            <Card
              className={`absolute top-16 right-3 px-3 py-2
                          opacity-50 hover:opacity-100
                          transition-opacity
              `}
            >
              {additionalInfo.map((elem) => (
                <p>{elem}</p>
              ))}
            </Card>
          ) : null}
        </>
      </div>
      <div className={`w-full flex justify-center gap-5`}>
        <Button
          variant="contained"
          onClick={resetZoom}
          startIcon={<RestartAlt />}
          sx={{
            backgroundColor: "rgb(240,244,244)",
            color: "rgb(49, 52, 56)",
            ":hover": {
              color: "white",
            },
          }}
        >
          {t("reset-zoom")}
        </Button>
        <Button
          variant="contained"
          onClick={panLeft}
          startIcon={<ArrowLeft />}
          sx={{
            backgroundColor: "rgb(240,244,244)",
            color: "rgb(49, 52, 56)",
            ":hover": {
              color: "white",
            },
          }}
        >
          {t("pan-left")}
        </Button>
        <Button
          variant="contained"
          onClick={panRight}
          endIcon={<ArrowRight />}
          sx={{
            backgroundColor: "rgb(240,244,244)",
            color: "rgb(49, 52, 56)",
            ":hover": {
              color: "white",
            },
          }}
        >
          {t("pan-right")}
        </Button>
      </div>
    </div>
  );
}
