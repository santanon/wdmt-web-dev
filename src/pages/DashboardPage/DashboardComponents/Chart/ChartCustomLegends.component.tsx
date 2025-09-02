import { type IChartCustomLegendsProps } from "pages/DashboardPage/dashboard";
import { useTranslation } from "react-i18next";

export default function ChartCustomLegends({
    labels,
    datasets,
    toggleVisibility,
    isLegendRight,
    isOverview
}: IChartCustomLegendsProps) {
    const { t } = useTranslation();
    // Check if the datasets and their properties are defined
    if (!labels || datasets.length === 0 || !datasets[0].backgroundColor) {
        return null;
    }
    const backgroundColors = datasets[0].backgroundColor as string[];
    const datasetsArrayData = datasets[0]?.data as number[];
    const datasetsArrayCars = datasets[0]?.cars as number[];

    return (
        <aside
            className={
                isOverview ? "w-full" : "w-100 min-w-[12.5rem] w-full ml-3"
            }
        >
            <div
                className={
                    isOverview ? "grid grid-cols-2 gap-2" : "flex flex-col"
                }
            >
                {datasetsArrayData.map((value, index) => {
                    const isVisible = value > 0;
                    return (
                        <div
                            key={labels[index] as string}
                            className={
                                isLegendRight
                                    ? "lg:ms-3 flex items-center justify-between my-2 text-sm"
                                    : "flex items-center justify-between my-1 text-sm"
                            }
                            onClick={() => toggleVisibility(index)}
                            style={{
                                color: backgroundColors[index],
                                opacity: isVisible ? 1 : 0.5
                            }}
                        >
                            <div className="flex items-center">
                                <div
                                    className="legend-color me-2.5"
                                    style={{
                                        backgroundColor:
                                            backgroundColors[index],
                                        opacity: isVisible ? 1 : 0.5
                                    }}
                                />
                                <p className="text-base">
                                    {labels[index] as string}
                                </p>
                            </div>
                            {isOverview ? null : (
                                <p className="text-base">
                                    {isVisible
                                        ? `${datasetsArrayCars[
                                              index
                                          ].toLocaleString()} ${t(
                                              "dashboard-suffix-car"
                                          )}`
                                        : ""}
                                </p>
                            )}
                        </div>
                    );
                })}
            </div>
        </aside>
    );
}
