import { ChangeEvent, MouseEvent, UIEvent, useEffect, useState } from "react";
import Button from "../Button/Button";
import Backdrop from "../Backdrop";
import { VehicleInFleet } from "interfaces/setting_type/fleetType";
import { getVehicleInFleet } from "services/setting_services/get";
import Input from "../Input/Input";
import Divider from "../Table/Divider";
import Table from "../Table/Table";
import Thead from "../Table/Thead";
import Tbody from "../Table/Tbody";
import { ThClass } from "../Table/Th";
import Tr from "../Table/Tr";
import Td from "../Table/Td";
import { useTranslation } from "react-i18next";

interface Props {
  handleSetStartFleetForSearchButton: (fleet_id: number) => void;
}

export default function FindVehicle({
  handleSetStartFleetForSearchButton,
}: Props) {
  const { t } = useTranslation();
  const [findVehicle, setFindVehicle] = useState<boolean>(false);
  const [vehicleInFleet, setVehicleInFleet] =
    useState<VehicleInFleet["response"]>();
  const [filter, setFilter] = useState<RegExp>(/(?:)/i);
  const [limit, setLimit] = useState<number>(10);

  useEffect(() => {
    getVehicleInFleet(setVehicleInFleet);
    setFilter(/(?:)/i);
  }, [findVehicle]);

  const handleSetFindVehicle = () => {
    if (findVehicle) {
      setLimit(10);
      setFindVehicle(false);
    } else setFindVehicle(true);
  };

  const handleStopPropagation = (e: MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  const handleSetStartFleet = (fleet_id: number) => {
    handleSetStartFleetForSearchButton(fleet_id);
    handleSetFindVehicle();
  };

  const handleSetFilterVehicle = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.currentTarget.value;
    const regex = new RegExp(value, "i");
    setLimit(10);
    setFilter(regex);
  };

  const handleScrollLimit = (e: UIEvent<HTMLDivElement>) => {
    const maxHeight =
      e.currentTarget.scrollHeight - e.currentTarget.clientHeight;
    const currentHeight = e.currentTarget.scrollTop;

    if (currentHeight / maxHeight > 0.9) setLimit((prev) => prev + 10);
  };

  return (
    <>
      {findVehicle ? (
        <Backdrop onCancel={handleSetFindVehicle}>
          <div
            className={`w-[720px] h-[534px]
            bg-white
                        rounded-md
                        px-[19px] py-[22px]
                        flex flex-col gap-[16px]
                        `}
            onClick={handleStopPropagation}
          >
            <h1>{t("search-list")}</h1>
            <div>
              <Divider title="" />
            </div>
            <Input
              type="filter"
              placeholder="ทะเบียน หรือ veh_id"
              onChange={handleSetFilterVehicle}
            />
            <div className="overflow-auto" onScroll={handleScrollLimit}>
              <Table>
                <Thead>
                  <Tr type="thead">
                    <ThClass>กลุ่มยานยนต์</ThClass>
                    <ThClass>veh_id</ThClass>
                    <ThClass>ทะเบียน</ThClass>
                    <ThClass>เลขตัวถัง</ThClass>
                  </Tr>
                </Thead>
                <Tbody>
                  {vehicleInFleet ? (
                    <>
                      {vehicleInFleet
                        .filter(
                          (v) =>
                            v.license_plate.match(filter) ||
                            v.veh_id.toString().match(filter)
                        )
                        .slice(0, limit)
                        .map((v, i) => (
                          <Tr
                            type="tbody"
                            onClick={() => handleSetStartFleet(v.fleet_id)}
                            key={i}
                          >
                            <Td>{v.fleet_name}</Td>
                            <Td>{v.veh_id}</Td>
                            <Td>{v.license_plate}</Td>
                            <Td>{v.frame_no}</Td>
                          </Tr>
                        ))}
                    </>
                  ) : (
                    <></>
                  )}
                </Tbody>
              </Table>
            </div>
          </div>
        </Backdrop>
      ) : (
        <></>
      )}

      <Button name="ค้นหา" onClick={handleSetFindVehicle}></Button>
    </>
  );
}
