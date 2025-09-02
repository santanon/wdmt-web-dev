import { ChangeEvent, MouseEvent, UIEvent, useEffect, useState } from "react";
import Button from "../Button/Button";
import Backdrop from "../Backdrop";
import { getAllDriverNFleet } from "services/setting_services/get";
import Input from "../Input/Input";
import Divider from "../Table/Divider";
import Table from "../Table/Table";
import Thead from "../Table/Thead";
import Tbody from "../Table/Tbody";
import { ThClass } from "../Table/Th";
import Tr from "../Table/Tr";
import Td from "../Table/Td";
import { DriverWithFleet } from "interfaces/setting_type/personType";
import { useTranslation } from "react-i18next";

interface Props {
  handleSetStartFleetForSearchButton: (fleet_id: number) => void;
}

export default function FindDriver({
  handleSetStartFleetForSearchButton,
}: Props) {
  const [findDriver, setFindDriver] = useState<boolean>(false);
  const [driverInFleet, setDriverInFleet] =
    useState<DriverWithFleet["response"]>();
  const [filter, setFilter] = useState<RegExp>(/(?:)/i);
  const [limit, setLimit] = useState<number>(10);
  const { t } = useTranslation();

  useEffect(() => {
    getAllDriverNFleet(setDriverInFleet);
    setFilter(/(?:)/i);
  }, [findDriver]);

  const handleSetFindDriver = () => {
    if (findDriver) {
      setLimit(10);
      setFindDriver(false);
    } else setFindDriver(true);
  };

  const handleStopPropagation = (e: MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  const handleSetStartFleet = (id: number) => {
    handleSetStartFleetForSearchButton(id);
    handleSetFindDriver();
  };

  const handleSetFilterDriver = (e: ChangeEvent<HTMLInputElement>) => {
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
      {findDriver ? (
        <Backdrop onCancel={handleSetFindDriver}>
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
              placeholder={t("name")}
              onChange={handleSetFilterDriver}
            />
            <div className="overflow-auto" onScroll={handleScrollLimit}>
              <Table>
                <Thead>
                  <Tr type="thead">
                    <ThClass>{t("fleet")}</ThClass>
                    <ThClass>{t("firstName-lastName")}</ThClass>
                  </Tr>
                </Thead>
                <Tbody>
                  {driverInFleet ? (
                    <>
                      {driverInFleet
                        .filter((d) => d.fullname.toLowerCase().match(filter))
                        .slice(0, limit)
                        .map((d, i) => (
                          <Tr
                            type="tbody"
                            onClick={() => handleSetStartFleet(d.fleet_id)}
                            key={i}
                          >
                            <Td>{d.fleet_name}</Td>
                            <Td>{d.fullname}</Td>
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

      <Button name="ค้นหา" onClick={handleSetFindDriver}></Button>
    </>
  );
}
