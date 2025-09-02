import React from "react";
import { Line } from "react-chartjs-2";
import {
  ChartOptions ,
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  Title,
} from "chart.js";
import zoomPlugin from "chartjs-plugin-zoom";
import { useTranslation } from "react-i18next";

ChartJS.register(LineElement, CategoryScale, LinearScale, Title, zoomPlugin);

interface DataPoint {
  S_date: string;
  Speed: number;
}

interface IdleLineChartProps {
  data: DataPoint[];
  plateNumber: string; // เพิ่มทะเบียนรถเป็น props
  chartId: string;
}

const IdleLineChart: React.FC<IdleLineChartProps> = ({ data, plateNumber, chartId}) => {
  const { t } = useTranslation();

  // Convert data into chart format
  const formatDateTimeUTC = (date: Date): string => {
    const year = date.getUTCFullYear();
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const day = String(date.getUTCDate()).padStart(2, "0");
    const hours = String(date.getUTCHours()).padStart(2, "0");
    const minutes = String(date.getUTCMinutes()).padStart(2, "0");
    const seconds = String(date.getUTCSeconds()).padStart(2, "0");
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  };

  const chartData = {
    labels: data.map((d) => formatDateTimeUTC(new Date(d.S_date))),
    datasets: [
      {
        label: `${plateNumber}`,
        data: data.map((d) => d.Speed),
        borderColor: "rgba(75, 192, 192, 1)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        borderWidth: 1,
      },
    ],
  };

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false, // ทำให้กราฟไม่รักษาสัดส่วนแบบปกติ
    plugins: {
      zoom: {
        pan: {
          enabled: true,
          mode: "x", // สามารถ pan ได้ทั้ง x และ y axes
        },
        zoom: {
          wheel: {
            enabled: true, // เปิดการซูมด้วย scroll wheel
          },
          pinch: {
            enabled: true, // เปิดการซูมด้วย touch gestures
          },
          mode: "x", // ซูมได้ทั้ง x และ y axes
        },
      },
      datalabels: {
        display: false, // Disable the data labels
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: `${t("text-DateTime")} (yyyy-mm-dd hh:mm:ss)`,
        },
        ticks: {
          autoSkip: true, // ใช้สำหรับการจัดการ label ที่แน่นเกินไป
          maxRotation: 45, // หมุน label ในแกน X
          minRotation: 45,
        },
      },
      y: {
        title: {
          display: true,
          text: `${t("text-Speeding")}`,
        },
        beginAtZero: true,
        suggestedMax: Math.max(...data.map((d) => d.Speed)) + 10,
      },
    },
  };

  return (
    <div id={chartId} style={{ width: "100%", height: "500px" }}>
      <Line data={chartData} options={options} />
    </div>
  );
};

export default IdleLineChart;
