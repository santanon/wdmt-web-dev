import { MouseEvent, useEffect, useState } from "react";
import Backdrop from "../Backdrop";
import Button from "../Button/Button";
import Input from "../Input/Input";
import Selector from "../Input/Selector";
import Divider from "../Table/Divider";
import { AlertConfirm, AlertWarning } from "shared/services/alertService";
import { VehicleSelector } from "interfaces/setting_type/vehicleType";
import { PersonSelector } from "interfaces/setting_type/personType";
import { getDriverByFleetId } from "services/setting_services/get";
import { postNewDriver } from "services/setting_services/post";

interface Props {
  startFleet: number | undefined;
  selectVehicle: number[];
  vehicle: VehicleSelector["response"]["vehicle"][0] | undefined;
  handleAfterSubmit: () => void;
}

export default function ChangeDriver({
  selectVehicle,
  startFleet,
  vehicle,
  handleAfterSubmit,
}: Props) {
  const [toggle, setToggle] = useState<boolean>(false);
  const [personSelector, setPersonSelector] = useState<
    PersonSelector | undefined
  >(undefined);
  const [newPerson, setNewPerson] = useState<{
    person_id: number | null;
    name: string;
  }>({ name: "", person_id: null });

  useEffect(() => {
    setPersonSelector(undefined);
    if (toggle && startFleet) getDriverByFleetId(startFleet, setPersonSelector);
  }, [toggle, startFleet]);

  useEffect(() => {
    if (toggle && vehicle?.person_id)
      setNewPerson({ name: vehicle.driver_name, person_id: vehicle.person_id });
  }, [toggle, vehicle?.person_id, vehicle?.driver_name]);

  const handleSetToggle = () => {
    setToggle((prev) => {
      if (prev) {
        setNewPerson({ name: "", person_id: null });
        return !prev;
      } else {
        if (!startFleet) {
          AlertWarning("กรุณาเลือกฟลีตต้นทาง", "กรุณาเลือกฟลีตต้นทาง");
          return prev;
        } else if (!selectVehicle.length || selectVehicle.length > 1) {
          AlertWarning(
            "กรุณาเลือกเลือกยานพาหนะ 1 คัน",
            "กรุณาเลือกเลือกยานพาหนะ 1 คัน"
          );

          return prev;
        } else {
          return !prev;
        }
      }
    });
  };

  const stopPropagation = (e: MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  const submitData = async () => {
    const person_id = newPerson.person_id;
    const vehicle_id = vehicle!.vehicle_id;

    const alertResult = await AlertConfirm(
      "question",
      "Comfirmation",
      "คุณต้องการเปลี่ยนผู้ขับขี่ใช่หรือไม่"
    );

    if (alertResult) {
      const postResult = await postNewDriver({
        person_id: person_id,
        vehicle_id: vehicle_id,
      });
      if (postResult) {
        handleAfterSubmit();
        handleSetToggle();
      }
    }
  };

  return (
    <>
      {toggle ? (
        <Backdrop onCancel={handleSetToggle}>
          <div
            className={`h-[333px] w-[587px]
                    bg-white rounded-md
                    grid grid-rows-[auto_auto_1fr_auto] gap-[16px]
                    px-[19px] py-[22px]
                    
        `}
            onClick={stopPropagation}
          >
            <h1>แก้ไขผู้ขับขี่</h1>
            <div>
              <Divider title="" />
            </div>
            <div className="flex flex-wrap justify-center items-center gap-2">
              <Input
                label="veh_id"
                placeholder=""
                type="regular"
                disabled
                defaultValue={vehicle?.veh_id}
              />
              <Input
                label="ป้ายทะเบียน"
                placeholder=""
                type="regular"
                disabled
                defaultValue={vehicle?.license_plate}
              />
              <Input
                label="เลขตัวถัง"
                placeholder=""
                type="regular"
                disabled
                defaultValue={vehicle?.frame_no}
              />
              <Selector
                label="ผู้ขับขี่"
                type="selector"
                personSelector={personSelector}
                setNewPerson={setNewPerson}
                defaultValue={newPerson.name}
              />
            </div>
            <div className="ml-auto">
              <Button name="ยืนยัน" onClick={submitData} />
            </div>
          </div>
        </Backdrop>
      ) : (
        <></>
      )}
      <Button name="เปลี่ยนผู้ขับขี่" onClick={handleSetToggle} />
    </>
  );
}
