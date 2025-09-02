import React from "react";
import styles from "./task-list-table.module.css";
import { Task } from "../../types/public-types";
import star from "./img/star.png";
// const localeDateStringCache: any = {};
// const toLocaleDateStringFactory =
//   (locale: string) =>
//   (date: Date, dateTimeOptions: Intl.DateTimeFormatOptions) => {
//     const key = date.toString();
//     let lds = localeDateStringCache[key];
//     if (!lds) {
//       lds = date.toLocaleDateString(locale, dateTimeOptions);
//       localeDateStringCache[key] = lds;
//     }
//     return lds;
//   };
// const dateTimeOptions: Intl.DateTimeFormatOptions = {
//   weekday: "short",
//   year: "numeric",
//   month: "long",
//   day: "numeric",
// };

export const TaskListTableDefault: React.FC<{
  rowHeight: number;
  rowWidth: string;
  fontFamily: string;
  fontSize: string;
  locale: string;
  tasks: Task[];
  selectedTaskId: string;
  setSelectedTask: (taskId: string) => void;
  onExpanderClick: (task: Task) => void;
}> = ({
  rowHeight,
  rowWidth,
  tasks,
  fontFamily,
  fontSize,
  // locale,
}) => {
  const getTwoDigitNumber = (number: number) => {
    return number.toString().padStart(2, "0");
  };

  return (
    <div
      className={styles.taskListWrapper}
      style={{
        fontFamily: fontFamily,
        fontSize: fontSize,
      }}
    >
      {tasks.map((t, i) => {
        return (
          <div
            className={styles.taskListTableRow}
            style={{ height: rowHeight }}
            key={`${t.id}row`}
          >
            <div
              className={styles.taskListCell}
              style={{
                minWidth: rowWidth,
                maxWidth: rowWidth,
              }}
              title={t.name}
            >
              <div style={{ display: "flex", flexDirection: "row" }}>
                <div
                  style={{
                    paddingRight: "5px",
                    paddingLeft: "5px",
                    alignSelf: "center",
                  }}
                >
                  {getTwoDigitNumber(t?.displayIndex || i + 1)}
                </div>
                <div style={{ paddingRight: "10px", minWidth: "fit-content" }}>
                  {t?.image ? (
                    <img src={t.image} style={{ height: "40px" }} />
                  ) : null}
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignSelf: "center",
                  }}
                >
                  <span
                    style={{
                      fontWeight: "500",
                      fontSize: "16px",
                      display: "flex",
                      flexDirection: "row",
                    }}
                  >
                    {t.name}
                    {t?.listType === "adv" ? (
                      <img
                        style={{
                          paddingLeft: "4px",
                          width: "25px",
                          height: "20px",
                        }}
                        src={star}
                      />
                    ) : null}
                  </span>
                  <span style={{ fontSize: "12px" }}>{t?.description}</span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
