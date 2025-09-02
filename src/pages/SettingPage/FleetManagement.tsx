import { Checkbox, Skeleton } from "@mui/material";
import { TreeView } from "@mui/x-tree-view/TreeView";
import Button from "components/setting_component/Button/Button";
import Input from "components/setting_component/Input/Input";
import Frame from "components/setting_component/Layout/Frame";
import ChangeDriver from "components/setting_component/PopUp/ChangeDriver";
import FindVehicle from "components/setting_component/PopUp/FindVehicle";
import MoveOCopyVehicle from "components/setting_component/PopUp/MoveOCopyVehicle";
import Table from "components/setting_component/Table/Table";
import Tbody from "components/setting_component/Table/Tbody";
import Td from "components/setting_component/Table/Td";
import { ThClass } from "components/setting_component/Table/Th";
import Thead from "components/setting_component/Table/Thead";
import Tr from "components/setting_component/Table/Tr";
import {
  MinusSquare,
  PlusSquare,
  CloseSquare,
  StyledTreeItem,
} from "components/setting_component/Tree/Tree";
import { FleetTree, RemoveFleet } from "interfaces/setting_type/fleetType";
import { VehicleSelector } from "interfaces/setting_type/vehicleType";
import {
  ChangeEvent,
  MouseEvent,
  useCallback,
  useEffect,
  useState,
} from "react";
import { useTranslation } from "react-i18next";
import { getFleetTree, getVehicleByFleet } from "services/setting_services/get";
import { postFleetManageRemove } from "services/setting_services/post";
import { AlertConfirm, AlertWarning } from "shared/services/alertService";
import { resetState } from "shared/setting/resetState";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

export default function FleetManagement() {
  const { t, i18n } = useTranslation();
  const [fleetTree, setFleetTree] = useState<FleetTree["response"]["fleets"]>();
  const [expandedIds, setExpandedIds] = useState<string[]>();
  const [filterFleet, setFilterFleet] = useState<RegExp>(/(?:)/i);
  const [startFleet, setStartFleet] = useState<number>();
  const [selectVehicle, setSelectVehicle] = useState<number[]>([]);
  const [vehicleByFleet, setVehicleByFleet] =
    useState<VehicleSelector["response"]["vehicle"]>();
  const [filterVehicle, setFilterVehicle] = useState<RegExp>(/(?:)/i);
  const [checkAllVehicle, setCheckAllVehicle] = useState<boolean>(false);
  const permission = useGetPermissionQuery();

  useEffect(() => {
    getFleetTree(setFleetTree);
    resetState();
  }, []);

  const idsOfArray = useCallback(
    (fleetTree: FleetTree["response"]["fleets"], ids: string[] = []) => {
      for (const fleet of fleetTree) {
        if (fleet.children.length) {
          ids.push(fleet.fleet_id.toString());
          idsOfArray(fleet.children, ids);
        }
      }

      return ids;
    },
    []
  );

  useEffect(() => {
    if (fleetTree) setExpandedIds(idsOfArray(fleetTree));
  }, [fleetTree, idsOfArray]);

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;
    setCheckAllVehicle(false);
    setVehicleByFleet(undefined);
    setSelectVehicle([]);
    if (startFleet) {
      getVehicleByFleet(startFleet, setVehicleByFleet, signal);
    }
    return () => abortController.abort();
  }, [startFleet]);

  const handleSetStartFleet = (
    e: MouseEvent<HTMLButtonElement>,
    fleet_id: number
  ) => {
    e.stopPropagation();
    if (fleet_id == startFleet) setStartFleet(undefined);
    else setStartFleet(fleet_id);
  };

  const handleSetFileterFleet = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.currentTarget.value;
    const regex = new RegExp(value, "i");
    setFilterFleet(regex);
  };

  const handleSetFilterVehicle = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.currentTarget.value;
    const regex = new RegExp(value, "i");
    setFilterVehicle(regex);
  };

  const handleSetStartFleetForSearchButton = (fleet_id: number) => {
    setStartFleet(fleet_id);
  };

  const matchFleetName = (fleetTree: FleetTree["response"]["fleets"]) => {
    return fleetTree.filter((f) => dfsNodes(f));
  };

  const dfsNodes = (fleetTree: FleetTree["response"]["fleets"][0]): boolean => {
    let match = false;

    const dfsInOrder = (fleetTree: FleetTree["response"]["fleets"][0]) => {
      if (fleetTree.fleet_name.toLowerCase().match(filterFleet ?? ""))
        match = true;

      for (const f of fleetTree.children) if (!match) dfsInOrder(f);
    };
    dfsInOrder(fleetTree);

    return match;
  };

  const recurFleetTree = (fleetTree: FleetTree["response"]["fleets"]) => {
    return (
      <>
        {fleetTree.map((fleet) => (
          <>
            <StyledTreeItem
              key={fleet.fleet_id}
              nodeId={fleet.fleet_id.toString()}
              label={
                <div
                  className={`flex items-center
                                  ${fleet.fleet_id == startFleet ? "" : ""}
                      `}
                >
                  <Checkbox
                    checked={fleet.fleet_id == startFleet}
                    tabIndex={-1}
                    disableRipple
                    onClick={(e) => handleSetStartFleet(e, fleet.fleet_id)}
                  />
                  <span
                    className={
                      fleet.fleet_name.toLowerCase().match(filterFleet) &&
                      !filterFleet.test("")
                        ? "bg-yellow-200"
                        : ""
                    }
                  >
                    {fleet.fleet_name +
                      ` [ ${
                        fleet.vehicle_count +
                        `${
                          fleet.total_vehicle_count !== fleet.vehicle_count
                            ? " (" + fleet.total_vehicle_count + ")"
                            : ""
                        }`
                      } ]`}
                  </span>
                </div>
              }
            >
              {fleet.children.length ? recurFleetTree(fleet.children) : null}
            </StyledTreeItem>
          </>
        ))}
      </>
    );
  };

  const handleSetSelectVehicle = (
    e: ChangeEvent<HTMLInputElement>,
    vehicle_id: number
  ) => {
    const checked = e.currentTarget.checked;
    if (checked && !selectVehicle.includes(vehicle_id))
      setSelectVehicle((prev) => [...prev, vehicle_id]);
    else
      setSelectVehicle((prev) => [...prev.filter((id) => id !== vehicle_id)]);
  };

  const handleSetSelectVehicleAll = (e: ChangeEvent<HTMLInputElement>) => {
    const checked = e.currentTarget.checked;
    if (checked && vehicleByFleet) {
      setCheckAllVehicle(true);
      for (const id of vehicleByFleet)
        if (!selectVehicle.includes(id.vehicle_id))
          setSelectVehicle((prev) => [...prev, id.vehicle_id]);
    } else {
      setCheckAllVehicle(false);
      setSelectVehicle([]);
    }
  };

  const handleAfterSubmit = () => {
    getFleetTree(setFleetTree);
    setStartFleet(() => undefined);
  };

  const handleRemoveVehicle = async () => {
    if (!startFleet) {
      AlertWarning(t("warning"), t("please-picking-one-starting-fleet"));
    } else if (!selectVehicle.length) {
      AlertWarning(t("warning"), t("please-picking-at-least-one-car"));
    } else {
      let accept = true;

      for (const id of selectVehicle) {
        const vehicle = vehicleByFleet?.find((v) => v.vehicle_id == id);
        if (vehicle && vehicle.count_data == 1) {
          const licensePlate = vehicle.license_plate;

          const result = await AlertConfirm(
            "warning",
            i18n.language == "th"
              ? `ทะเบียน ${licensePlate} เป็นข้อมูลสุดท้ายในระบบ`
              : `${licensePlate} is the last data in all fleets`,
            i18n.language == "th"
              ? `คุณต้องการลบยานยนต์ ทะเบียน ${licensePlate} ออกจากกลุ่มยานยนต์ หรือไม่`
              : `Do you want to remove ${licensePlate} from the fleet or not`
          );
          accept = result;
          if (!result) break;
        }
      }

      if (accept) {
        const result = await AlertConfirm(
          "question",
          t("remove-vehicle-data"),
          t("do-you-want-to-remove-vehicle-from-fleet-or-not")
        );

        if (result) {
          if (!startFleet) {
            AlertWarning(t("warning"), t("please-picking-one-starting-fleet"));
          } else if (!selectVehicle.length) {
            AlertWarning(t("warning"), t("please-picking-at-least-one-car"));
          } else {
            const body: RemoveFleet = {
              fleetSrc: startFleet,
              vehicleExist: selectVehicle,
            };
            const result = await postFleetManageRemove(body);
            if (result) handleAfterSubmit();
          }
        }
      }
    }
  };

  return (
    <Frame breadCrumbs>
      <div
        className={`grid grid-cols-[auto_1fr_auto] gap-x-5 gap-y-3
                    col-span-2
        `}
      >
        <div>
          <Input
            label={t("starting-fleet")}
            onChange={handleSetFileterFleet}
            type="regular"
            placeholder={t("search-fleet")}
          />
        </div>
        <div
          className={`w-[500px]
                      h-[686px]
                      row-start-2
                      overflow-auto
                      shadow-sm
                      border border-[#D0D5DD] rounded-md
          `}
        >
          {expandedIds ? (
            <TreeView
              aria-label="customized"
              defaultExpanded={expandedIds}
              defaultCollapseIcon={<MinusSquare />}
              defaultExpandIcon={<PlusSquare />}
              defaultEndIcon={<CloseSquare />}
              sx={{ overflowX: "hidden" }}
            >
              {fleetTree ? recurFleetTree(matchFleetName(fleetTree)) : <></>}
            </TreeView>
          ) : (
            <div className="flex flex-col gap-3 px-3 py-2">
              {Array.from({ length: 15 }).map(() => (
                <Skeleton variant="rectangular" className="h-[42px]" />
              ))}
            </div>
          )}
        </div>
        <div>
          <Input
            label={t("vehicle")}
            onChange={handleSetFilterVehicle}
            type="regular"
            placeholder={t("licenseplate-or-frameno")}
          />
        </div>
        <div
          className={`row-start-2
                      w-full
                      h-[686px]
                      overflow-auto
                      border border-[#D0D5DD]
          `}
        >
          <Table>
            <Thead>
              <Tr type="thead">
                <ThClass columnSize="small">
                  {vehicleByFleet && vehicleByFleet.length ? (
                    <Input
                      type="checkbox"
                      onChange={handleSetSelectVehicleAll}
                      checked={checkAllVehicle}
                    />
                  ) : (
                    <></>
                  )}
                </ThClass>
                <ThClass>{t("vehId")}</ThClass>
                <ThClass>{t("licensePlate")}</ThClass>
                <ThClass>{t("frameNo")}</ThClass>
                <ThClass>{t("driver")}</ThClass>
              </Tr>
            </Thead>
            <Tbody>
              {vehicleByFleet ? (
                <>
                  {vehicleByFleet
                    .filter(
                      (v) =>
                        v.frame_no.toLowerCase().match(filterVehicle) ||
                        v.license_plate.toLowerCase().match(filterVehicle)
                    )
                    .map((v) => (
                      <>
                        <Tr type="tbody">
                          <Td>
                            <Input
                              type="checkbox"
                              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                                handleSetSelectVehicle(e, v.vehicle_id)
                              }
                              checked={selectVehicle.includes(v.vehicle_id)}
                            />
                          </Td>
                          <Td>{v.veh_id}</Td>
                          <Td>{v.license_plate}</Td>
                          <Td>{v.frame_no}</Td>
                          <Td>{t(v.driver_name)}</Td>
                        </Tr>
                      </>
                    ))}
                </>
              ) : (
                <>
                  {startFleet ? (
                    Array.from({ length: 10 }).map(() => (
                      <Tr type="tbody">
                        {Array.from({ length: 5 }).map(() => (
                          <Td>
                            <Skeleton variant="rectangular" />
                          </Td>
                        ))}
                      </Tr>
                    ))
                  ) : (
                    <></>
                  )}
                </>
              )}
            </Tbody>
          </Table>
        </div>
        <div
          className={`col-start-3 row-start-2
                      flex flex-col gap-3
          `}
        >
          <FindVehicle
            handleSetStartFleetForSearchButton={
              handleSetStartFleetForSearchButton
            }
          />
          {permission.data?.mapPermission.page476 ? (
            <MoveOCopyVehicle
              fleetTree={fleetTree}
              expandedIds={expandedIds}
              startFleet={startFleet}
              selectVehicle={selectVehicle}
              handleAfterSubmit={handleAfterSubmit}
              type="move"
            />
          ) : null}
          {permission.data?.mapPermission.page477 ? (
            <MoveOCopyVehicle
              fleetTree={fleetTree}
              expandedIds={expandedIds}
              startFleet={startFleet}
              selectVehicle={selectVehicle}
              handleAfterSubmit={handleAfterSubmit}
              type="copy"
            />
          ) : null}
          {permission.data?.mapPermission.page478 ? (
            <ChangeDriver
              selectVehicle={selectVehicle}
              startFleet={startFleet}
              vehicle={vehicleByFleet?.find(
                (d) => d.vehicle_id == selectVehicle[0]
              )}
              handleAfterSubmit={handleAfterSubmit}
            />
          ) : null}
          {permission.data?.mapPermission.page479 ? (
            <Button name="ลบ" onClick={handleRemoveVehicle} />
          ) : null}
        </div>
      </div>
    </Frame>
  );
}
