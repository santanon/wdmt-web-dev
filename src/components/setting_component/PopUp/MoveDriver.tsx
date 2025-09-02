import { ChangeEvent, MouseEvent, useState } from "react";
import Button from "../Button/Button";
import Backdrop from "../Backdrop";
import Input from "../Input/Input";
import Divider from "../Table/Divider";
import { FleetTree } from "interfaces/setting_type/fleetType";
import { TreeView } from "@mui/x-tree-view/TreeView";
import {
  CloseSquare,
  MinusSquare,
  PlusSquare,
  StyledTreeItem,
} from "../Tree/Tree";
import { Checkbox } from "@mui/material";
import { postMoveDriver } from "services/setting_services/post";
import { AlertWarning } from "shared/services/alertService";
import { useTranslation } from "react-i18next";
import { MovePerson } from "interfaces/setting_type/personType";

interface Props {
  fleetTree: FleetTree["response"]["fleets"] | undefined;
  expandedIds: string[] | undefined;
  startFleet: number | undefined;
  selectDriver: number[];
  handleAfterSubmit: () => void;
}

export default function MoveDriver({
  fleetTree,
  expandedIds,
  selectDriver,
  startFleet,
  handleAfterSubmit,
}: Props) {
  const [moveDriver, setMoveDriver] = useState<boolean>(false);
  const [filterFleet, setFilterFleet] = useState<RegExp>(/(?:)/i);
  const [endFleet, setEndFleet] = useState<number | null>(null);

  const { t } = useTranslation();

  const handleStopPropagation = (e: MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  const handleSetMoveDriver = () => {
    setMoveDriver((prev) => {
      if (prev) {
        setFilterFleet(/(?:)/i);
        setEndFleet(null);
        return !prev;
      } else {
        if (!startFleet) {
          AlertWarning(t("warning"), t("please-picking-one-starting-fleet"));
          return prev;
        } else if (!selectDriver.length) {
          AlertWarning(t("warning"), t("please-picking-at-least-one-driver"));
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
      const body: MovePerson = {
        fleetDest: endFleet,
        fleetSrc: startFleet!,
        personExist: selectDriver,
      };
      const result = await postMoveDriver(body);
      if (result) {
        handleAfterSubmit();
        handleSetMoveDriver();
      }
    }
  };
  return (
    <>
      {moveDriver ? (
        <Backdrop onCancel={handleSetMoveDriver}>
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
            <div className="flex justify-end items-center">
              <Button name="ยืนยัน" onClick={handleSubmit} />
            </div>
          </div>
        </Backdrop>
      ) : (
        <></>
      )}
      <Button name={"ย้าย"} onClick={handleSetMoveDriver}></Button>
    </>
  );
}
