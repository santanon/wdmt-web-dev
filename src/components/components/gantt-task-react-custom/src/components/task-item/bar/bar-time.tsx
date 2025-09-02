import React from "react";
import { getProgressPoint } from "../../../helpers/bar-helper";
import { BarDisplay } from "./bar-display";
import { BarDateHandle } from "./bar-date-handle";
import { BarProgressHandle } from "./bar-progress-handle";
import { TaskItemProps } from "../task-item";
import styles from "./bar.module.css";

export const BarTime: React.FC<TaskItemProps> = ({
  task,
  isProgressChangeable,
  isDateChangeable,
  rtl,
  onEventStart,
  isSelected,
}) => {
  const progressPoint = getProgressPoint(
    +!rtl * task.progressWidth + task.progressX,
    task.y,
    task.height
  );
  const minus = 20;
  const handleHeight = task.height - 2 - minus;
  const vehPoints = task?.timeline?.filter(o => o?.type === "veh") || [];
  const linePoints =
    task?.timeline?.filter(
      o => o?.type === "line" || o?.type === "line-predict"
    ) || [];
  // ?.filter((_, index) => index === 2)

  const barCenterY = task.y + (task.height - minus) / 2;

  const calculateWidth = (text: string) => {
    const padding = 10;
    return text.length * 6 + padding;
  };

  const getTimeFormat = (dateString: string) => {
    if (!dateString) return " - ";
    const date = new Date(dateString);
    return date.toTimeString().split(" ")[0];
  };

  const calculateCircleX = (
    time: string,
    taskStartTime: string,
    taskEndTime: string
  ) => {
    const startTime = new Date(taskStartTime).getTime();
    const endTime = new Date(taskEndTime).getTime();
    const currentTime = new Date(time).getTime();

    const timeFraction = (currentTime - startTime) / (endTime - startTime);
    return task.x1 + timeFraction * (task.x2 - task.x1);
  };

  const calculateSegmentWidth = (start: string, end: string) => {
    start = start.replace("Z", "");
    end = end.replace("Z", "");
    const startTime = new Date(start).getTime();
    const endTime = new Date(end).getTime();
    const taskStartTime = new Date(task.startPlanDate).getTime();
    const taskEndTime = new Date(task.endPlanDate).getTime();

    const totalDuration = taskEndTime - taskStartTime;
    const segmentDuration = endTime - startTime;

    return (segmentDuration / totalDuration) * (task.x2 - task.x1);
  };

  const calculateSegmentX = (start: string) => {
    start = start.replace("Z", "");
    const startTime = new Date(start).getTime();
    const taskStartTime = new Date(task.startPlanDate).getTime();
    const totalDuration = new Date(task.endPlanDate).getTime() - taskStartTime;

    return (
      task.x1 +
      ((startTime - taskStartTime) / totalDuration) * (task.x2 - task.x1)
    );
  };

  return (
    <g className={styles.barWrapper} tabIndex={0}>
      <g className={styles.barWrapper} tabIndex={0}>
        {/* Render all the bars for the timeline points */}
        {linePoints.map((o: any, index) => {
          if (vehPoints?.length === 0) return null;

          const orderStart = o?.order - 1;
          const orderEnd = o?.order + 1;

          const startObj = vehPoints?.find(es => es?.order === orderStart);
          const endObj = vehPoints?.find(es => es?.order === orderEnd);

          let startPoint: any;

          const dateStartA = startObj?.actualArriveTime
            ? new Date(
                startObj?.actualArriveTime?.toString()!?.replace("Z", "")
              )
            : null;
          const dateStartP = startObj?.planArriveTime
            ? new Date(startObj?.planArriveTime?.toString()!?.replace("Z", ""))
            : null;
          startPoint = !dateStartA
            ? startObj?.planArriveTime
            : dateStartP && dateStartA && dateStartP < dateStartA
            ? startObj?.planArriveTime
            : startObj?.actualArriveTime;

          let endPoint: any;

          if (endObj?.planLeaveTime) {
            const dateA = endObj?.actualArriveTime
              ? new Date(endObj?.actualArriveTime?.toString()?.replace("Z", ""))
              : null;
            const datePA = new Date(
              endObj?.planArriveTime?.toString()?.replace("Z", "")
            );
            // const datePL = new Date(
            //   endObj?.planLeaveTime?.toString()?.replace("Z", "")
            // );

            if (!dateA) {
              endPoint = dateStartA
                ? endObj?.planArriveTime
                : endObj?.planLeaveTime;
            } else {
              if (datePA < dateA) {
                endPoint = endObj?.planArriveTime;
              } else {
                endPoint = endObj?.actualArriveTime;
              }
            }
          } else {
            endPoint = endObj?.planArriveTime;
          }

          if (!startPoint || !endPoint) return null;

          const progressX = task.progressX;
          const color = o?.color;
          const segmentX = calculateSegmentX(startPoint);
          const segmentWidth = calculateSegmentWidth(startPoint, endPoint);

          return (
            <BarDisplay
              key={`line-${index}`}
              x={segmentX}
              y={task.y}
              width={segmentWidth}
              height={task.height - minus}
              progressX={progressX}
              progressWidth={0}
              barCornerRadius={task.barCornerRadius}
              styles={{
                backgroundColor: color,
                backgroundSelectedColor: color,
                progressColor: color,
                progressSelectedColor: color,
              }}
              isSelected={isSelected}
              onMouseDown={() => {
                // Handle bar movement logic here if needed
              }}
            />
          );
        })}
      </g>
      <g className="handleGroup">
        {isDateChangeable && (
          <g>
            <BarDateHandle
              x={task.x1 + 1}
              y={task.y + 1}
              width={task.handleWidth}
              height={handleHeight}
              barCornerRadius={task.barCornerRadius}
              onMouseDown={e => {
                onEventStart("start", task, e);
              }}
            />
            <BarDateHandle
              x={task.x2 - task.handleWidth - 1}
              y={task.y + 1}
              width={task.handleWidth}
              height={handleHeight}
              barCornerRadius={task.barCornerRadius}
              onMouseDown={e => {
                onEventStart("end", task, e);
              }}
            />
          </g>
        )}
        {isProgressChangeable && (
          <BarProgressHandle
            progressPoint={progressPoint}
            onMouseDown={e => {
              onEventStart("progress", task, e);
            }}
          />
        )}
      </g>
      <g>
        {vehPoints?.map((o: any, index: number) => {
          const isLast =
            index ===
            (task?.timeline?.filter(o => o?.type === "veh")?.length
              ? task?.timeline?.filter(o => o?.type === "veh")?.length - 1
              : -1);
          const nodeColor = o?.nodeColor ?? "#6980b5";
          const circleX = isLast
            ? task.x2
            : calculateCircleX(
                o?.planArriveTime,
                task?.startPlanDate,
                task?.endPlanDate
              );

          const textY = barCenterY + 3;
          const plnWidth = calculateWidth(
            `IN: ${getTimeFormat(o?.planArriveTime)}`
          );
          const actWidth = calculateWidth(
            `ACT: ${getTimeFormat(o?.actualArriveTime)}`
          );
          const outWidth = calculateWidth(
            `OUT: ${getTimeFormat(o?.planLeaveTime)}`
          );
          const sectionHeight = 14;
          const sectionSpacing = 0;
          const textBackgroundY = textY + 10;

          return (
            <g key={`${o?.locationRef}${index}`}>
              {o?.type === "veh" ? (
                <React.Fragment>
                  <circle
                    cx={circleX}
                    cy={barCenterY}
                    r="10"
                    fill={nodeColor}
                    stroke={nodeColor}
                    strokeWidth="1"
                  />
                  <text
                    x={circleX}
                    y={barCenterY + 3}
                    fontSize="10"
                    textAnchor="middle"
                    fill="white"
                  >
                    {o?.label || "index"}
                  </text>
                  {/* PLN Section */}
                  <rect
                    x={circleX - plnWidth - actWidth / 2 - sectionSpacing}
                    y={textBackgroundY}
                    width={plnWidth}
                    height={sectionHeight}
                    fill={"#667085"}
                    rx="3"
                    ry="3"
                  />
                  <text
                    x={circleX - plnWidth / 2 - actWidth / 2 - sectionSpacing}
                    y={textBackgroundY + 10}
                    fontSize="10"
                    textAnchor="middle"
                    className={styles.detailText}
                  >
                    IN: {getTimeFormat(o?.planArriveTime)}
                  </text>
                  {/* ACT Section */}
                  <rect
                    x={circleX - actWidth / 2}
                    y={textBackgroundY}
                    width={actWidth}
                    height={sectionHeight}
                    fill={o?.actualColor}
                    rx="3"
                    ry="3"
                  />
                  <text
                    x={circleX}
                    y={textBackgroundY + 10}
                    fontSize="10"
                    textAnchor="middle"
                    className={styles.detailText}
                  >
                    ACT: {getTimeFormat(o?.actualArriveTime)}
                  </text>
                  {/* OUT Section */}
                  <rect
                    x={circleX + actWidth / 2 + sectionSpacing}
                    y={textBackgroundY}
                    width={outWidth}
                    height={sectionHeight}
                    fill={"#667085"}
                    rx="3"
                    ry="3"
                  />
                  <text
                    x={circleX + outWidth / 2 + actWidth / 2 + sectionSpacing}
                    y={textBackgroundY + 10}
                    fontSize="10"
                    textAnchor="middle"
                    className={styles.detailText}
                  >
                    OUT: {getTimeFormat(o?.planLeaveTime)}
                  </text>
                </React.Fragment>
              ) : null}
            </g>
          );
        })}
      </g>
    </g>
  );
};
