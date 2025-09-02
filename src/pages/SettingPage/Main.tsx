import React, {
    useEffect,
    useState,
    Fragment,
    useCallback,
    useMemo,
    ChangeEvent
} from "react";
import Table from "components/setting_component/Table/Table";
import Input from "components/setting_component/Input/Input";
import Button from "components/setting_component/Button/Button";
import Pagination from "components/setting_component/Table/Pagination";
import {
    Link,
    useLocation,
    useNavigate,
    useSearchParams
} from "react-router-dom";
import { Data, HeadColumn, NewDataT } from "interfaces/setting_type/dataType";
import { getData } from "services/setting_services/getData";
import Tr from "components/setting_component/Table/Tr";
import Td from "components/setting_component/Table/Td";
import Option from "components/setting_component/Table/Option";
import { ThClass } from "components/setting_component/Table/Th";
import Thead from "components/setting_component/Table/Thead";
import Tbody from "components/setting_component/Table/Tbody";
import InputNAddNewFrame from "components/setting_component/Input/Input&AddNewFrame";
import { useSelector } from "react-redux";
import { Fleet } from "interfaces/setting_type/fleetType";
import Frame from "components/setting_component/Layout/Frame";
import { actionByState } from "store/setting_slice/actionBySlice";
import { getFile } from "services/setting_services/getFile";
import { useTranslation } from "react-i18next";
import { translateFilter } from "shared/setting/translateMenuOAdd1OId";
import Tag from "components/setting_component/Table/Tag";
import {
    handleToggleDeleteShowUp,
    isWDMTAdmin,
    sortASC,
    sortDESC
} from "shared/setting/jsFunction";
import { Skeleton, Tooltip } from "@mui/material";
import { resetState } from "shared/setting/resetState";
import ChangeStructure from "components/setting_component/PopUp/ChangeStructure";
import NewStructure from "components/setting_component/PopUp/NewStructure";
import { Customer } from "interfaces/setting_type/customerType";
import { Person } from "interfaces/setting_type/personType";
import { Device } from "interfaces/setting_type/deviceType";
import { Contact } from "interfaces/setting_type/contactType";
import { Address } from "interfaces/setting_type/addressType";
import { Vehicle } from "interfaces/setting_type/vehicleType";
import { DeviceSerial } from "interfaces/setting_type/deviceSerialType";
import { Card } from "interfaces/setting_type/cardType";
import { Document } from "interfaces/setting_type/documentType";
import { MasterCodeData } from "interfaces/setting_type/mastercodeType";
import { VehicleModel } from "interfaces/setting_type/vehicleModelType";
import { UserAccount } from "interfaces/setting_type/userAccountType";
import { Profile } from "interfaces/setting_type/profileType";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";
import { getFeatureExcel } from "services/setting_services/getFeatureExcel";
import { GridRowId } from "@mui/x-data-grid";
import { BackdropDataTable } from "components/setting_component/Mui/BackdropDataTable";
import { getProfileSelect } from "services/setting_services/getProfileSelector";

export default function Main() {
    // useState
    const [data, setData] = useState<Data | undefined>();
    const [loading, setLoading] = useState<boolean>(false);
    const [filter, setFilter] = useState<string>();
    const [collapseFleet, setCollapseFleet] = useState<number[]>([]);
    const [hideFleet, setHideFleet] = useState<number[][]>([]);

    // Router
    const location = useLocation();
    const segment = location.pathname.split("/").splice(2);
    const menu = segment[0];
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    // Redux
    const actionBy = useSelector(actionByState);
    const permission = useGetPermissionQuery();

    // i18n
    const { t } = useTranslation();

    const pattern = useMemo(
        () => new RegExp(searchParams.get("filter") ?? "", "i"),
        [searchParams]
    );

    useEffect(() => {
        resetState();
    }, []);

    useEffect(() => {
        setFilter(undefined);
    }, [menu]);

    useEffect(() => {
        const abortController = new AbortController();
        const signal = abortController.signal;

        setPageNo(1);
        setSortStatus(null);
        setActiveColumn(null);
        setCollapseFleet([]);
        setHideFleet([]);
        setData(undefined);
        setLoading(true);
        getData(setData, menu, signal, setLoading);

        return () => {
            abortController.abort();
        };
    }, [menu, location]);

    const findAllNodeChildrenMoreThanOne = useCallback(
        (
            tree: Fleet["response"]["fleet"],
            ids: Fleet["response"]["fleet"] = []
        ) => {
            for (const fleet of tree) {
                if (fleet.children.length) {
                    ids.push(fleet);
                    findAllNodeChildrenMoreThanOne(fleet.children, ids);
                }
            }

            return ids;
        },
        []
    );

    const recurSetHideIds = useCallback(
        (fleet: Fleet["response"]["fleet"][0], ids: number[] = []) => {
            for (const obj of fleet.children) {
                ids.push(Number(obj.fleet_id));
                recurSetHideIds(obj, ids);
            }
            return ids;
        },
        []
    );

    const recurMatchName = useCallback(
        (
            tree: Fleet["response"]["fleet"],
            filter: string,
            ids: number[] = []
        ) => {
            for (const fleet of tree) {
                if (fleet.fleet_name.match(pattern))
                    ids.push(Number(fleet.fleet_id));
                recurMatchName(fleet.children, filter, ids);
            }

            return ids;
        },
        [pattern]
    );

    const recurMatchIds = useCallback(
        (
            treeFleet: Fleet["response"]["fleet"],
            filter: string,
            ids: number[] = []
        ) => {
            for (const fleet of treeFleet) {
                if (fleet.children.length) {
                    if (fleet.fleet_name.match(pattern))
                        ids.push(Number(fleet.fleet_id));
                    recurMatchIds(fleet.children, filter, ids);
                }
            }
            return ids;
        },
        [pattern]
    );

    const recurCheckMatchFilter = useCallback(
        (treeFleet: Fleet["response"]["fleet"], filter: string) => {
            for (const fleet of treeFleet) {
                if (fleet.fleet_name.match(pattern)) return true;
                const result = recurCheckMatchFilter(fleet.children, filter);
                if (result) return true;
            }
        },
        [pattern]
    );

    useEffect(() => {
        if (data && data.response.fleet) {
            const filter = searchParams.get("filter");
            if (!filter) {
                for (const fleet of findAllNodeChildrenMoreThanOne(
                    data.response.fleet
                )) {
                    // hideIdsState
                    setHideFleet((prev) => [...prev, recurSetHideIds(fleet)]);

                    // collapseState
                    setCollapseFleet((prev) => [
                        ...prev,
                        Number(fleet.fleet_id)
                    ]);
                }
            } else {
                const matchIds = recurMatchName(data.response.fleet, filter);
                const hideAllIds: number[][] = [];

                for (const fleet of findAllNodeChildrenMoreThanOne(
                    data.response.fleet
                )) {
                    // hideIdsState
                    const hideIds = recurSetHideIds(fleet);
                    const foundId = !hideIds.find((id) =>
                        matchIds.includes(id)
                    );
                    if (foundId) {
                        hideAllIds.push(hideIds);
                        setHideFleet((prev) => [...prev, hideIds]);
                    }

                    // collapseState
                    if (
                        fleet.fleet_name.match(pattern) &&
                        !recurCheckMatchFilter(fleet.children, filter)
                    )
                        setCollapseFleet((prev) => [
                            ...prev,
                            Number(fleet.fleet_id)
                        ]);

                    if (!fleet.fleet_name.match(pattern))
                        setCollapseFleet((prev) => [
                            ...prev,
                            Number(fleet.fleet_id)
                        ]);

                    if (recurCheckMatchFilter(fleet.children, filter))
                        setCollapseFleet((prev) => [
                            ...prev.filter(
                                (id) => id !== Number(fleet.fleet_id)
                            )
                        ]);
                }
            }
        }
    }, [
        data,
        findAllNodeChildrenMoreThanOne,
        recurSetHideIds,
        searchParams,
        recurMatchName,
        recurCheckMatchFilter,
        pattern
    ]);

    const handleDelete: (e: React.MouseEvent<HTMLLIElement>) => void = async (
        e
    ) => {
        handleToggleDeleteShowUp(e, menu, actionBy, navigate);
    };

    const handleSearch: () => void = () => {
        const page = "1";
        setSearchParams({ page: page, filter: filter ?? "" });
    };

    const recurFindHeadFleet = (
        tree: Fleet["response"]["fleet"],
        id: number
    ): Fleet["response"]["fleet"][0] | null => {
        for (const obj of tree) {
            if (Number(obj.fleet_id) == id) return obj;

            const result = recurFindHeadFleet(obj.children, id);
            if (result) return result;
        }
        return null;
    };

    const handleCollapseFleet = (id: number) => {
        const headFleet = recurFindHeadFleet(data!.response.fleet, id)!;
        const hideTupleIds = recurSetHideIds(headFleet);

        // เมื่อกาง
        if (collapseFleet.includes(id)) {
            setCollapseFleet((prev) => [...prev.filter((i) => i !== id)]);
            setHideFleet((prev) => [
                ...prev.filter(
                    (a) => JSON.stringify(a) !== JSON.stringify(hideTupleIds)
                )
            ]);
            // เมื่อหุบ
        } else {
            setCollapseFleet((prev) => [...prev, id]);
            setHideFleet((prev) => [...prev, hideTupleIds]);
        }
    };

    const recursiveFleet = (
        fleet: Fleet["response"]["fleet"],
        layer: number = 0
    ): JSX.Element => {
        if (!layer) count = fleet.length;

        return (
            <>
                {(layer == 0 ? fleet.slice(startPage, endPage) : fleet).map(
                    (data) => (
                        <>
                            <Tr
                                type="tbody"
                                key={data.fleet_id}
                                id={data.fleet_id.toString()}
                                hidden={
                                    !!hideFleet.find((arr) =>
                                        arr.includes(Number(data.fleet_id))
                                    )
                                }
                            >
                                {/* ฟลีต */}
                                <Td>{data.RowNum ?? "-"}</Td>
                                <Td
                                    handleClickFleetTree={
                                        data.children.length
                                            ? () =>
                                                  handleCollapseFleet(
                                                      Number(data.fleet_id)
                                                  )
                                            : undefined
                                    }
                                >
                                    {!data.children.length ? (
                                        <>
                                            {Array.from({ length: 4 }).map(
                                                () => (
                                                    <>&nbsp;</>
                                                )
                                            )}
                                        </>
                                    ) : (
                                        <></>
                                    )}
                                    {layer > 0 ? (
                                        <>
                                            {Array.from({
                                                length: 8 * layer
                                            }).map(() => (
                                                <>&nbsp;</>
                                            ))}
                                        </>
                                    ) : (
                                        <></>
                                    )}
                                    {data.children.length > 0 ? (
                                        <>
                                            {collapseFleet.includes(
                                                Number(data.fleet_id)
                                            ) ? (
                                                <i className="fa-solid fa-chevron-right w-[19px] aspect-square" />
                                            ) : (
                                                <i className="fa-solid fa-chevron-down w-[19px] aspect-square" />
                                            )}
                                            &nbsp;
                                        </>
                                    ) : (
                                        <></>
                                    )}
                                    <span
                                        className={`
                  ${layer == 0 ? "font-medium" : ""}

                  ${
                      data.fleet_name.match(
                          searchParams.get("filter")
                              ? new RegExp(
                                    searchParams.get("filter") ?? "null",
                                    "i"
                                )
                              : "null"
                      )
                          ? `bg-yellow-200
            `
                          : ""
                  }`}
                                    >
                                        {data.fleet_name}
                                    </span>
                                </Td>
                                <Td>
                                    <Tooltip
                                        title={t(
                                            `${data.vehicle_count} ${t(
                                                "means"
                                            )} ${t(
                                                "number-of-vehicles-in-a-fleet"
                                            )}${
                                                data.total_vehicle_count !==
                                                data.vehicle_count
                                                    ? ` ${t("and")} (${
                                                          data.total_vehicle_count
                                                      }) ${t("means")} ${t(
                                                          "number-of-vehicles-in-a-fleet-structure"
                                                      )}`
                                                    : ""
                                            }`
                                        )}
                                    >
                                        <div>
                                            {data.vehicle_count +
                                                `${
                                                    data.total_vehicle_count !==
                                                    data.vehicle_count
                                                        ? " (" +
                                                          data.total_vehicle_count +
                                                          ")"
                                                        : ""
                                                }`}
                                        </div>
                                    </Tooltip>
                                </Td>
                                <Option
                                    full
                                    onView={
                                        permission.data!.mapPermission.page433
                                            ? `/setting/fleet/${data.fleet_id}`
                                            : undefined
                                    }
                                    onEdit={
                                        permission.data!.mapPermission.page434
                                            ? `/setting/fleet/${data.fleet_id}/edit`
                                            : undefined
                                    }
                                    onDelete={
                                        permission.data!.mapPermission.page435
                                            ? handleDelete
                                            : undefined
                                    }
                                    id={data.fleet_id.toString()}
                                    dataName={data.fleet_name}
                                />
                            </Tr>
                            {recursiveFleet(data.children, layer + 1)}
                        </>
                    )
                )}
            </>
        );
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
        const maxPage = Math.ceil(noOfData / 10);
        setPageNo((prev) => {
            if (Number(prev) < maxPage) return Number(prev) + 1;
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

    const [exportFeatureButton, setExportFeatureButton] = useState(false);
    const [profile, setProfile] = useState([]);
    const [selectedProfile, setSelectedProfile] = useState<GridRowId[]>([]);

    useEffect(() => {
        const fetch = async () => {
            const result = await getProfileSelect();
            setProfile(result);
        };
        fetch();
    }, []);

    const handleOpenExportFeatureButton = () => setExportFeatureButton(true);
    const handleCloseExportFeatureButton = () => {
        setExportFeatureButton(false);
    };

    const handleExportFeatureButton = async () => {
        await getFeatureExcel(selectedProfile as number[]);
        handleCloseExportFeatureButton();
    };
    return (
        <>
            <Frame breadCrumbs>
                {!loading && permission.data?.mapPermission ? (
                    <Fragment>
                        <Input
                            label={translateFilter(menu, t)}
                            type="filter"
                            placeholder={translateFilter(menu, t)}
                            name="filter"
                            onClick={handleSearch}
                            onEnter={handleSearch}
                            onChange={(
                                e: React.ChangeEvent<HTMLInputElement>
                            ) => {
                                setFilter(e.currentTarget.value);
                            }}
                            defaultValue={filter}
                        />
                        <InputNAddNewFrame>
                            {menu == "fleet" ? (
                                <>
                                    <NewStructure />
                                    <ChangeStructure />
                                </>
                            ) : menu == "profile" ? (
                                <>
                                    {isWDMTAdmin() ? (
                                        <>
                                            <Button
                                                name={t("export-feature")}
                                                onClick={
                                                    handleOpenExportFeatureButton
                                                }
                                            />

                                            {profile.length ? (
                                                <BackdropDataTable
                                                    backdrop={
                                                        exportFeatureButton
                                                    }
                                                    onCloseBackdrop={
                                                        handleCloseExportFeatureButton
                                                    }
                                                    columns={Object.keys(
                                                        profile[0]
                                                    ).map((key) => ({
                                                        field: key,
                                                        headerName: key,
                                                        width: 300
                                                    }))}
                                                    rows={profile}
                                                    rowId="profile_id"
                                                    setSelectedId={
                                                        setSelectedProfile
                                                    }
                                                    onConfirm={
                                                        handleExportFeatureButton
                                                    }
                                                />
                                            ) : null}
                                        </>
                                    ) : (
                                        <></>
                                    )}
                                </>
                            ) : (
                                <></>
                            )}
                            {(menu == "customer" &&
                                permission.data.mapPermission.page402) ||
                            (menu == "person" &&
                                permission.data.mapPermission.page407) ||
                            (menu == "contact" &&
                                permission.data.mapPermission.page412) ||
                            (menu == "document" &&
                                permission.data.mapPermission.page417) ||
                            (menu == "card" &&
                                permission.data.mapPermission.page422) ||
                            (menu == "address" &&
                                permission.data.mapPermission.page427) ||
                            (menu == "fleet" &&
                                permission.data.mapPermission.page432) ||
                            (menu == "vehicle" &&
                                permission.data.mapPermission.page437) ||
                            (menu == "device" &&
                                permission.data.mapPermission.page442) ||
                            (menu == "device-serial" &&
                                permission.data.mapPermission.page447) ||
                            (menu == "master-code" &&
                                permission.data.mapPermission.page452) ||
                            (menu == "vehicle-model" &&
                                permission.data.mapPermission.page457) ||
                            (menu == "user-account" &&
                                permission.data.mapPermission.page462) ||
                            (menu == "profile" &&
                                permission.data.mapPermission.page467) ? (
                                <Link to={`/setting/${menu}/add-new-${menu}`}>
                                    <Button name="เพิ่มใหม่" />
                                </Link>
                            ) : (
                                <></>
                            )}
                        </InputNAddNewFrame>

                        <Table>
                            <Thead>
                                <Tr type="thead">
                                    {menu == "customer" ? (
                                        <>
                                            {(
                                                [
                                                    {
                                                        columnId: "customer_id",
                                                        columnName: t("id")
                                                    },
                                                    {
                                                        columnId:
                                                            "customer_name",
                                                        columnName:
                                                            t("customerName")
                                                    },
                                                    {
                                                        columnId: "telephone",
                                                        columnName:
                                                            t("telephone")
                                                    },
                                                    {
                                                        columnId: "email",
                                                        columnName: t("email")
                                                    }
                                                ] as HeadColumn[]
                                            ).map((d) => (
                                                <ThClass
                                                    columnSize={d.columnSize}
                                                    columnId={d.columnId}
                                                    activeColumnId={
                                                        activeColumn
                                                    }
                                                    handleSetActiveColumnId={
                                                        handleSetActiveColumn
                                                    }
                                                    handleSetSortStatus={
                                                        handleSetSortStatus
                                                    }
                                                    sortStatus={sortStatus}
                                                    columnFilter={columnFilter}
                                                    handleSetFilterPopUp={
                                                        handleSetFilterPopUp
                                                    }
                                                    filterPopUp={filterPopUp}
                                                    handleSetColumnFilter={
                                                        handleSetColumnFilter
                                                    }
                                                >
                                                    {d.columnName}
                                                </ThClass>
                                            ))}
                                        </>
                                    ) : menu == "person" ? (
                                        <>
                                            {(
                                                [
                                                    {
                                                        columnId: "person_id",
                                                        columnName: t("id")
                                                    },
                                                    {
                                                        columnId: "fullname",
                                                        columnName:
                                                            t(
                                                                "firstName-lastName"
                                                            )
                                                    },
                                                    {
                                                        columnId: "role",
                                                        columnName: t("role")
                                                    },
                                                    {
                                                        columnId: "mobile",
                                                        columnName: t("mobile")
                                                    },
                                                    {
                                                        columnId: "email",
                                                        columnName: t("email")
                                                    }
                                                ] as HeadColumn[]
                                            ).map((d) => (
                                                <ThClass
                                                    columnSize={d.columnSize}
                                                    columnId={d.columnId}
                                                    activeColumnId={
                                                        activeColumn
                                                    }
                                                    handleSetActiveColumnId={
                                                        handleSetActiveColumn
                                                    }
                                                    handleSetSortStatus={
                                                        handleSetSortStatus
                                                    }
                                                    sortStatus={sortStatus}
                                                    columnFilter={columnFilter}
                                                    handleSetFilterPopUp={
                                                        handleSetFilterPopUp
                                                    }
                                                    filterPopUp={filterPopUp}
                                                    handleSetColumnFilter={
                                                        handleSetColumnFilter
                                                    }
                                                >
                                                    {d.columnName}
                                                </ThClass>
                                            ))}
                                        </>
                                    ) : menu == "contact" ? (
                                        <>
                                            {(
                                                [
                                                    {
                                                        columnId: "contact_id",
                                                        columnName: t("id")
                                                    },
                                                    {
                                                        columnId: "value",
                                                        columnName:
                                                            t(
                                                                "contactDescription"
                                                            )
                                                    },
                                                    {
                                                        columnId:
                                                            "contact_type",
                                                        columnName:
                                                            t("contactType")
                                                    },
                                                    {
                                                        columnId: "owner_name",
                                                        columnName: t("owner")
                                                    }
                                                ] as HeadColumn[]
                                            ).map((d) => (
                                                <ThClass
                                                    columnSize={d.columnSize}
                                                    columnId={d.columnId}
                                                    activeColumnId={
                                                        activeColumn
                                                    }
                                                    handleSetActiveColumnId={
                                                        handleSetActiveColumn
                                                    }
                                                    handleSetSortStatus={
                                                        handleSetSortStatus
                                                    }
                                                    sortStatus={sortStatus}
                                                    columnFilter={columnFilter}
                                                    handleSetFilterPopUp={
                                                        handleSetFilterPopUp
                                                    }
                                                    filterPopUp={filterPopUp}
                                                    handleSetColumnFilter={
                                                        handleSetColumnFilter
                                                    }
                                                >
                                                    {d.columnName}
                                                </ThClass>
                                            ))}
                                        </>
                                    ) : menu == "fleet" ? (
                                        <>
                                            <ThClass columnSize="small">
                                                {t("no")}
                                            </ThClass>
                                            <ThClass columnSize="large">
                                                {t("fleetName")}
                                            </ThClass>
                                            <ThClass columnSize="medium">
                                                {t("numberOfVehicle")}
                                            </ThClass>
                                        </>
                                    ) : menu == "address" ? (
                                        <>
                                            {(
                                                [
                                                    {
                                                        columnId: "address_id",
                                                        columnName: t("id")
                                                    },
                                                    {
                                                        columnId: "location",
                                                        columnName:
                                                            t(
                                                                "addressDescription"
                                                            )
                                                    },
                                                    {
                                                        columnId:
                                                            "address_type",
                                                        columnName:
                                                            t("addressType")
                                                    }
                                                ] as HeadColumn[]
                                            ).map((d) => (
                                                <ThClass
                                                    columnSize={d.columnSize}
                                                    columnId={d.columnId}
                                                    activeColumnId={
                                                        activeColumn
                                                    }
                                                    handleSetActiveColumnId={
                                                        handleSetActiveColumn
                                                    }
                                                    handleSetSortStatus={
                                                        handleSetSortStatus
                                                    }
                                                    sortStatus={sortStatus}
                                                    columnFilter={columnFilter}
                                                    handleSetFilterPopUp={
                                                        handleSetFilterPopUp
                                                    }
                                                    filterPopUp={filterPopUp}
                                                    handleSetColumnFilter={
                                                        handleSetColumnFilter
                                                    }
                                                >
                                                    {d.columnName}
                                                </ThClass>
                                            ))}
                                        </>
                                    ) : menu == "vehicle" ? (
                                        <>
                                            {(
                                                [
                                                    {
                                                        columnId: "vehicle_id",
                                                        columnName: t("id")
                                                    },
                                                    {
                                                        columnId:
                                                            "license_plate",
                                                        columnName:
                                                            t("licensePlate")
                                                    },
                                                    {
                                                        columnId: "frame_no",
                                                        columnName: t("frameNo")
                                                    },
                                                    {
                                                        columnId:
                                                            "vehicle_type",
                                                        columnName:
                                                            t("vehicleType")
                                                    },
                                                    {
                                                        columnId: "model_type",
                                                        columnName: t("model")
                                                    }
                                                ] as HeadColumn[]
                                            ).map((d) => (
                                                <ThClass
                                                    columnSize={d.columnSize}
                                                    columnId={d.columnId}
                                                    activeColumnId={
                                                        activeColumn
                                                    }
                                                    handleSetActiveColumnId={
                                                        handleSetActiveColumn
                                                    }
                                                    handleSetSortStatus={
                                                        handleSetSortStatus
                                                    }
                                                    sortStatus={sortStatus}
                                                    columnFilter={columnFilter}
                                                    handleSetFilterPopUp={
                                                        handleSetFilterPopUp
                                                    }
                                                    filterPopUp={filterPopUp}
                                                    handleSetColumnFilter={
                                                        handleSetColumnFilter
                                                    }
                                                >
                                                    {d.columnName}
                                                </ThClass>
                                            ))}
                                        </>
                                    ) : menu == "device" ? (
                                        <>
                                            {(
                                                [
                                                    {
                                                        columnId: "device_id",
                                                        columnName: t("id")
                                                    },
                                                    {
                                                        columnId: "veh_id",
                                                        columnName: t("vehId")
                                                    },
                                                    {
                                                        columnId: "serial_id",
                                                        columnName:
                                                            t("serialId")
                                                    },
                                                    {
                                                        columnId: "box_type",
                                                        columnName: t(
                                                            "type/gps-model/accessory"
                                                        )
                                                    },
                                                    {
                                                        columnId: "sim_type",
                                                        columnName: t("simType")
                                                    }
                                                ] as HeadColumn[]
                                            ).map((d) => (
                                                <ThClass
                                                    columnSize={d.columnSize}
                                                    columnId={d.columnId}
                                                    activeColumnId={
                                                        activeColumn
                                                    }
                                                    handleSetActiveColumnId={
                                                        handleSetActiveColumn
                                                    }
                                                    handleSetSortStatus={
                                                        handleSetSortStatus
                                                    }
                                                    sortStatus={sortStatus}
                                                    columnFilter={columnFilter}
                                                    handleSetFilterPopUp={
                                                        handleSetFilterPopUp
                                                    }
                                                    filterPopUp={filterPopUp}
                                                    handleSetColumnFilter={
                                                        handleSetColumnFilter
                                                    }
                                                >
                                                    {d.columnName}
                                                </ThClass>
                                            ))}
                                        </>
                                    ) : menu == "device-serial" ? (
                                        <>
                                            {(
                                                [
                                                    {
                                                        columnId:
                                                            "device_serial_id",
                                                        columnName: t("id")
                                                    },
                                                    {
                                                        columnId: "serial_id",
                                                        columnName:
                                                            t("serialId")
                                                    },
                                                    {
                                                        columnId: "device_type",
                                                        columnName: t(
                                                            "type/gps-model/accessory"
                                                        )
                                                    },
                                                    {
                                                        columnId: "create_date",
                                                        columnName:
                                                            t("createDate")
                                                    }
                                                ] as HeadColumn[]
                                            ).map((d) => (
                                                <ThClass
                                                    columnSize={d.columnSize}
                                                    columnId={d.columnId}
                                                    activeColumnId={
                                                        activeColumn
                                                    }
                                                    handleSetActiveColumnId={
                                                        handleSetActiveColumn
                                                    }
                                                    handleSetSortStatus={
                                                        handleSetSortStatus
                                                    }
                                                    sortStatus={sortStatus}
                                                    columnFilter={columnFilter}
                                                    handleSetFilterPopUp={
                                                        handleSetFilterPopUp
                                                    }
                                                    filterPopUp={filterPopUp}
                                                    handleSetColumnFilter={
                                                        handleSetColumnFilter
                                                    }
                                                >
                                                    {d.columnName}
                                                </ThClass>
                                            ))}
                                        </>
                                    ) : menu == "card" ? (
                                        <>
                                            {(
                                                [
                                                    {
                                                        columnId: "card_id",
                                                        columnName: t("id")
                                                    },
                                                    {
                                                        columnId: "card_type",
                                                        columnName:
                                                            t("cardType")
                                                    },
                                                    {
                                                        columnId: "value",
                                                        columnName:
                                                            t("cardDescription")
                                                    },

                                                    {
                                                        columnId: "owner_name",
                                                        columnName: t("owner")
                                                    }
                                                ] as HeadColumn[]
                                            ).map((d) => (
                                                <ThClass
                                                    columnSize={d.columnSize}
                                                    columnId={d.columnId}
                                                    activeColumnId={
                                                        activeColumn
                                                    }
                                                    handleSetActiveColumnId={
                                                        handleSetActiveColumn
                                                    }
                                                    handleSetSortStatus={
                                                        handleSetSortStatus
                                                    }
                                                    sortStatus={sortStatus}
                                                    columnFilter={columnFilter}
                                                    handleSetFilterPopUp={
                                                        handleSetFilterPopUp
                                                    }
                                                    filterPopUp={filterPopUp}
                                                    handleSetColumnFilter={
                                                        handleSetColumnFilter
                                                    }
                                                >
                                                    {d.columnName}
                                                </ThClass>
                                            ))}
                                        </>
                                    ) : menu == "document" ? (
                                        <>
                                            {(
                                                [
                                                    {
                                                        columnId: "document_id",
                                                        columnName: t("id")
                                                    },
                                                    {
                                                        columnId:
                                                            "document_type",
                                                        columnName:
                                                            t("documentType")
                                                    },
                                                    {
                                                        columnId:
                                                            "document_name",
                                                        columnName:
                                                            t("documentName")
                                                    },
                                                    {
                                                        columnId: "owner_name",
                                                        columnName: t("owner")
                                                    }
                                                ] as HeadColumn[]
                                            ).map((d) => (
                                                <ThClass
                                                    columnSize={d.columnSize}
                                                    columnId={d.columnId}
                                                    activeColumnId={
                                                        activeColumn
                                                    }
                                                    handleSetActiveColumnId={
                                                        handleSetActiveColumn
                                                    }
                                                    handleSetSortStatus={
                                                        handleSetSortStatus
                                                    }
                                                    sortStatus={sortStatus}
                                                    columnFilter={columnFilter}
                                                    handleSetFilterPopUp={
                                                        handleSetFilterPopUp
                                                    }
                                                    filterPopUp={filterPopUp}
                                                    handleSetColumnFilter={
                                                        handleSetColumnFilter
                                                    }
                                                >
                                                    {d.columnName}
                                                </ThClass>
                                            ))}
                                        </>
                                    ) : menu == "master-code" ? (
                                        <>
                                            {(
                                                [
                                                    {
                                                        columnId: "code_id",
                                                        columnName: t("id")
                                                    },
                                                    {
                                                        columnId: "category",
                                                        columnName:
                                                            t("category")
                                                    },
                                                    {
                                                        columnId: "class",
                                                        columnName: t("class")
                                                    },
                                                    {
                                                        columnId: "value",
                                                        columnName:
                                                            t("masterCodeName")
                                                    }
                                                ] as HeadColumn[]
                                            ).map((d) => (
                                                <ThClass
                                                    columnSize={d.columnSize}
                                                    columnId={d.columnId}
                                                    activeColumnId={
                                                        activeColumn
                                                    }
                                                    handleSetActiveColumnId={
                                                        handleSetActiveColumn
                                                    }
                                                    handleSetSortStatus={
                                                        handleSetSortStatus
                                                    }
                                                    sortStatus={sortStatus}
                                                    columnFilter={columnFilter}
                                                    handleSetFilterPopUp={
                                                        handleSetFilterPopUp
                                                    }
                                                    filterPopUp={filterPopUp}
                                                    handleSetColumnFilter={
                                                        handleSetColumnFilter
                                                    }
                                                >
                                                    {d.columnName}
                                                </ThClass>
                                            ))}
                                        </>
                                    ) : menu == "vehicle-model" ? (
                                        <>
                                            {(
                                                [
                                                    {
                                                        columnId:
                                                            "vehicle_model_id",
                                                        columnName: t("id")
                                                    },
                                                    {
                                                        columnId: "brand",
                                                        columnName: t("brand")
                                                    },
                                                    {
                                                        columnId: "model",
                                                        columnName: t("model")
                                                    },
                                                    {
                                                        columnId:
                                                            "vehicle_type",
                                                        columnName:
                                                            t("vehicle_type")
                                                    }
                                                ] as HeadColumn[]
                                            ).map((d) => (
                                                <ThClass
                                                    columnSize={d.columnSize}
                                                    columnId={d.columnId}
                                                    activeColumnId={
                                                        activeColumn
                                                    }
                                                    handleSetActiveColumnId={
                                                        handleSetActiveColumn
                                                    }
                                                    handleSetSortStatus={
                                                        handleSetSortStatus
                                                    }
                                                    sortStatus={sortStatus}
                                                    columnFilter={columnFilter}
                                                    handleSetFilterPopUp={
                                                        handleSetFilterPopUp
                                                    }
                                                    filterPopUp={filterPopUp}
                                                    handleSetColumnFilter={
                                                        handleSetColumnFilter
                                                    }
                                                >
                                                    {d.columnName}
                                                </ThClass>
                                            ))}
                                        </>
                                    ) : menu == "package" ? (
                                        <></>
                                    ) : menu == "user-account" ? (
                                        <>
                                            {(
                                                [
                                                    {
                                                        columnId: "user_id",
                                                        columnName: t("id")
                                                    },

                                                    {
                                                        columnId: "username",
                                                        columnName:
                                                            t("userName")
                                                    },
                                                    {
                                                        columnId:
                                                            "profile_name",
                                                        columnName: t("profile")
                                                    },
                                                    {
                                                        columnId: "name",
                                                        columnName: t("name")
                                                    }
                                                ] as HeadColumn[]
                                            ).map((d) => (
                                                <ThClass
                                                    columnSize={d.columnSize}
                                                    columnId={d.columnId}
                                                    activeColumnId={
                                                        activeColumn
                                                    }
                                                    handleSetActiveColumnId={
                                                        handleSetActiveColumn
                                                    }
                                                    handleSetSortStatus={
                                                        handleSetSortStatus
                                                    }
                                                    sortStatus={sortStatus}
                                                    columnFilter={columnFilter}
                                                    handleSetFilterPopUp={
                                                        handleSetFilterPopUp
                                                    }
                                                    filterPopUp={filterPopUp}
                                                    handleSetColumnFilter={
                                                        handleSetColumnFilter
                                                    }
                                                >
                                                    {d.columnName}
                                                </ThClass>
                                            ))}
                                        </>
                                    ) : menu == "profile" ? (
                                        <>
                                            {(
                                                [
                                                    {
                                                        columnId: "profile_id",
                                                        columnName: t("id")
                                                    },
                                                    {
                                                        columnId:
                                                            "profile_name",
                                                        columnName:
                                                            t("profileName")
                                                    }
                                                ] as HeadColumn[]
                                            ).map((d) => (
                                                <ThClass
                                                    columnSize={d.columnSize}
                                                    columnId={d.columnId}
                                                    activeColumnId={
                                                        activeColumn
                                                    }
                                                    handleSetActiveColumnId={
                                                        handleSetActiveColumn
                                                    }
                                                    handleSetSortStatus={
                                                        handleSetSortStatus
                                                    }
                                                    sortStatus={sortStatus}
                                                    columnFilter={columnFilter}
                                                    handleSetFilterPopUp={
                                                        handleSetFilterPopUp
                                                    }
                                                    filterPopUp={filterPopUp}
                                                    handleSetColumnFilter={
                                                        handleSetColumnFilter
                                                    }
                                                >
                                                    {d.columnName}
                                                </ThClass>
                                            ))}
                                        </>
                                    ) : (
                                        <></>
                                    )}
                                    <ThClass columnSize="medium">
                                        {t("option")}
                                    </ThClass>
                                </Tr>
                            </Thead>
                            {data ? (
                                <Fragment>
                                    <Tbody>
                                        {data.response.customer ? (
                                            (
                                                handleSort(
                                                    filterColumn([
                                                        ...data.response
                                                            .customer
                                                    ])
                                                ) as Customer["response"]["customer"]
                                            )
                                                .slice(startPage, endPage)
                                                .map((data) => (
                                                    <Tr
                                                        type="tbody"
                                                        key={data.customer_id}
                                                    >
                                                        {/* ลูกค้า */}
                                                        <Td>
                                                            {data.customer_id}
                                                        </Td>
                                                        {/* <Td>{data.customer_id}</Td> */}
                                                        <Td>
                                                            {data.customer_name}
                                                        </Td>
                                                        <Td>
                                                            {data.telephone}
                                                        </Td>
                                                        <Td>{data.email}</Td>
                                                        <Option
                                                            full
                                                            onView={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page403
                                                                    ? `/setting/customer/${data.customer_id}`
                                                                    : undefined
                                                            }
                                                            onEdit={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page404
                                                                    ? `/setting/customer/${data.customer_id}/edit`
                                                                    : undefined
                                                            }
                                                            onDelete={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page405
                                                                    ? handleDelete
                                                                    : undefined
                                                            }
                                                            id={data.customer_id.toString()}
                                                            dataName={
                                                                data.customer_name
                                                            }
                                                        ></Option>
                                                    </Tr>
                                                ))
                                        ) : data.response.person ? (
                                            (
                                                handleSort(
                                                    filterColumn([
                                                        ...data.response.person
                                                    ])
                                                ) as Person["response"]["person"]
                                            )
                                                .slice(startPage, endPage)
                                                .map((data) => (
                                                    <Tr
                                                        type="tbody"
                                                        key={data.person_id}
                                                    >
                                                        {/* คน */}
                                                        <Td>
                                                            {data.person_id}
                                                        </Td>
                                                        {/* <Td>{data.person_id}</Td> */}
                                                        <Td>{data.fullname}</Td>
                                                        <Td>
                                                            <Tag
                                                                title={
                                                                    data.role as string
                                                                }
                                                            />
                                                        </Td>
                                                        <Td>{data.mobile}</Td>
                                                        <Td>{data.email}</Td>
                                                        <Option
                                                            full
                                                            onView={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page408
                                                                    ? `/setting/person/${data.person_id}`
                                                                    : undefined
                                                            }
                                                            onEdit={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page409
                                                                    ? `/setting/person/${data.person_id}/edit`
                                                                    : undefined
                                                            }
                                                            onDelete={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page410
                                                                    ? handleDelete
                                                                    : undefined
                                                            }
                                                            id={data.person_id.toString()}
                                                            dataName={
                                                                data.fullname
                                                            }
                                                        ></Option>
                                                    </Tr>
                                                ))
                                        ) : data.response.contact ? (
                                            (
                                                handleSort(
                                                    filterColumn([
                                                        ...data.response.contact
                                                    ])
                                                ) as Contact["response"]["contact"]
                                            )
                                                .slice(startPage, endPage)
                                                .map((data) => (
                                                    <Tr
                                                        type="tbody"
                                                        key={data.contact_id}
                                                    >
                                                        {/* ติดต่อ */}
                                                        <Td>
                                                            {data.contact_id}
                                                        </Td>
                                                        <Td>{data.value}</Td>
                                                        <Td>
                                                            {data.contact_type}
                                                        </Td>
                                                        <Td>
                                                            {data.owner_name}
                                                        </Td>
                                                        <Option
                                                            full
                                                            onView={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .menu413
                                                                    ? `/setting/contact/${data.contact_id}`
                                                                    : undefined
                                                            }
                                                            onEdit={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .menu414
                                                                    ? `/setting/contact/${data.contact_id}/edit`
                                                                    : undefined
                                                            }
                                                            onDelete={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .menu415
                                                                    ? handleDelete
                                                                    : undefined
                                                            }
                                                            id={data.contact_id.toString()}
                                                            dataName={
                                                                data.value
                                                            }
                                                        ></Option>
                                                    </Tr>
                                                ))
                                        ) : data.response.address ? (
                                            (
                                                handleSort(
                                                    filterColumn([
                                                        ...data.response.address
                                                    ])
                                                ) as Address["response"]["address"]
                                            )
                                                .slice(startPage, endPage)
                                                .map((data) => (
                                                    <Tr
                                                        type="tbody"
                                                        key={data.address_id}
                                                    >
                                                        {/* ที่อยู๋ */}
                                                        <Td>
                                                            {data.address_id}
                                                        </Td>
                                                        {/* <Td>{data.address_id}</Td> */}
                                                        <Td>{data.location}</Td>
                                                        <Td>
                                                            <Tag
                                                                title={
                                                                    data.address_type
                                                                }
                                                            />
                                                        </Td>
                                                        <Option
                                                            full
                                                            onView={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page428
                                                                    ? `/setting/address/${data.address_id}`
                                                                    : undefined
                                                            }
                                                            onEdit={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page429
                                                                    ? `/setting/address/${data.address_id}/edit`
                                                                    : undefined
                                                            }
                                                            onDelete={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page430
                                                                    ? handleDelete
                                                                    : undefined
                                                            }
                                                            id={data.address_id.toString()}
                                                            dataName={
                                                                data.location
                                                            }
                                                        ></Option>
                                                    </Tr>
                                                ))
                                        ) : data.response.fleet ? (
                                            recursiveFleet(data.response.fleet)
                                        ) : data.response.vehicle ? (
                                            (
                                                handleSort(
                                                    filterColumn([
                                                        ...data.response.vehicle
                                                    ])
                                                ) as Vehicle["response"]["vehicle"]
                                            )
                                                .slice(startPage, endPage)
                                                .map((data) => (
                                                    <Tr
                                                        type="tbody"
                                                        key={data.vehicle_id}
                                                    >
                                                        {/* รถ */}
                                                        <Td>
                                                            {data.vehicle_id}
                                                        </Td>
                                                        <Td>
                                                            {data.license_plate}
                                                        </Td>
                                                        <Td>{data.frame_no}</Td>
                                                        <Td>
                                                            {data.vehicle_type}
                                                        </Td>
                                                        <Td>
                                                            {data.model_type}
                                                        </Td>
                                                        <Option
                                                            full
                                                            onView={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page438
                                                                    ? `/setting/vehicle/${data.vehicle_id}`
                                                                    : undefined
                                                            }
                                                            onEdit={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page439 &&
                                                                data.owner
                                                                    ? `/setting/vehicle/${data.vehicle_id}/edit`
                                                                    : undefined
                                                            }
                                                            onDelete={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page440 &&
                                                                data.owner
                                                                    ? handleDelete
                                                                    : undefined
                                                            }
                                                            id={data.vehicle_id.toString()}
                                                            dataName={
                                                                data.frame_no
                                                            }
                                                        ></Option>
                                                    </Tr>
                                                ))
                                        ) : data.response.device ? (
                                            (
                                                handleSort(
                                                    filterColumn([
                                                        ...data.response.device
                                                    ])
                                                ) as Device["response"]["device"]
                                            )
                                                .slice(startPage, endPage)
                                                .map((data) => (
                                                    <Tr
                                                        type="tbody"
                                                        key={data.device_id}
                                                    >
                                                        {/* รถ */}
                                                        <Td>
                                                            {data.device_id}
                                                        </Td>
                                                        <Td>{data.veh_id}</Td>
                                                        <Td>
                                                            {data.serial_id}
                                                        </Td>
                                                        <Td>{data.box_type}</Td>
                                                        <Td>{data.sim_type}</Td>
                                                        <Option
                                                            full
                                                            onView={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page443
                                                                    ? `/setting/device/${data.device_id}`
                                                                    : undefined
                                                            }
                                                            onEdit={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page444
                                                                    ? `/setting/device/${data.device_id}/edit`
                                                                    : undefined
                                                            }
                                                            onDelete={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page445
                                                                    ? handleDelete
                                                                    : undefined
                                                            }
                                                            id={data.device_id.toString()}
                                                            dataName={data.device_id.toString()}
                                                        ></Option>
                                                    </Tr>
                                                ))
                                        ) : data.response.deviceSerial ? (
                                            (
                                                handleSort(
                                                    filterColumn([
                                                        ...data.response
                                                            .deviceSerial
                                                    ])
                                                ) as DeviceSerial["response"]["deviceSerial"]
                                            )
                                                .slice(startPage, endPage)
                                                .map((data) => (
                                                    <Tr
                                                        type="tbody"
                                                        key={
                                                            data.device_serial_id
                                                        }
                                                    >
                                                        {/* รถ */}
                                                        <Td>
                                                            {
                                                                data.device_serial_id
                                                            }
                                                        </Td>
                                                        {/* <Td>{data.device_serial_id}</Td> */}
                                                        <Td>
                                                            {data.serial_id}
                                                        </Td>
                                                        <Td>
                                                            {data.device_type}
                                                        </Td>
                                                        <Td>
                                                            {data.create_date}
                                                        </Td>
                                                        <Option
                                                            full
                                                            onView={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page448
                                                                    ? `/setting/device-serial/${data.device_serial_id}`
                                                                    : undefined
                                                            }
                                                            onEdit={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page449
                                                                    ? `/setting/device-serial/${data.device_serial_id}/edit`
                                                                    : undefined
                                                            }
                                                            onDelete={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page450
                                                                    ? handleDelete
                                                                    : undefined
                                                            }
                                                            id={data.device_serial_id.toString()}
                                                            dataName={data.device_serial_id.toString()}
                                                        ></Option>
                                                    </Tr>
                                                ))
                                        ) : data.response.card ? (
                                            (
                                                handleSort(
                                                    filterColumn([
                                                        ...data.response.card
                                                    ])
                                                ) as Card["response"]["card"]
                                            )
                                                .slice(startPage, endPage)
                                                .map((data) => (
                                                    <Tr
                                                        type="tbody"
                                                        key={data.card_id}
                                                    >
                                                        {/* บัตร */}
                                                        <Td>{data.card_id}</Td>
                                                        {/* <Td>{data.card_id}</Td> */}
                                                        <Td>
                                                            {data.card_type}
                                                        </Td>
                                                        <Td>{data.value}</Td>
                                                        <Td>
                                                            {data.owner_name}
                                                        </Td>
                                                        <Option
                                                            onView={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page423
                                                                    ? `/setting/card/${data.card_id}`
                                                                    : undefined
                                                            }
                                                            onEdit={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page424
                                                                    ? `/setting/card/${data.card_id}/edit`
                                                                    : undefined
                                                            }
                                                            onDelete={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page425
                                                                    ? handleDelete
                                                                    : undefined
                                                            }
                                                            full
                                                            id={data.card_id.toString()}
                                                            dataName={data.card_id.toString()}
                                                        ></Option>
                                                    </Tr>
                                                ))
                                        ) : data.response.document ? (
                                            (
                                                handleSort(
                                                    filterColumn([
                                                        ...data.response
                                                            .document
                                                    ])
                                                ) as Document["response"]["document"]
                                            )
                                                .slice(startPage, endPage)
                                                .map((data) => (
                                                    <Tr
                                                        type="tbody"
                                                        key={data.document_id}
                                                    >
                                                        {/* เอกสาร */}
                                                        <Td>
                                                            {data.document_id}
                                                        </Td>
                                                        {/* <Td>{data.document_id}</Td> */}
                                                        <Td>
                                                            {data.document_type}
                                                        </Td>
                                                        <Td
                                                            onClick={getFile}
                                                            id={data.document_id.toString()}
                                                        >
                                                            {data.document_name}
                                                        </Td>
                                                        <Td>
                                                            {data.owner_name}
                                                        </Td>
                                                        <Option
                                                            full
                                                            onView={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page418
                                                                    ? `/setting/document/${data.document_id}`
                                                                    : undefined
                                                            }
                                                            onEdit={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page419
                                                                    ? `/setting/document/${data.document_id}/edit`
                                                                    : undefined
                                                            }
                                                            onDelete={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page420
                                                                    ? handleDelete
                                                                    : undefined
                                                            }
                                                            id={data.document_id.toString()}
                                                            dataName={data.document_name.toString()}
                                                        ></Option>
                                                    </Tr>
                                                ))
                                        ) : data.response.masterCode ? (
                                            (
                                                handleSort(
                                                    filterColumn([
                                                        ...data.response
                                                            .masterCode
                                                    ])
                                                ) as MasterCodeData["response"]["masterCode"]
                                            )
                                                .slice(startPage, endPage)
                                                .map((data) => (
                                                    <Tr
                                                        type="tbody"
                                                        key={data.code_id}
                                                    >
                                                        {/* เอกสาร */}
                                                        <Td>{data.code_id}</Td>
                                                        <Td>{data.category}</Td>
                                                        <Td>{data.class}</Td>
                                                        <Td>{data.value}</Td>
                                                        <Option
                                                            full
                                                            onView={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page453
                                                                    ? `/setting/master-code/${data.code_id}`
                                                                    : undefined
                                                            }
                                                            onEdit={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page454
                                                                    ? `/setting/master-code/${data.code_id}/edit`
                                                                    : undefined
                                                            }
                                                            onDelete={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page455
                                                                    ? handleDelete
                                                                    : undefined
                                                            }
                                                            id={data.code_id.toString()}
                                                            dataName={
                                                                data.value
                                                            }
                                                        ></Option>
                                                    </Tr>
                                                ))
                                        ) : data.response.vehicleModel ? (
                                            (
                                                handleSort(
                                                    filterColumn([
                                                        ...data.response
                                                            .vehicleModel
                                                    ])
                                                ) as VehicleModel["response"]["vehicleModel"]
                                            )
                                                .slice(startPage, endPage)
                                                .map((data) => (
                                                    <Tr
                                                        type="tbody"
                                                        key={
                                                            data.vehicle_model_id
                                                        }
                                                    >
                                                        {/* เอกสาร */}
                                                        <Td>
                                                            {
                                                                data.vehicle_model_id
                                                            }
                                                        </Td>
                                                        <Td>{data.brand}</Td>
                                                        <Td>{data.model}</Td>
                                                        <Td>
                                                            {data.vehicle_type}
                                                        </Td>
                                                        <Option
                                                            full
                                                            onView={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page458
                                                                    ? `/setting/vehicle-model/${data.vehicle_model_id}`
                                                                    : undefined
                                                            }
                                                            onEdit={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page459
                                                                    ? `/setting/vehicle-model/${data.vehicle_model_id}/edit`
                                                                    : undefined
                                                            }
                                                            onDelete={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page460
                                                                    ? handleDelete
                                                                    : undefined
                                                            }
                                                            id={data.vehicle_model_id.toString()}
                                                            dataName={
                                                                data.brand +
                                                                " " +
                                                                data.model
                                                            }
                                                        ></Option>
                                                    </Tr>
                                                ))
                                        ) : data.response.package ? (
                                            data.response.package.map(
                                                (data) => (
                                                    <Tr
                                                        type="tbody"
                                                        key={data.package_id}
                                                    >
                                                        {/* เอกสาร */}
                                                        <Td>
                                                            {data.package_id}
                                                        </Td>
                                                        <Td>
                                                            {data.package_name}
                                                        </Td>
                                                        <Td>
                                                            {data.package_type}
                                                        </Td>
                                                        <Td>
                                                            {data.license_plate}
                                                        </Td>
                                                        <Td>
                                                            {data.device_id}
                                                        </Td>
                                                        <Td>
                                                            {data.package_price}
                                                        </Td>
                                                        <Option
                                                            full
                                                            onEdit={`/setting/package/${data.package_id}/edit`}
                                                            onView={`/setting/package/${data.package_id}`}
                                                            id={data.package_id.toString()}
                                                            dataName={
                                                                data.package_name +
                                                                " " +
                                                                data.license_plate
                                                            }
                                                            onDelete={
                                                                handleDelete
                                                            }
                                                        ></Option>
                                                    </Tr>
                                                )
                                            )
                                        ) : data.response.userAccount ? (
                                            (
                                                handleSort(
                                                    filterColumn([
                                                        ...data.response
                                                            .userAccount
                                                    ])
                                                ) as UserAccount["response"]["userAccount"]
                                            )
                                                .slice(startPage, endPage)
                                                .map((data) => (
                                                    <Tr
                                                        type="tbody"
                                                        key={data.user_id}
                                                    >
                                                        {/* เอกสาร */}
                                                        <Td>{data.user_id}</Td>
                                                        <Td>{data.username}</Td>
                                                        <Td>
                                                            {data.profile_name}
                                                        </Td>{" "}
                                                        <Td>{data.name}</Td>
                                                        <Option
                                                            full
                                                            onView={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page463
                                                                    ? `/setting/user-account/${data.user_id}`
                                                                    : undefined
                                                            }
                                                            onEdit={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page464
                                                                    ? `/setting/user-account/${data.user_id}/edit`
                                                                    : undefined
                                                            }
                                                            onDelete={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page465
                                                                    ? handleDelete
                                                                    : undefined
                                                            }
                                                            id={data.user_id.toString()}
                                                            dataName={
                                                                data.username
                                                            }
                                                        ></Option>
                                                    </Tr>
                                                ))
                                        ) : data.response.profile ? (
                                            (
                                                handleSort(
                                                    filterColumn([
                                                        ...data.response.profile
                                                    ])
                                                ) as Profile["response"]["profile"]
                                            )
                                                .slice(startPage, endPage)
                                                .map((data) => (
                                                    <Tr
                                                        type="tbody"
                                                        key={data.profile_id}
                                                    >
                                                        {/* เอกสาร */}
                                                        <Td>
                                                            {data.profile_id}
                                                        </Td>
                                                        <Td>
                                                            {data.profile_name}
                                                        </Td>
                                                        <Option
                                                            full
                                                            onView={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page468
                                                                    ? `/setting/profile/${data.profile_id}`
                                                                    : undefined
                                                            }
                                                            onEdit={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page469
                                                                    ? `/setting/profile/${data.profile_id}/edit`
                                                                    : undefined
                                                            }
                                                            onDelete={
                                                                permission.data!
                                                                    .mapPermission
                                                                    .page470
                                                                    ? handleDelete
                                                                    : undefined
                                                            }
                                                            id={data.profile_id.toString()}
                                                            dataName={
                                                                data.profile_name
                                                            }
                                                        ></Option>
                                                    </Tr>
                                                ))
                                        ) : (
                                            <></>
                                        )}
                                    </Tbody>
                                </Fragment>
                            ) : (
                                <></>
                            )}
                        </Table>
                    </Fragment>
                ) : (
                    <>
                        <Skeleton
                            variant="rectangular"
                            sx={{ width: "full", height: "10vh" }}
                        />
                        <Skeleton
                            variant="rectangular"
                            sx={{
                                width: "full",
                                height: "50vh",
                                gridColumn: "span 2"
                            }}
                        />
                        <Skeleton
                            variant="rectangular"
                            sx={{
                                width: "full",
                                height: "10vh",
                                gridColumn: "span 2"
                            }}
                        />
                    </>
                )}

                <Pagination
                    maxPage={Math.ceil(count / 10)}
                    handleIncrePageNo={() => handleIncrePageNo(count)}
                    handleDecrePageNo={handleDecrePageNo}
                    currentPageNo={pageNo}
                    handleSetPageNo={handleSetPageNo}
                />
            </Frame>
        </>
    );
}
