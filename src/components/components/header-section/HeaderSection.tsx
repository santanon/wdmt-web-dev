import { Breadcrumbs, Divider, Typography } from "@mui/material";
import { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

type Props = {
  icon: ReactNode;
  title: string;
  mainTitle: string;
};

export default function HeaderSection({ icon, title, mainTitle }: Props) {
  const { t } = useTranslation();
  let navigate = useNavigate();

  const refreshPage = () => {
    navigate(0);
  };
  return (
    <>
      <div className="flex flex-row ">
        <div className="min-w-fit ">
          <div className="flex flex-col">
            <div>
              <Breadcrumbs aria-label="breadcrumb">
                <button color="inherit" onClick={refreshPage}>
                  {icon}
                </button>
                <Typography color="text.primary">{t(title)}</Typography>
              </Breadcrumbs>
            </div>
            <div>
              <Typography
                className="text-2xl font-semibold leading-9"
                color="text.primary"
              >
                {t(mainTitle)}
              </Typography>
            </div>
          </div>
        </div>
        <div className="mx-4 h-16">
          <Divider orientation="vertical"></Divider>
        </div>
      </div>
    </>
  );
}
