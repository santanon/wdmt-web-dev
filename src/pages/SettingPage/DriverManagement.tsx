import { Checkbox, Skeleton } from "@mui/material";
import { TreeView } from "@mui/x-tree-view/TreeView";
import Button from "components/setting_component/Button/Button";
import Input from "components/setting_component/Input/Input";
import Frame from "components/setting_component/Layout/Frame";
import CopyDriver from "components/setting_component/PopUp/CopyDriver";
import FindDriver from "components/setting_component/PopUp/FindDriver";
import MoveDriver from "components/setting_component/PopUp/MoveDriver";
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
import { FleetTree } from "interfaces/setting_type/fleetType";
import {
  PersonSelector,
  RemovePerson,
} from "interfaces/setting_type/personType";
import {
  ChangeEvent,
  MouseEvent,
  useCallback,
  useEffect,
  useState,
} from "react";
import { useTranslation } from "react-i18next";
import { getFleetTree, getDriver } from "services/setting_services/get";
import { postRemoveDriver } from "services/setting_services/post";
import { AlertConfirm, AlertWarning } from "shared/services/alertService";
import { resetState } from "shared/setting/resetState";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

export default function DriverManagement() {
  const { t } = useTranslation();
  const [fleetTree, setFleetTree] = useState<FleetTree["response"]["fleets"]>();
  const [expandedIds, setExpandedIds] = useState<string[]>();
  const [filterFleet, setFilterFleet] = useState<RegExp>(/(?:)/i);
  const [startFleet, setStartFleet] = useState<number>();
  const [selectPerson, setSelectPerson] = useState<number[]>([]);
  const [driverByFleetId, setDriverByFleetId] =
    useState<PersonSelector["response"]["persons"]>();
  const [filterPerson, setFilterPerson] = useState<RegExp>(/(?:)/i);
  const [checkAllPerson, setCheckAllPerson] = useState<boolean>(false);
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
    setCheckAllPerson(false);
    setDriverByFleetId(undefined);
    setSelectPerson([]);
    if (startFleet) getDriver(startFleet, setDriverByFleetId, signal);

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

  const handleSetFilterPerson = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.currentTarget.value;
    const regex = new RegExp(value, "i");
    setFilterPerson(regex);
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

  const handleSetSelectPerson = (
    e: ChangeEvent<HTMLInputElement>,
    person_id: number
  ) => {
    const checked = e.currentTarget.checked;
    if (checked && !selectPerson.includes(person_id))
      setSelectPerson((prev) => [...prev, person_id]);
    else setSelectPerson((prev) => [...prev.filter((id) => id !== person_id)]);
  };

  const handleSetSelectPersonAll = (e: ChangeEvent<HTMLInputElement>) => {
    const checked = e.currentTarget.checked;
    if (checked && driverByFleetId) {
      setCheckAllPerson(true);
      for (const id of driverByFleetId)
        if (!selectPerson.includes(id.person_id))
          setSelectPerson((prev) => [...prev, id.person_id]);
    } else {
      setCheckAllPerson(false);
      setSelectPerson([]);
    }
  };

  const handleAfterSubmit = () => {
    getFleetTree(setFleetTree);
    setStartFleet(() => undefined);
  };

  const handleRemovePerson = async () => {
    if (!startFleet)
      AlertWarning(t("warning"), t("please-picking-one-starting-fleet"));
    else if (!selectPerson.length)
      AlertWarning(t("warning"), t("please-picking-at-least-one-driver"));
    else {
      const body: RemovePerson = {
        fleetSrc: startFleet,
        personExist: selectPerson,
      };

      const confirm = await AlertConfirm(
        "question",
        t("remove-driver"),
        t("do-you-want-to-remove-this-driver")
      );

      if (confirm) {
        const result = await postRemoveDriver(body);

        if (result) handleAfterSubmit();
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
            label={t("firstName-lastName")}
            onChange={handleSetFilterPerson}
            type="regular"
            placeholder={t("firstName-lastName")}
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
                  {driverByFleetId && driverByFleetId.length ? (
                    <Input
                      type="checkbox"
                      onChange={handleSetSelectPersonAll}
                      checked={checkAllPerson}
                    />
                  ) : (
                    <></>
                  )}
                </ThClass>
                <ThClass>{t("firstName-lastName")}</ThClass>
                <ThClass>{t("role")}</ThClass>
                <ThClass>{t("mobile")}</ThClass>
                <ThClass>{t("email")}</ThClass>
              </Tr>
            </Thead>
            <Tbody>
              {driverByFleetId ? (
                <>
                  {driverByFleetId
                    .filter((d) => d.fullname.toLowerCase().match(filterPerson))
                    .map((d) => (
                      <>
                        <Tr type="tbody">
                          <Td>
                            <Input
                              type="checkbox"
                              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                                handleSetSelectPerson(e, d.person_id)
                              }
                              checked={selectPerson.includes(d.person_id)}
                            />
                          </Td>
                          <Td>{d.fullname}</Td>
                          <Td>{d.role}</Td>
                          <Td>{d.mobile}</Td>
                          <Td>{d.email}</Td>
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
          <FindDriver
            handleSetStartFleetForSearchButton={
              handleSetStartFleetForSearchButton
            }
          />
          {permission.data?.mapPermission.page480 ? (
            <MoveDriver
              startFleet={startFleet}
              selectDriver={selectPerson}
              expandedIds={expandedIds}
              fleetTree={fleetTree}
              handleAfterSubmit={handleAfterSubmit}
            />
          ) : null}
          {permission.data?.mapPermission.page481 ? (
            <CopyDriver
              startFleet={startFleet}
              selectDriver={selectPerson}
              expandedIds={expandedIds}
              fleetTree={fleetTree}
              handleAfterSubmit={handleAfterSubmit}
            />
          ) : null}
          {permission.data?.mapPermission.page482 ? (
            <Button name="ลบ" onClick={handleRemovePerson} />
          ) : null}
        </div>
      </div>
    </Frame>
  );
}
