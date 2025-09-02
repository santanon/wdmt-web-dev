import { ChangeEvent, MouseEvent, useState } from "react";
import Button from "../Button/Button";
import Backdrop from "../Backdrop";
import Input from "../Input/Input";
import Divider from "../Table/Divider";
import { FleetTree, MoveFleet } from "interfaces/setting_type/fleetType";
import { TreeView } from "@mui/x-tree-view/TreeView";
import {
  CloseSquare,
  MinusSquare,
  PlusSquare,
  StyledTreeItem,
} from "../Tree/Tree";
import { Checkbox } from "@mui/material";
import {
  postFleetManageCopy,
  postFleetManageMove,
} from "services/setting_services/post";
import { AlertWarning } from "shared/services/alertService";
import { useTranslation } from "react-i18next";

interface Props {
  fleetTree: FleetTree["response"]["fleets"] | undefined;
  expandedIds: string[] | undefined;
  startFleet: number | undefined;
  selectVehicle: number[];
  type: "move" | "copy";
  handleAfterSubmit: (type: "move" | "copy") => void;
}

export default function MoveVehicle({
  fleetTree,
  expandedIds,
  selectVehicle,
  startFleet,
  handleAfterSubmit,
  type,
}: Props) {
  const [moveVehicle, setMoveVehicle] = useState<boolean>(false);
  const [filterFleet, setFilterFleet] = useState<RegExp>(/(?:)/i);
  const [endFleet, setEndFleet] = useState<number | null>(null);
  const [withDriver, setWithDriver] = useState<boolean>(false);

  const { t } = useTranslation();

  const handleStopPropagation = (e: MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  const handleSetMoveVehicle = () => {
    setMoveVehicle((prev) => {
      if (prev) {
        setFilterFleet(/(?:)/i);
        setEndFleet(null);
        setWithDriver(false);
        return !prev;
      } else {
        if (!startFleet) {
          AlertWarning(t("warning"), t("please-picking-one-starting-fleet"));
          return prev;
        } else if (!selectVehicle.length) {
          AlertWarning(t("warning"), t("please-picking-at-least-one-car"));
          return prev;
        } else {
          return !prev;
        }
      }
    });
  };

  const handleSetFilterFleet = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.currentTarget.value;
    const regex = new RegExp(value, "i");
    setFilterFleet(regex);
  };

  const handleSetEndFleet = (
    e: MouseEvent<HTMLButtonElement>,
    fleet_id: number
  ) => {
    e.stopPropagation();
    setEndFleet((prev) => {
      if (prev !== fleet_id) return fleet_id;
      else return null;
    });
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
        {fleetTree.map((f) => (
          <>
            <StyledTreeItem
              key={f.fleet_id}
              nodeId={f.fleet_id.toString()}
              label={
                <div
                  className={`flex items-center
                                    ${f.fleet_id == endFleet ? "" : ""}
                        `}
                >
                  <Checkbox
                    checked={f.fleet_id == endFleet}
                    tabIndex={-1}
                    disableRipple
                    onClick={(e) => handleSetEndFleet(e, f.fleet_id)}
                  />
                  <span
                    className={
                      f.fleet_name.toLowerCase().match(filterFleet) &&
                      !filterFleet.test("")
                        ? "bg-yellow-200"
                        : ""
                    }
                  >
                    {f.fleet_name +
                      ` [ ${
                        f.vehicle_count +
                        `${
                          f.total_vehicle_count !== f.vehicle_count
                            ? " (" + f.total_vehicle_count + ")"
                            : ""
                        }`
                      } ]`}
                  </span>
                </div>
              }
            >
              {f.children.length ? recurFleetTree(f.children) : null}
            </StyledTreeItem>
          </>
        ))}
      </>
    );
  };
  const handleSubmit = async () => {
    if (!endFleet) {
      AlertWarning(t("warning"), t("please-picking-end-fleet"));
    } else {
      const body: MoveFleet = {
        fleetDest: endFleet,
        fleetSrc: startFleet!,
        vehicleExist: selectVehicle,
        withDriver: withDriver,
      };
      const result =
        type == "move"
          ? await postFleetManageMove(body)
          : type == "copy"
          ? await postFleetManageCopy(body)
          : undefined;
      if (result) {
        handleAfterSubmit(type);
        handleSetMoveVehicle();
      }
    }
  };

  const handleSetWithDriver = () => {
    setWithDriver((prev) => !prev);
  };

  return (
    <>
      {moveVehicle ? (
        <Backdrop onCancel={handleSetMoveVehicle}>
          <div
            className={`h-[779px] w-[606.67px]
                      py-[17px] px-[18.42px]
                      bg-white 
                      rounded-md
                      grid grid-rows-[auto_auto_auto_1fr_auto_auto] gap-3
          `}
            onClick={handleStopPropagation}
          >
            <h1 className="">{t("end-fleet")}</h1>
            <div>
              <Divider title="" />
            </div>
            <Input type="filter" onChange={handleSetFilterFleet} />
            <div
              className={`overflow-auto
                        border border-[#D0D5DD]
                        rounded-md
                        shadow-md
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
                  {fleetTree ? (
                    recurFleetTree(matchFleetName(fleetTree))
                  ) : (
                    <></>
                  )}
                </TreeView>
              ) : (
                <></>
              )}
            </div>
            <div className="flex justify-between items-center">
              <Input
                type="checkbox-form"
                label={t("move-with-driver")}
                onChecked={handleSetWithDriver}
                disabled={type == "copy"}
              />
              <Button name="ยืนยัน" onClick={handleSubmit} />
            </div>
          </div>
        </Backdrop>
      ) : (
        <></>
      )}
      <Button
        name={type == "move" ? "ย้าย" : "คัดลอก"}
        onClick={handleSetMoveVehicle}
      ></Button>
    </>
  );
}
