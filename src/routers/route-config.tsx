import AddNewAddress from "pages/SettingPage/AddNewAddress";
import AddNewCard from "pages/SettingPage/AddNewCard";
import AddNewContact from "pages/SettingPage/AddNewContact";
import AddNewCustomer from "pages/SettingPage/AddNewCustomer";
import AddNewDevice from "pages/SettingPage/AddNewDevice";
import AddNewDocument from "pages/SettingPage/AddNewDocument";
import AddNewFleet from "pages/SettingPage/AddNewFleet";
import AddNewPerson from "pages/SettingPage/AddNewPerson";
import AddNewVehicle from "pages/SettingPage/AddNewVehicle";
import DriverManagement from "pages/SettingPage/DriverManagement";
import FleetManagement from "pages/SettingPage/FleetManagement";
import Main from "pages/SettingPage/Main";
import MainEvent from "pages/SettingPage/MainNotification";
import Main_AddNewNViewNEdit from "pages/SettingPage/Main_AddNewNViewNEdit";
import Renter from "pages/SettingPage/Renter";
import Setting from "pages/SettingPage/Setting";
import { RouteProps } from "react-router-dom";

export const routeConfig: RouteProps[] = [];

const pushPathToRouter = (path: string, element: JSX.Element, id: string) => {
    routeConfig.push({ path: path, element: element, id: id });
};

pushPathToRouter("/setting", <Setting />, "group401");
pushPathToRouter("/setting/customer", <Main />, "menu401");
pushPathToRouter("/setting/person", <Main />, "menu402");
pushPathToRouter("/setting/contact", <Main />, "menu403");
pushPathToRouter("/setting/document", <Main />, "menu404");
pushPathToRouter("/setting/card", <Main />, "menu405");
pushPathToRouter("/setting/address", <Main />, "menu406");
pushPathToRouter("/setting/fleet", <Main />, "menu407");
pushPathToRouter("/setting/vehicle", <Main />, "menu408");
pushPathToRouter("/setting/device", <Main />, "menu409");
pushPathToRouter("/setting/device-serial", <Main />, "menu410");
pushPathToRouter("/setting/master-code", <Main />, "menu411");
pushPathToRouter("/setting/vehicle-model", <Main />, "menu412");
// pushPathToRouter("/setting/package", <Main />, "menu413");
pushPathToRouter("/setting/user-account", <Main />, "menu413");
pushPathToRouter("/setting/profile", <Main />, "menu414");
pushPathToRouter("/setting/notification", <MainEvent />, "menu415");
pushPathToRouter("/setting/fleet-management", <FleetManagement />, "menu416");
pushPathToRouter("/setting/driver-management", <DriverManagement />, "menu417");

pushPathToRouter(
    "/setting/customer/add-new-customer",
    <Main_AddNewNViewNEdit />,
    "page402"
);
pushPathToRouter(
    "/setting/customer/:customer_id",
    <Main_AddNewNViewNEdit />,
    "page403"
);
pushPathToRouter(
    "/setting/customer/:customer_id/edit",
    <Main_AddNewNViewNEdit />,
    "page404"
);
pushPathToRouter(
    "/setting/customer/add-new-customer/add-new-contact",
    <AddNewContact />,
    "button404"
);
pushPathToRouter(
    "/setting/customer/add-new-customer/add-new-vehicle",
    <AddNewVehicle />,
    "button407"
);
pushPathToRouter(
    "/setting/customer/add-new-customer/add-new-person",
    <AddNewPerson />,
    "button403"
);
pushPathToRouter(
    "/setting/customer/add-new-customer/add-new-address",
    <AddNewAddress />,
    "button406"
);
pushPathToRouter(
    "/setting/customer/add-new-customer/add-new-document",
    <AddNewDocument />,
    "button405"
);
pushPathToRouter(
    "/setting/customer/add-new-customer/add-new-fleet",
    <AddNewFleet />,
    "button402"
);
pushPathToRouter(
    "/setting/customer/:customer_id/edit/add-new-person",
    <AddNewPerson />,
    "action404"
);
pushPathToRouter(
    "/setting/customer/:customer_id/edit/add-new-vehicle",
    <AddNewVehicle />,
    "action414"
);
pushPathToRouter(
    "/setting/customer/:customer_id/edit/add-new-contact",
    <AddNewContact />,
    "action407"
);
pushPathToRouter(
    "/setting/customer/:customer_id/edit/add-new-fleet",
    <AddNewFleet />,
    "action401"
);
pushPathToRouter(
    "/setting/customer/:customer_id/edit/add-new-address",
    <AddNewAddress />,
    "action411"
);
pushPathToRouter(
    "/setting/customer/:customer_id/edit/add-new-document",
    <AddNewDocument />,
    "action409"
);

pushPathToRouter(
    "/setting/person/add-new-person",
    <Main_AddNewNViewNEdit />,
    "page407"
);
pushPathToRouter(
    "/setting/person/:person_id",
    <Main_AddNewNViewNEdit />,
    "page408"
);
pushPathToRouter(
    "/setting/person/:person_id/edit",
    <Main_AddNewNViewNEdit />,
    "page409"
);
pushPathToRouter(
    "/setting/person/add-new-person/add-new-customer",
    <AddNewCustomer />,
    "action417"
);
pushPathToRouter(
    "/setting/person/add-new-person/add-new-contact",
    <AddNewContact />,
    "action420"
);
pushPathToRouter(
    "/setting/person/add-new-person/add-new-address",
    <AddNewAddress />,
    "action425"
);
pushPathToRouter(
    "/setting/person/add-new-person/add-new-document",
    <AddNewDocument />,
    "action423"
);
pushPathToRouter(
    "/setting/person/add-new-person/add-new-card",
    <AddNewCard />,
    "action499"
);
pushPathToRouter(
    "/setting/person/add-new-person/add-new-fleet",
    <AddNewFleet />,
    "action499"
);
pushPathToRouter(
    "/setting/person/add-new-person/add-new-vehicle",
    <AddNewVehicle />,
    "action499"
);
pushPathToRouter(
    "/setting/person/:person_id/edit/add-new-customer",
    <AddNewCustomer />,
    "action417"
);
pushPathToRouter(
    "/setting/person/:person_id/edit/add-new-contact",
    <AddNewContact />,
    "action420"
);
pushPathToRouter(
    "/setting/person/:person_id/edit/add-new-address",
    <AddNewAddress />,
    "action425"
);
pushPathToRouter(
    "/setting/person/:person_id/edit/add-new-document",
    <AddNewDocument />,
    "action423"
);
pushPathToRouter(
    "/setting/person/:person_id/edit/add-new-card",
    <AddNewCard />,
    "action499"
);
pushPathToRouter(
    "/setting/person/:person_id/edit/add-new-fleet",
    <AddNewFleet />,
    "action423"
);
pushPathToRouter(
    "/setting/person/:person_id/edit/add-new-vehicle",
    <AddNewVehicle />,
    "action499"
);
pushPathToRouter(
    "/setting/contact/add-new-contact",
    <Main_AddNewNViewNEdit />,
    "page412"
);
pushPathToRouter(
    "/setting/contact/:contact_id",
    <Main_AddNewNViewNEdit />,
    "page413"
);
pushPathToRouter(
    "/setting/contact/:contact_id/edit",
    <Main_AddNewNViewNEdit />,
    "page414"
);
pushPathToRouter(
    "/setting/document/add-new-document",
    <Main_AddNewNViewNEdit />,
    "page417"
);
pushPathToRouter(
    "/setting/document/:document_id",
    <Main_AddNewNViewNEdit />,
    "page418"
);
pushPathToRouter(
    "/setting/document/:document_id/edit",
    <Main_AddNewNViewNEdit />,
    "page419"
);
pushPathToRouter(
    "/setting/card/add-new-card",
    <Main_AddNewNViewNEdit />,
    "page422"
);
pushPathToRouter(
    "/setting/card/:card_id",
    <Main_AddNewNViewNEdit />,
    "page423"
);
pushPathToRouter(
    "/setting/card/:card_id/edit",
    <Main_AddNewNViewNEdit />,
    "page424"
);
pushPathToRouter(
    "/setting/address/add-new-address",
    <Main_AddNewNViewNEdit />,
    "page427"
);
pushPathToRouter(
    "/setting/address/:address_id",
    <Main_AddNewNViewNEdit />,
    "page428"
);
pushPathToRouter(
    "/setting/address/:address_id/edit",
    <Main_AddNewNViewNEdit />,
    "page429"
);
pushPathToRouter(
    "/setting/address/add-new-address/add-new-document",
    <AddNewDocument />,
    "action469"
);
pushPathToRouter(
    "/setting/address/:address_id/edit/add-new-document",
    <AddNewDocument />,
    "action469"
);
pushPathToRouter(
    "/setting/fleet/add-new-fleet",
    <Main_AddNewNViewNEdit />,
    "page432"
);
pushPathToRouter(
    "/setting/fleet/:fleet_id",
    <Main_AddNewNViewNEdit />,
    "page433"
);
pushPathToRouter(
    "/setting/fleet/:fleet_id/edit",
    <Main_AddNewNViewNEdit />,
    "page434"
);
pushPathToRouter(
    "/setting/fleet/add-new-fleet/add-new-customer",
    <AddNewCustomer />,
    "action428"
);
pushPathToRouter(
    "/setting/fleet/add-new-fleet/add-new-person",
    <AddNewPerson />,
    "action431"
);
pushPathToRouter(
    "/setting/fleet/add-new-fleet/add-new-vehicle",
    <AddNewVehicle />,
    "action434"
);
pushPathToRouter(
    "/setting/fleet/:fleet_id/edit/add-new-customer",
    <AddNewCustomer />,
    "action428"
);
pushPathToRouter(
    "/setting/fleet/:fleet_id/edit/add-new-person",
    <AddNewPerson />,
    "action431"
);
pushPathToRouter(
    "/setting/fleet/:fleet_id/edit/add-new-vehicle",
    <AddNewVehicle />,
    "action434"
);
pushPathToRouter(
    "/setting/vehicle/add-new-vehicle",
    <Main_AddNewNViewNEdit />,
    "page437"
);
pushPathToRouter(
    "/setting/vehicle/:vehicle_id",
    <Main_AddNewNViewNEdit />,
    "page438"
);
pushPathToRouter(
    "/setting/vehicle/:vehicle_id/edit",
    <Main_AddNewNViewNEdit />,
    "page439"
);
pushPathToRouter(
    "/setting/vehicle/add-new-vehicle/add-new-customer",
    <AddNewCustomer />,
    "action437"
);
pushPathToRouter(
    "/setting/vehicle/add-new-vehicle/add-new-person",
    <AddNewPerson />,
    "action443"
);
pushPathToRouter(
    "/setting/vehicle/add-new-vehicle/add-new-document",
    <AddNewDocument />,
    "action446"
);
pushPathToRouter(
    "/setting/vehicle/add-new-vehicle/add-new-fleet",
    <AddNewFleet />,
    "action440"
);
pushPathToRouter(
    "/setting/vehicle/:vehicle_id/edit/add-new-customer",
    <AddNewCustomer />,
    "action437"
);
pushPathToRouter(
    "/setting/vehicle/:vehicle_id/edit/add-new-person",
    <AddNewPerson />,
    "action443"
);
pushPathToRouter(
    "/setting/vehicle/:vehicle_id/edit/add-new-document",
    <AddNewDocument />,
    "action446"
);
pushPathToRouter(
    "/setting/vehicle/:vehicle_id/edit/add-new-fleet",
    <AddNewFleet />,
    "action440"
);
pushPathToRouter(
    "/setting/device/add-new-device",
    <Main_AddNewNViewNEdit />,
    "page442"
);
pushPathToRouter(
    "/setting/device/:device_id",
    <Main_AddNewNViewNEdit />,
    "page443"
);
pushPathToRouter(
    "/setting/device/:device_id/edit",
    <Main_AddNewNViewNEdit />,
    "page444"
);
pushPathToRouter(
    "/setting/device-serial/add-new-device-serial",
    <Main_AddNewNViewNEdit />,
    "page447"
);
pushPathToRouter(
    "/setting/device-serial/:device_serial_id",
    <Main_AddNewNViewNEdit />,
    "page448"
);
pushPathToRouter(
    "/setting/device-serial/:device_serial_id/edit",
    <Main_AddNewNViewNEdit />,
    "page449"
);
pushPathToRouter(
    "/setting/device-serial/add-new-device-serial/add-new-device",
    <AddNewDevice />,
    "action451"
);
pushPathToRouter(
    "/setting/device-serial/:device_serial_id/edit/add-new-device",
    <AddNewDevice />,
    "action451"
);
pushPathToRouter(
    "/setting/master-code/:id/",
    <Main_AddNewNViewNEdit />,
    "page453"
);
pushPathToRouter(
    "/setting/master-code/:id/edit",
    <Main_AddNewNViewNEdit />,
    "page454"
);
pushPathToRouter(
    "/setting/master-code/add-new-master-code",
    <Main_AddNewNViewNEdit />,
    "page452"
);
pushPathToRouter(
    "/setting/vehicle-model/:id/",
    <Main_AddNewNViewNEdit />,
    "page458"
);
pushPathToRouter(
    "/setting/vehicle-model/:id/edit",
    <Main_AddNewNViewNEdit />,
    "page459"
);
pushPathToRouter(
    "/setting/vehicle-model/add-new-vehicle-model",
    <Main_AddNewNViewNEdit />,
    "page457"
);

pushPathToRouter(
    "/setting/user-account/add-new-user-account",
    <Main_AddNewNViewNEdit />,
    "page462"
);
pushPathToRouter(
    "/setting/user-account/:id",
    <Main_AddNewNViewNEdit />,
    "page463"
);
pushPathToRouter(
    "/setting/user-account/:id/edit",
    <Main_AddNewNViewNEdit />,
    "page464"
);
pushPathToRouter(
    "/setting/user-account/:id/edit/add-new-person",
    <AddNewPerson />,
    "action453"
);
pushPathToRouter(
    "/setting/user-account/:id/edit/add-new-customer",
    <AddNewCustomer />,
    "action460"
);
pushPathToRouter(
    "/setting/user-account/add-new-user-account/add-new-person",
    <AddNewPerson />,
    "action453"
);
pushPathToRouter(
    "/setting/user-account/add-new-user-account/add-new-customer",
    <AddNewCustomer />,
    "action460"
);
pushPathToRouter(
    "/setting/profile/add-new-profile",
    <Main_AddNewNViewNEdit />,
    "page467"
);
pushPathToRouter("/setting/profile/:id", <Main_AddNewNViewNEdit />, "page468");
pushPathToRouter(
    "/setting/profile/:id/edit",
    <Main_AddNewNViewNEdit />,
    "page469"
);
pushPathToRouter(
    "/setting/notification/add-new-notification",
    <Main_AddNewNViewNEdit />,
    "page472"
);
pushPathToRouter(
    "/setting/notification/:id",
    <Main_AddNewNViewNEdit />,
    "page473"
);
pushPathToRouter(
    "/setting/notification/:id/edit",
    <Main_AddNewNViewNEdit />,
    "page474"
);
pushPathToRouter(
    "/setting/customer/add-new-customer/add-new-renter",
    <Renter />,
    "action463"
);
pushPathToRouter(
    "/setting/customer/:id/edit/add-new-renter",
    <Renter />,
    "action463"
);
pushPathToRouter(
    "/setting/vehicle/add-new-vehicle/add-new-renter",
    <Renter />,
    "action466"
);
pushPathToRouter(
    "/setting/vehicle/:id/edit/add-new-renter",
    <Renter />,
    "action466"
);
