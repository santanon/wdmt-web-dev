import Button from "components/setting_component/Button/Button";
import Input from "components/setting_component/Input/Input";
import InputFrame from "components/setting_component/Input/InputFrame";
import Selector from "components/setting_component/Input/Selector";
import Container from "components/setting_component/Layout/Container";
import Frame from "components/setting_component/Layout/Frame";
import Option from "components/setting_component/Table/Option";
import Pagination from "components/setting_component/Table/Pagination";
import Table from "components/setting_component/Table/Table";
import Tbody from "components/setting_component/Table/Tbody";
import Td from "components/setting_component/Table/Td";
import { ThClass } from "components/setting_component/Table/Th";
import Thead from "components/setting_component/Table/Thead";
import Tr from "components/setting_component/Table/Tr";
import { HeadColumn, NewDataT } from "interfaces/setting_type/dataType";
import { FleetSelector } from "interfaces/setting_type/fleetType";
import {
    EventSelector,
    Notification
} from "interfaces/setting_type/notificationType";
import React, { ChangeEvent, useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { getNotification } from "services/setting_services/getData";
import getFleetSelector from "services/setting_services/getFleetSelector";
import { getEventSelector } from "services/setting_services/getSelector";
import { AlertError } from "shared/services/alertService";
import {
    handleToggleDeleteShowUp,
    sortASC,
    sortDESC
} from "shared/setting/jsFunction";
import { resetState } from "shared/setting/resetState";
import { actionByState } from "store/setting_slice/actionBySlice";
import { setErrorPopUpState } from "store/setting_slice/errorPopUpSlice";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

export default function MainEvent() {
    const [fleet, setFleet] =
        useState<FleetSelector["response"]["fleets"][0]>();
    const [event, setEvent] =
        useState<EventSelector["response"]["events"][0]>();
    const [fleetSelector, setFleetSelector] = useState<FleetSelector>();
    const [eventSelector, setEventSelector] = useState<EventSelector>();
    const [filter, setFilter] = useState<string>("");
    const [notification, setNotification] = useState<Notification>();

    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    const dispatch = useDispatch();
    const actionBy = useSelector(actionByState);
    const permission = useGetPermissionQuery();

    const { i18n, t } = useTranslation();

    useEffect(() => {
        resetState();
    }, []);

    useEffect(() => {
        getFleetSelector(setFleetSelector);
        getEventSelector(setEventSelector);
    }, []);

    const setSearchQueryParams = useCallback(
        (
            fleetName: string,
            eventName: string,
            page: string,
            filter: string
        ) => {
            setSearchParams({
                fleetName: fleetName,
                eventName: eventName,
                page: page,
                filter: filter
            });
        },
        [setSearchParams]
    );

    useEffect(() => {
        const fleetId = fleet ? fleet.fleet_id.toString() : "";
        const eventId = event ? event.evt_id.toString() : "";
        const fleetName = fleet ? fleet.fleet_name : "";
        const eventName = event ? event.evt_name_th : "";
        const oldFleetName = searchParams.get("fleetName") ?? "";
        const oldEventName = searchParams.get("eventName") ?? "";
        const page =
            fleetName !== oldFleetName || eventName !== oldEventName
                ? "1"
                : searchParams.get("page") ?? "1";
        const filter = searchParams.get("filter") ?? "";

        if (eventId && fleetId) {
            getNotification(setNotification, fleetId, eventId, filter);
            setSearchQueryParams(fleetName, eventName, page, filter);
        }
    }, [searchParams, event, fleet, setSearchQueryParams]);

    const handleSearchNotification = async () => {
        const fleetName = fleet ? fleet.fleet_name : "";
        const eventName = event ? event.evt_name_th : "";
        const page = "1";
        setSearchQueryParams(fleetName, eventName, page, filter);
        await fetchNotification();
    };

    const fetchNotification = async () => {
        const fleetId = fleet ? fleet.fleet_id.toString() : "";
        const eventId = event ? event.evt_id.toString() : "";

        if (!fleetId || !eventId)
            dispatch(
                setErrorPopUpState({
                    active: await AlertError(
                        t("error-occur"),
                        t("กรุณาเลือกชื่อกลุ่มยานพาหนะ และประเภทเหตุการณ์")
                    ),
                    message: ""
                })
            );
        else getNotification(setNotification, fleetId, eventId, filter);
    };

    const handleDelete = (e: React.MouseEvent<HTMLLIElement>) => {
        handleToggleDeleteShowUp(e, "notification", actionBy, navigate);
    };

    const [activeColumn, setActiveColumn] = useState<keyof NewDataT[0] | null>(
        null
    );
    const [sortStatus, setSortStatus] = useState<null | "asc" | "desc">(null);
    const [pageNo, setPageNo] = useState<number | "">(1);
    const [columnFilter, setColumnFilter] = useState<string>("");
    const [filterPopUp, setFilterPopUp] = useState<boolean>(false);
    let count = 0;

    const handleSetColumnFilter = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.currentTarget.value;
        try {
            new RegExp(value, "i");
            if (!value) setActiveColumn(null);
            setColumnFilter(value);
        } catch (err) {
            console.log(err);
        }
    };

    const filterColumn = (
        data: { [key: string]: string | number | null }[]
    ) => {
        if (columnFilter && activeColumn) {
            const filteredData = data.filter((d) => {
                const regEx = new RegExp(columnFilter, "i");
                return regEx.test(d[activeColumn!]!.toString());
            });

            count = filteredData.length;
            return filteredData;
        }

        count = data.length;
        return data;
    };

    const handleSetFilterPopUp = (boolean: boolean) => {
        setPageNo(1);
        setFilterPopUp(boolean);
    };

    const handleSetActiveColumn = (activeColumn: keyof NewDataT[0] | null) => {
        setActiveColumn(activeColumn);
    };

    const handleSetSortStatus = (status: null | "asc" | "desc") => {
        setPageNo(1);
        setSortStatus(status);
    };

    const handleSort = (data: { [key: string]: string | number | null }[]) => {
        if (activeColumn && sortStatus && data.length) {
            if (sortStatus == "asc") return sortASC(data, activeColumn);
            else if (sortStatus == "desc") return sortDESC(data, activeColumn);
        }
        return data;
    };

    const handleSetPageNo = (e: ChangeEvent<HTMLInputElement>) => {
        const pageNo = Number(e.currentTarget.value);
        const maxPage = Number(e.currentTarget.max);
        const minPage = Number(e.currentTarget.min);

        if (pageNo > maxPage) {
            e.currentTarget.value = maxPage.toString();
            setPageNo(maxPage);
        } else if (pageNo < 0) {
            e.currentTarget.value = minPage.toString();
            setPageNo(1);
        } else if (pageNo == 0) {
            setPageNo("");
        } else {
            setPageNo(pageNo);
        }
    };

    const handleIncrePageNo = (noOfData: number) => {
        const maxPage = Math.floor(noOfData / 10);
        setPageNo((prev) => {
            if (Number(prev) < maxPage + 1) return Number(prev) + 1;
            return prev;
        });
    };

    const handleDecrePageNo = () => {
        setPageNo((prev) => {
            if (Number(prev) > 1) return Number(prev) - 1;
            return 1;
        });
    };

    const startPage = (!Number(pageNo) ? 0 : Number(pageNo) - 1) * 10;
    const endPage = (!Number(pageNo) ? 0 : Number(pageNo) - 1) * 10 + 10;

    return (
        <Frame breadCrumbs pb="long">
            <InputFrame noWrap>
                <Selector
                    label={t("fleetName")}
                    disabled={false}
                    type={"selector"}
                    defaultValue={fleet?.fleet_name}
                    fleetSelector={fleetSelector}
                    setFleet={setFleet}
                />
                <Selector
                    label={t("event-type")}
                    disabled={false}
                    type={"selector"}
                    defaultValue={
                        i18n.language == "th"
                            ? event?.evt_name_th
                            : i18n.language == "en"
                            ? event?.evt_name_en
                            : ""
                    }
                    eventSelector={eventSelector}
                    setEvent={setEvent}
                />
                <Input
                    label={t("licensePlate")}
                    type={"regular"}
                    onChange={(e) => setFilter(e.currentTarget.value)}
                    onEnter={handleSearchNotification}
                />
                <Button name={"ค้นหา"} onClick={handleSearchNotification} />
                <Container className={`ml-auto`}>
                    {permission.data!.mapPermission.page472 ? (
                        <Link to={`/setting/notification/add-new-notification`}>
                            <Button name="เพิ่มใหม่" />
                        </Link>
                    ) : (
                        <></>
                    )}
                </Container>
            </InputFrame>
            <Table>
                <Thead>
                    <Tr type="thead">
                        <>
                            {(
                                [
                                    {
                                        columnId: "license_plate",
                                        columnName: t("licensePlate"),
                                        columnSize: "medium"
                                    },
                                    {
                                        columnId: "no_day",
                                        columnName: t("day"),
                                        columnSize: "medium"
                                    },
                                    {
                                        columnId: "start_time",
                                        columnName: t("starting-time"),
                                        columnSize: "medium"
                                    },
                                    {
                                        columnId: "stop_time",
                                        columnName: t("ending-time"),
                                        columnSize: "medium"
                                    },
                                    {
                                        columnId: "line",
                                        columnName: t("application"),
                                        columnSize: "medium"
                                    },
                                    {
                                        columnId: "email",
                                        columnName: t("email"),
                                        columnSize: "medium"
                                    },
                                    // {
                                    //     columnId: "sms",
                                    //     columnName: t("message"),
                                    //     columnSize: "medium"
                                    // },
                                    // {
                                    //     columnId: "sms_broadcast",
                                    //     columnName: t("self-set-message"),
                                    //     columnSize: "medium"
                                    // }
                                ] as HeadColumn[]
                            ).map((d) => (
                                <ThClass
                                    columnSize={d.columnSize}
                                    columnId={d.columnId}
                                    activeColumnId={activeColumn}
                                    handleSetActiveColumnId={
                                        handleSetActiveColumn
                                    }
                                    handleSetSortStatus={handleSetSortStatus}
                                    sortStatus={sortStatus}
                                    columnFilter={columnFilter}
                                    handleSetFilterPopUp={handleSetFilterPopUp}
                                    filterPopUp={filterPopUp}
                                    handleSetColumnFilter={
                                        handleSetColumnFilter
                                    }
                                >
                                    {d.columnName}
                                </ThClass>
                            ))}
                            <ThClass> {t("option")}</ThClass>
                        </>
                    </Tr>
                </Thead>
                {notification ? (
                    <>
                        <Tbody>
                            {(
                                handleSort(
                                    filterColumn(
                                        notification.response.notification
                                    )
                                ) as Notification["response"]["notification"]
                            )
                                .slice(startPage, endPage)
                                .map((data) => (
                                    <Tr type="tbody" key={data.id}>
                                        <Td>{data.license_plate}</Td>
                                        <Td>{data.no_day}</Td>
                                        <Td>{data.start_time}</Td>
                                        <Td>{data.stop_time}</Td>
                                        <Td>{data.line}</Td>
                                        <Td>{data.email}</Td>
                                        {/* <Td>{data.sms}</Td>
                                        <Td>{data.sms_broadcast}</Td> */}
                                        <Option
                                            id={data.id.toString()}
                                            dataName={data.license_plate}
                                            onView={
                                                permission.data!.mapPermission
                                                    .page473
                                                    ? `/setting/notification/${data.id}`
                                                    : undefined
                                            }
                                            onEdit={
                                                permission.data!.mapPermission
                                                    .page474
                                                    ? `/setting/notification/${data.id}/edit`
                                                    : undefined
                                            }
                                            onDelete={
                                                permission.data!.mapPermission
                                                    .page475
                                                    ? handleDelete
                                                    : undefined
                                            }
                                            full
                                        />
                                    </Tr>
                                ))}
                        </Tbody>
                    </>
                ) : (
                    <></>
                )}
            </Table>

            <Pagination
                currentPageNo={pageNo}
                handleDecrePageNo={handleDecrePageNo}
                handleIncrePageNo={() => handleIncrePageNo(count)}
                handleSetPageNo={handleSetPageNo}
                maxPage={Math.ceil(count / 10)}
            />
        </Frame>
    );
}
