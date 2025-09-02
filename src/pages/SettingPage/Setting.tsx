import Frame from "components/setting_component/Layout/Frame";
import dayjs from "dayjs";

export default function Setting() {
    return (
        <Frame breadCrumbs>
            <>{dayjs().utc().format()}</>
        </Frame>
    );
}
