/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box } from "@mui/material";
import {
    ViewMode,
    Task,
    Gantt
} from "components/components/gantt-task-react-custom/src";
import i18next from "i18next";
import { useEffect, useState } from "react";
import { initTasks, getStartEndDateForProject } from "./helper";
import { axiosBaseInstance } from "shared/services/axiosService";
import { getLang, getUserInfoKey } from "shared/util/localstorageUtil";
import { AlertError, AlertInfo } from "shared/services/alertService";
import car from "assets/icons/Car-type-6.png";
import { menuSelector } from "store/slices/menuSlice";
import { useSelector } from "react-redux";
import LoadingDialog from "components/components/loading-dialog/LoadingDialog";
import axios from "axios";
import TablePagination from "@mui/material/TablePagination";
import { useTranslation } from "react-i18next";

type ETATimeLineProp = {
    cntRefresh: number;
};

export default function ETATimeLine({ cntRefresh }: ETATimeLineProp) {
    const { t } = useTranslation();
    const { filter, cnt } = useSelector(menuSelector);

    const [view] = useState<ViewMode>(ViewMode.Hour);
    const [tasks, setTasks] = useState<Task[]>(initTasks());
    const [isChecked] = useState(true);

    const [callingAPI, setCallingAPI] = useState(false);
    const [isFirstCall, setIsFirstCall] = useState(true);

    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [cntTotal, setCntTotal] = useState(0);

    let columnWidth = 65;
    if (view === ViewMode.Year) {
        columnWidth = 350;
    } else if (view === ViewMode.Month) {
        columnWidth = 300;
    } else if (view === ViewMode.Week) {
        columnWidth = 250;
    }

    const replaceZone = (val: string) => val?.toString()?.replace("Z", "");

    const getDataTimeline = async (filter?: any) => {
        try {
            if (isFirstCall) setIsFirstCall(false);
            const CancelToken = axios.CancelToken;
            const source = CancelToken.source();
            setCallingAPI(true);
            let url = `${
                import.meta.env.VITE_BASE_URL
            }/api/v1/eta/activities/timeline?profileId=${getUserInfoKey(
                "profileId"
            )}&lan=${getLang()}&page=${page}&size=${rowsPerPage}`;

            if (filter?.start) {
                url = `${url}&start=${filter.start.format(
                    "YYYY-MM-DDTHH:mm:ss.000"
                )}Z`;
            }
            if (filter?.end) {
                url = `${url}&end=${filter.end.format(
                    "YYYY-MM-DDTHH:mm:ss.000"
                )}Z`;
            }
            if (filter?.fleetId) {
                url = `${url}&fleetId=${filter?.fleetId}`;
            }
            if (filter?.customerId) {
                url = `${url}&customerId=${filter?.customerId}`;
            }

            if (filter?.desc) {
                url = `${url}&desc=${filter?.desc}`;
            }

            if (filter?.vehObj?.length) {
                const idList = filter?.vehObj?.map((o: any) => o?.id);
                let stringC = "";
                idList.forEach((e: any) => {
                    stringC = stringC + `&vehicleId=${e}`;
                });
                url = `${url}${stringC}`;
            }

            const res = await axiosBaseInstance.get(url, {
                cancelToken: source.token
            });
            const { status, data } = res;

            if (status === 200) {
                // setList(data?.result);

                const rawTaks = data.result?.map((o: any, i: number) => ({
                    ...o,
                    displayIndex: page * rowsPerPage + (i + 1),
                    displa1yOrder: i + 1,
                    name: `${o?.vehReg} ${o?.provinceTh}`,
                    description: o?.etaPlanDesc,
                    type: "timetask",
                    listType: o?.type,
                    progress: 100,
                    hideChildren: false,
                    id: `eta-${o?.etaPlanId}-${i}`,
                    image: car,
                    startPlanDate: o?.startPlanDate
                        ?.toString()
                        ?.replace("Z", ""),
                    endPlanDate: replaceZone(o?.endPlanDate),
                    start: new Date(replaceZone(o?.startPlanDate)),
                    end: new Date(replaceZone(o?.endPlanDate)),
                    timeline: o?.timeline.map((e: any) => ({
                        ...e,
                        planArriveTime: replaceZone(e?.planArriveTime),
                        planLeaveTime: replaceZone(e?.planLeaveTime),
                        actualArriveTime: replaceZone(e?.actualArriveTime)
                    }))
                }));

                console.log("rawTaks ", rawTaks);

                setCntTotal(data?.total);

                setTasks(rawTaks);

                if (rawTaks?.length === 0) {
                    AlertInfo("แจ้งเตือน", t("not-found"));
                }
            } else {
                setCntTotal(0);
                AlertError("เกิดข้อผิดพลาด", data?.message);
            }
            setTimeout(() => setCallingAPI(false), 300);
        } catch (e: any) {
            setCntTotal(0);
            setTimeout(() => setCallingAPI(false), 300);
            AlertError("เกิดข้อผิดพลาด", JSON.stringify(e));
        }
    };

    const handleTaskChange = (task: Task) => {
        let newTasks = tasks.map((t) => (t.id === task.id ? task : t));
        if (task.project) {
            const [start, end] = getStartEndDateForProject(
                newTasks,
                task.project
            );
            const project =
                newTasks[newTasks.findIndex((t) => t.id === task.project)];
            if (
                project.start.getTime() !== start.getTime() ||
                project.end.getTime() !== end.getTime()
            ) {
                const changedProject = { ...project, start, end };
                newTasks = newTasks.map((t) =>
                    t.id === task.project ? changedProject : t
                );
            }
        }
        setTasks(newTasks);
    };

    const handleTaskDelete = (task: Task) => {
        const conf = window.confirm("Are you sure about " + task.name + " ?");
        if (conf) {
            setTasks(tasks.filter((t) => t.id !== task.id));
        }
        return conf;
    };

    const handleProgressChange = async (task: Task) => {
        setTasks(tasks.map((t) => (t.id === task.id ? task : t)));
    };

    const handleDblClick = (task: Task) => {
        alert("On Double Click event Id:" + task.id);
    };

    const handleClick = (task: Task) => {
        console.log("On Click event Id:" + task.id);
    };

    const handleSelect = (task: Task, isSelected: boolean) => {
        console.log(
            task.name + " has " + (isSelected ? "selected" : "unselected")
        );
    };

    const handleExpanderClick = (task: Task) => {
        setTasks(tasks.map((t) => (t.id === task.id ? task : t)));
        console.log("On expander click Id:" + task.id);
    };

    const handleChangePage = (
        event: React.MouseEvent<HTMLButtonElement> | null,
        newPage: number
    ) => {
        event?.preventDefault();
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        event?.preventDefault();
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    useEffect(() => {
        getDataTimeline(filter);
    }, [page, rowsPerPage]);

    useEffect(() => {
        setPage(0);
        getDataTimeline(filter);
    }, [filter, cnt, cntRefresh]);

    return (
        <Box className="Wrapper">
            {!callingAPI ? (
                tasks?.length > 0 ? (
                    <Gantt
                        locale={i18next.language}
                        tasks={tasks}
                        viewMode={view}
                        onDateChange={handleTaskChange}
                        onDelete={handleTaskDelete}
                        onProgressChange={handleProgressChange}
                        onDoubleClick={handleDblClick}
                        onClick={handleClick}
                        onSelect={handleSelect}
                        onExpanderClick={handleExpanderClick}
                        listCellWidth={isChecked ? "355px" : ""}
                        columnWidth={columnWidth}
                    />
                ) : null
            ) : null}

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "end",
                    marginLeft: "-2rem"
                }}
            >
                <TablePagination
                    component="div"
                    count={cntTotal}
                    page={page}
                    onPageChange={handleChangePage}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </Box>

            <LoadingDialog open={callingAPI} />
        </Box>
    );
}

