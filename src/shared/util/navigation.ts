export interface NavigationConfig {
    id: string;
    title: string;
    type: "group" | "menu" | "page" | "button" | "action";
    url?: string;
    children: NavigationConfig[];
}

//! 1. ห้ามใส้ id ซำ้กันเด็ดขาด
//! 2. ใส่ให้เป็นตาม pattern
//! 3. ห้ามกลับมาแก้ไขไอดีเด็ดขาด

export const navigationConfig: NavigationConfig[] = [
    {
        id: "group001",
        title: "dashboard",
        type: "group",
        children: [
            {
                id: "menu001",
                title: "Overview",
                type: "menu",
                url: "/dashboard/b9cd1be6-239a-4c07-85e2-7a2a276d0cce/page/p_ha952eurcd",
                children: []
            },
            {
                id: "menu002",
                title: "Risk",
                type: "menu",
                url: "/dashboard/43d979c5-d708-4502-bcc2-3bfb290ac245/page/p_sftcutyxcd",
                children: []
            },
            // {
            //   id: "menu006",
            //   title: "Violation",
            //   type: "menu",
            //   url: "/dashboard/43cf9960-f97e-427b-b907-fe323308b637/page/p_uwwbxeaycd",
            //   children: [],
            // },
            {
                id: "menu003",
                title: "RoadTripPlan",
                type: "menu",
                url: "/dashboard/page/roadTripPlan",
                children: []
            },
            {
                id: "menu004",
                title: "TravelPeriod",
                type: "menu",
                url: "/dashboard/page/travelPeriod",
                children: []
            },
            {
                id: "menu005",
                title: "TransportActivity",
                type: "menu",
                url: "/dashboard/page/transportActivity",
                children: []
            }
        ]
    },
    {
        id: "group101",
        title: "tracking",
        type: "group",
        url: "/tracking",
        children: [
            {
                id: "menu101",
                title: "ข้อมูลยานยนต์",
                type: "menu",
                children: []
            },
            {
                id: "menu102",
                title: "ข้อมูลยานยนต์และแผนที่",
                type: "menu",
                children: []
            },
            {
                id: "menu103",
                title: "แผนที่",
                type: "menu",
                children: []
            },
            {
                id: "menu104",
                title: "ตารางและแผนที่",
                type: "menu",
                children: []
            }
        ]
    },
    {
        id: "group201",
        title: "monitor",
        type: "group",
        url: "/monitor",
        children: [
            {
                id: "menu201",
                title: "การติดตาม",
                type: "menu",
                children: []
            },
            {
                id: "menu202",
                title: "ดูย้อนหลัง",
                type: "menu",
                children: []
            }
        ]
    },
    {
        id: "group301",
        title: "report",
        type: "group",
        children: [
            {
                id: "menu301",
                title: "รายงานกิจกรรมการขับขี่",
                type: "menu",
                url: "/report/daily",
                children: [
                    {
                        id: "page301",
                        title: "กิจกรรมการขับขี่",
                        type: "page",
                        children: [
                            {
                                id: "button301",
                                title: "ส่งออกข้อมูล",
                                type: "button",
                                children: []
                            }
                        ]
                    }
                ]
            },
            {
                id: "menu302",
                title: "รายงานการขาดหายของสัญญาณ",
                type: "menu",
                url: "/report/lose",
                children: [
                    {
                        id: "page302",
                        title: "การขาดหายของสัญญาณ",
                        type: "page",
                        children: [
                            {
                                id: "button302",
                                title: "ส่งออกข้อมูล",
                                type: "button",
                                children: []
                            }
                        ]
                    }
                ]
            },
            {
                id: "menu303",
                title: "รายงานย้อนหลัง",
                type: "menu",
                url: "/report/history",
                children: [
                    {
                        id: "page303",
                        title: "รายการย้อนหลัง",
                        type: "page",
                        children: [
                            {
                                id: "button303",
                                title: "ส่งออกข้อมูล",
                                type: "button",
                                children: []
                            }
                        ]
                    }
                ]
            },
            {
                id: "menu304",
                title: "รายงานพฤติกรรมฝ่าฝืน",
                type: "menu",
                url: "/report/disobedient",
                children: [
                    {
                        id: "page304",
                        title: "พฤติกรรมฝ่าฝืน",
                        type: "page",
                        children: [
                            {
                                id: "button304",
                                title: "ส่งออกข้อมูล",
                                type: "button",
                                children: []
                            }
                        ]
                    }
                ]
            },
            {
                id: "menu305",
                title: "รายงานการรูดใบขับขี่",
                type: "menu",
                url: "/report/swiping-driver-license",
                children: [
                    {
                        id: "page305",
                        title: "การรูดใบขับขี่",
                        type: "page",
                        children: [
                            {
                                id: "button305",
                                title: "ส่งออกข้อมูล",
                                type: "button",
                                children: []
                            }
                        ]
                    }
                ]
            },
            {
                id: "menu306",
                title: "รายงานอุณหภูมิ",
                type: "menu",
                url: "/report/engine-temperature",
                children: [
                    {
                        id: "page306",
                        title: "อุณหภูมิ",
                        type: "page",
                        children: [
                            {
                                id: "button306",
                                title: "ส่งออกข้อมูล",
                                type: "button",
                                children: []
                            }
                        ]
                    }
                ]
            },
            {
                id: "menu307",
                title: "รายงานน้ำมัน",
                type: "menu",
                url: "/report/oil",
                children: []
            },
            {
                id: "menu308",
                title: "จอดดับเครื่องยนต์",
                type: "menu",
                url: "/report/engine-off",
                children: []
            },
            {
                id: "menu309",
                title: "จอดติดเครื่องยนต์",
                type: "menu",
                url: "/report/engine-on",
                children: []
            },
            {
                id: "menu310",
                title: "ความเร็วเกินกำหนด",
                type: "menu",
                url: "/report/over-speedtime",
                children: []
            },
            {
                id: "menu311",
                title: "ประจำวัน",
                type: "menu",
                url: "/report/daytoday",
                children: []
            }
        ]
    },
    {
        id: "group401",
        title: "การตั้งค่า",
        type: "group",
        url: "/setting",
        children: [
            {
                id: "menu401",
                title: "เมนูลูกค้า",
                type: "menu",
                url: "/setting/customer",
                children: [
                    {
                        id: "page401",
                        title: "การจัดการ",
                        type: "page",
                        children: [
                            {
                                id: "button401",
                                title: "แก้ไขเซคชั่นกลุ่มลูกค้า",
                                type: "button",
                                children: []
                            },
                            {
                                id: "button402",
                                title: "เซคชั่นกลุ่มยานยนต์",
                                type: "button",
                                children: [
                                    {
                                        id: "action401",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action402",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action403",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button403",
                                title: "เซคชั่นบุคคล",
                                type: "button",
                                children: [
                                    {
                                        id: "action404",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action405",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action406",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button404",
                                title: "เซคชั่นการติดต่อ",
                                type: "button",
                                children: [
                                    {
                                        id: "action407",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action408",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button405",
                                title: "เซคชั่นเอกสาร",
                                type: "button",
                                children: [
                                    {
                                        id: "action409",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action410",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button406",
                                title: "เซคชั่นที่อยู่",
                                type: "button",
                                children: [
                                    {
                                        id: "action411",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action412",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action413",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button407",
                                title: "เซคชั่นยานพาหนะ",
                                type: "button",
                                children: [
                                    {
                                        id: "action414",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action415",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action416",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button444",
                                title: "เซคชั่นผู้เช่า",
                                type: "button",
                                children: [
                                    {
                                        id: "action463",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action464",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action465",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: "page402",
                        title: "เพิ่ม",
                        type: "page",
                        url: "/setting/customer/add-new-customer",
                        children: []
                    },
                    {
                        id: "page403",
                        title: "ดู",
                        type: "page",
                        url: "/setting/customer/:customer-id",
                        children: []
                    },
                    {
                        id: "page404",
                        title: "แก้ไข",
                        type: "page",
                        url: "/setting/customer/:customer-id/edit",
                        children: []
                    },
                    {
                        id: "page405",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu402",
                title: "เมนูบุคคล",
                type: "menu",
                url: "/setting/person",
                children: [
                    {
                        id: "page406",
                        title: "การจัดการ",
                        type: "page",
                        children: [
                            {
                                id: "button408",
                                title: "แก้ไขเซคชั่นบุคคล",
                                type: "button",
                                children: []
                            },
                            {
                                id: "button409",
                                title: "เซคชั่นลุกค้า",
                                type: "button",
                                children: [
                                    {
                                        id: "action417",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action418",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action419",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button410",
                                title: "เซคชั่นการติดต่อ",
                                type: "button",
                                children: [
                                    {
                                        id: "action420",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action421",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button411",
                                title: "เซคชั่นบัตร",
                                type: "button",
                                children: [
                                    {
                                        id: "action499",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action422",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button412",
                                title: "เซคชั่นเอกสาร",
                                type: "button",
                                children: [
                                    {
                                        id: "action423",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action424",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button413",
                                title: "เซคชั่นที่อยู่",
                                type: "button",
                                children: [
                                    {
                                        id: "action425",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action426",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action427",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button447",
                                title: "เซคชั่นกลุ่มยานยนต์",
                                type: "button",
                                children: [
                                    {
                                        id: "action472",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action473",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action474",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button448",
                                title: "เซคชั่นยานพาหนะ",
                                type: "button",
                                children: [
                                    {
                                        id: "action475",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action476",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action477",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: "page407",
                        title: "เพิ่ม",
                        type: "page",
                        url: "/setting/person/add-new-person",
                        children: []
                    },
                    {
                        id: "page408",
                        title: "ดู",
                        type: "page",
                        url: "/setting/person/:person-id",
                        children: []
                    },
                    {
                        id: "page409",
                        title: "แก้ไข",
                        type: "page",
                        url: "/setting/person/:person-id/edit",
                        children: []
                    },
                    {
                        id: "page410",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu403",
                title: "เมนูการติดต่อ",
                type: "menu",
                url: "/setting/contact",
                children: [
                    {
                        id: "page411",
                        title: "การจัดการ",
                        type: "page",
                        children: [
                            {
                                id: "button414",
                                title: "แก้ไขเซคชั่นการติดต่อ",
                                type: "button",
                                children: []
                            }
                        ]
                    },
                    {
                        id: "page412",
                        title: "เพิ่ม",
                        type: "page",
                        url: "/setting/contact/add-new-contact",
                        children: []
                    },
                    {
                        id: "page413",
                        title: "ดู",
                        type: "page",
                        url: "/setting/contact/:contact-id",
                        children: []
                    },
                    {
                        id: "page414",
                        title: "แก้ไข",
                        type: "page",
                        url: "/setting/contact/:contact-id/edit",
                        children: []
                    },
                    {
                        id: "page415",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu404",
                title: "เมนูเอกสาร",
                type: "menu",
                url: "/setting/document",
                children: [
                    {
                        id: "page416",
                        title: "การจัดการ",
                        type: "page",
                        children: [
                            {
                                id: "button415",
                                title: "แก้ไขเซคชั่นเอกสาร",
                                type: "button",
                                children: []
                            }
                        ]
                    },
                    {
                        id: "page417",
                        title: "เพิ่ม",
                        type: "page",
                        url: "/setting/document/add-new-document",
                        children: []
                    },
                    {
                        id: "page418",
                        title: "ดู",
                        type: "page",
                        url: "/setting/document/:document-id",
                        children: []
                    },
                    {
                        id: "page419",
                        title: "แก้ไข",
                        type: "page",
                        url: "/setting/document/:document-id/edit",
                        children: []
                    },
                    {
                        id: "page420",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu405",
                title: "เมนูบัตร",
                type: "menu",
                url: "/setting/card",
                children: [
                    {
                        id: "page421",
                        title: "การจัดการ",
                        type: "page",
                        children: [
                            {
                                id: "button416",
                                title: "แก้ไขเซคชั่นบัตร",
                                type: "button",
                                children: []
                            }
                        ]
                    },
                    {
                        id: "page422",
                        title: "เพิ่ม",
                        type: "page",
                        url: "/setting/card/add-new-card",
                        children: []
                    },
                    {
                        id: "page423",
                        title: "ดู",
                        type: "page",
                        url: "/setting/card/:card-id",
                        children: []
                    },
                    {
                        id: "page424",
                        title: "แก้ไข",
                        type: "page",
                        url: "/setting/card/:card-id/edit",
                        children: []
                    },
                    {
                        id: "page425",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu406",
                title: "เมนูที่อยู่",
                type: "menu",
                url: "/setting/address",
                children: [
                    {
                        id: "page426",
                        title: "การจัดการ",
                        type: "page",
                        children: [
                            {
                                id: "button417",
                                title: "แก้ไขเซคชั่นที่อยู่",
                                type: "button",
                                children: []
                            },
                            {
                                id: "button446",
                                title: "เซคชั่นเอกสาร",
                                type: "button",
                                children: [
                                    {
                                        id: "action469",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action471",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: "page427",
                        title: "เพิ่ม",
                        type: "page",
                        url: "/setting/address/add-new-address",
                        children: []
                    },
                    {
                        id: "page428",
                        title: "ดู",
                        type: "page",
                        url: "/setting/address/:address-id",
                        children: []
                    },
                    {
                        id: "page429",
                        title: "แก้ไข",
                        type: "page",
                        url: "/setting/address/:address-id/edit",
                        children: []
                    },
                    {
                        id: "page430",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu407",
                title: "เมนูกลุ่มยานยนต์",
                type: "menu",
                url: "/setting/fleet",
                children: [
                    {
                        id: "page431",
                        title: "การจัดการ",
                        type: "page",
                        children: [
                            {
                                id: "button419",
                                title: "แก้ไขเซคชั่นกลุ่มยานยนต์",
                                type: "button",
                                children: []
                            },
                            {
                                id: "button420",
                                title: "เซคชั่นลูกค้า",
                                type: "button",
                                children: [
                                    {
                                        id: "action428",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action429",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action430",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button421",
                                title: "เซคชั่นผู้ขับขี่",
                                type: "button",
                                children: [
                                    {
                                        id: "action431",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action432",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action433",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button422",
                                title: "เซคชั่นยานพาหนะ",
                                type: "button",
                                children: [
                                    {
                                        id: "action434",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action435",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action436",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: "page432",
                        title: "เพิ่ม",
                        type: "page",
                        url: "/setting/fleet/add-new-fleet",
                        children: []
                    },
                    {
                        id: "page433",
                        title: "ดู",
                        type: "page",
                        url: "/setting/fleet/:fleet-id",
                        children: []
                    },
                    {
                        id: "page434",
                        title: "แก้ไข",
                        type: "page",
                        url: "/setting/fleet/:fleet-id/edit",
                        children: []
                    },
                    {
                        id: "page435",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu408",
                title: "เมนูยานพาหนะ",
                type: "menu",
                url: "/setting/vehicle",
                children: [
                    {
                        id: "page436",
                        title: "การจัดการ",
                        type: "page",
                        children: [
                            {
                                id: "button423",
                                title: "แก้ไขเซคชั่นยานพาหนะ",
                                type: "button",
                                children: []
                            },
                            {
                                id: "button424",
                                title: "เซคชั่นลูกค้า",
                                type: "button",
                                children: [
                                    {
                                        id: "action437",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action438",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action439",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button425",
                                title: "เซคชั่นกลุ่มยานยนต์",
                                type: "button",
                                children: [
                                    {
                                        id: "action440",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action441",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action442",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button426",
                                title: "เซคชั่นผู้ขับขี่",
                                type: "button",
                                children: [
                                    {
                                        id: "action443",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action444",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action445",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button427",
                                title: "เซคชั่นเอกสาร",
                                type: "button",
                                children: [
                                    {
                                        id: "action446",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action448",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button428",
                                title: "เซคชั่นอุปกรณ์",
                                type: "button",
                                children: [
                                    {
                                        id: "action449",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action450",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button429",
                                title: "เซคชั่นประวัติการติดตั้ง",
                                type: "button",
                                children: []
                            },
                            {
                                id: "button449",
                                title: "หมายเหตุยานพาหนะ",
                                type: "button",
                                children: [
                                    {
                                        id: "action478",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action479",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button445",
                                title: "เซคชั่นผู้เช่า",
                                type: "button",
                                children: [
                                    {
                                        id: "action466",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action467",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action468",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: "page437",
                        title: "เพิ่ม",
                        type: "page",
                        url: "/setting/vehicle/add-new-vehicle",
                        children: []
                    },
                    {
                        id: "page438",
                        title: "ดู",
                        type: "page",
                        url: "/setting/vehicle/:vehicle-id",
                        children: []
                    },
                    {
                        id: "page439",
                        title: "แก้ไข",
                        type: "page",
                        url: "/setting/vehicle/:vehicle-id/edit",
                        children: []
                    },
                    {
                        id: "page440",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu409",
                title: "เมนูอุปกรณ์",
                type: "menu",
                url: "/setting/device",
                children: [
                    {
                        id: "page441",
                        title: "การจัดการ",
                        type: "page",
                        children: [
                            {
                                id: "button430",
                                title: "แก้ไขเซคชั่นอุปกรณ์",
                                type: "button",
                                children: []
                            }
                        ]
                    },
                    {
                        id: "page442",
                        title: "เพิ่ม",
                        type: "page",
                        url: "/setting/device/add-new-device",
                        children: []
                    },
                    {
                        id: "page443",
                        title: "ดู",
                        type: "page",
                        url: "/setting/device/:device-id",
                        children: []
                    },
                    {
                        id: "page444",
                        title: "แก้ไข",
                        type: "page",
                        url: "/setting/device/:device-id/edit",
                        children: []
                    },
                    {
                        id: "page445",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu410",
                title: "เมนูคลัง",
                type: "menu",
                url: "/setting/device-serial",
                children: [
                    {
                        id: "page446",
                        title: "การจัดการ",
                        type: "page",
                        children: [
                            {
                                id: "button431",
                                title: "แก้ไขเซคชั่นคลัง",
                                type: "button",
                                children: []
                            },
                            {
                                id: "button432",
                                title: "เซคชั่นอุปกรณ์",
                                type: "button",
                                children: [
                                    {
                                        id: "action451",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action452",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button433",
                                title: "เซคชั่นคลังการติดตั้ง",
                                type: "button",
                                children: []
                            }
                        ]
                    },
                    {
                        id: "page447",
                        title: "เพิ่ม",
                        type: "page",
                        url: "/setting/device-serial/add-new-device-serial",
                        children: []
                    },
                    {
                        id: "page448",
                        title: "ดู",
                        type: "page",
                        url: "/setting/device-serial/:device-serial-id",
                        children: []
                    },
                    {
                        id: "page449",
                        title: "แก้ไข",
                        type: "page",
                        url: "/setting/device-serial/:device-serial-id/edit",
                        children: []
                    },
                    {
                        id: "page450",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu411",
                title: "เมนูMasterCode",
                type: "menu",
                url: "/setting/master-code",
                children: [
                    {
                        id: "page451",
                        title: "การจัดการ",
                        type: "page",
                        children: [
                            {
                                id: "button434",
                                title: "แก้ไขเซคMasterCode",
                                type: "button",
                                children: []
                            }
                        ]
                    },
                    {
                        id: "page452",
                        title: "เพิ่ม",
                        type: "page",
                        url: "/setting/master-code/add-new-master-code",
                        children: []
                    },
                    {
                        id: "page453",
                        title: "ดู",
                        type: "page",
                        url: "/setting/master-code/:master-code-id",
                        children: []
                    },
                    {
                        id: "page454",
                        title: "แก้ไข",
                        type: "page",
                        url: "/setting/master-code/:master-code-id/edit",
                        children: []
                    },
                    {
                        id: "page455",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu412",
                title: "เมนูรุ่นยานพาหนะ",
                type: "menu",
                url: "/setting/vehicle-model",
                children: [
                    {
                        id: "page456",
                        title: "การจัดการ",
                        type: "page",
                        children: [
                            {
                                id: "button435",
                                title: "แก้ไขเซคชั่นรุ่นยานพาหนะ",
                                type: "button",
                                children: []
                            }
                        ]
                    },
                    {
                        id: "page457",
                        title: "เพิ่ม",
                        type: "page",
                        url: "/setting/vehicle-model/add-new-vehicle-model",
                        children: []
                    },
                    {
                        id: "page458",
                        title: "ดู",
                        type: "page",
                        url: "/setting/vehicle-model/:vehicle-model-id",
                        children: []
                    },
                    {
                        id: "page459",
                        title: "แก้ไข",
                        type: "page",
                        url: "/setting/vehicle-model/:vehicle-model-id/edit",
                        children: []
                    },
                    {
                        id: "page460",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu413",
                title: "เมนูบัญชีผู้ใช้งานระบบ",
                type: "menu",
                url: "/setting/user-account",
                children: [
                    {
                        id: "page461",
                        title: "การจัดการ",
                        type: "page",
                        children: [
                            {
                                id: "button436",
                                title: "แก้ไขเซคชั่นบัญชีผู้ใช้งานระบบ",
                                type: "button",
                                children: []
                            },
                            {
                                id: "button437",
                                title: "เซคชั่นผู้ใช้งานระบบ",
                                type: "button",
                                children: [
                                    {
                                        id: "action453",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action454",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action455",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button443",
                                title: "เซคชั่นลูกค้า",
                                type: "button",
                                children: [
                                    {
                                        id: "action460",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action461",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action462",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: "page462",
                        title: "เพิ่ม",
                        type: "page",
                        url: "/setting/user-account/add-new-user-account",
                        children: []
                    },
                    {
                        id: "page463",
                        title: "ดู",
                        type: "page",
                        url: "/setting/user-account/:user-account-id",
                        children: []
                    },
                    {
                        id: "page464",
                        title: "แก้ไข",
                        type: "page",
                        url: "/setting/user-account/:user-account-id/edit",
                        children: []
                    },
                    {
                        id: "page465",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu414",
                title: "เมนูโปรไฟล์",
                type: "menu",
                url: "/setting/profile",
                children: [
                    {
                        id: "page466",
                        title: "การจัดการ",
                        type: "page",
                        children: [
                            {
                                id: "button438",
                                title: "แก้ไขเซคชั่นโปรไฟล์",
                                type: "button",
                                children: []
                            },
                            {
                                id: "button439",
                                title: "เซคชั่นสิทธิ์การใช้งาน",
                                type: "button",
                                children: []
                            },
                            {
                                id: "button440",
                                title: "เซคชั่นกลุ่มยานยนต์",
                                type: "button",
                                children: [
                                    {
                                        id: "action456",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action457",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: "page467",
                        title: "เพิ่ม",
                        type: "page",
                        url: "/setting/profile/add-new-profile",
                        children: []
                    },
                    {
                        id: "page468",
                        title: "ดู",
                        type: "page",
                        url: "/setting/profile/:profile",
                        children: []
                    },
                    {
                        id: "page469",
                        title: "แก้ไข",
                        type: "page",
                        url: "/setting/profile/:profile/edit",
                        children: []
                    },
                    {
                        id: "page470",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu415",
                title: "เมนูกำหนดประเภทเหตุการณ์",
                type: "menu",
                url: "/setting/notification",
                children: [
                    {
                        id: "page471",
                        title: "การจัดการ",
                        type: "page",
                        children: [
                            {
                                id: "button441",
                                title: "แก้ไขเมนูกำหนดประเภทเหตุการณ์",
                                type: "button",
                                children: []
                            },
                            {
                                id: "button442",
                                title: "เซคชั่นกลุ่มยานยนต์",
                                type: "button",
                                children: [
                                    {
                                        id: "action458",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action459",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: "page472",
                        title: "เพิ่ม",
                        type: "page",
                        url: "/setting/notification/add-new-notification",
                        children: []
                    },
                    {
                        id: "page473",
                        title: "ดู",
                        type: "page",
                        url: "/setting/notification/:notification-id",
                        children: []
                    },
                    {
                        id: "page474",
                        title: "แก้ไข",
                        type: "page",
                        url: "/setting/notification/:notification-id/edit",
                        children: []
                    },
                    {
                        id: "page475",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu416",
                title: "เมนูจัดการกลุ่มยานยนต์",
                type: "menu",
                url: "/setting/fleet-manangement",
                children: [
                    {
                        id: "page476",
                        title: "ย้าย",
                        type: "page",
                        children: []
                    },
                    {
                        id: "page477",
                        title: "คัดลอก",
                        type: "page",
                        children: []
                    },
                    {
                        id: "page478",
                        title: "เปลี่ยนผู้ขับขี่",
                        type: "page",
                        children: []
                    },
                    {
                        id: "page479",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu417",
                title: "เมนูจัดการผู้ขับขี่",
                type: "menu",
                url: "/setting/driver-manangement",
                children: [
                    {
                        id: "page480",
                        title: "ย้าย",
                        type: "page",
                        children: []
                    },
                    {
                        id: "page481",
                        title: "คัดลอก",
                        type: "page",
                        children: []
                    },
                    {
                        id: "page482",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            }
        ]
    },
    {
        id: "group501",
        title: "ETA",
        type: "group",
        url: "/eta",
        children: [
            {
                id: "menu501",
                title: "รายการเดินรถ",
                type: "menu",
                url: "/eta/list",
                children: []
            },
            {
                id: "menu502",
                title: "ตั้งค่าเส้นทางการเดินรถ",
                type: "menu",
                url: "/eat/setplan",
                children: [
                    {
                        id: "page501",
                        title: "เพิ่มแผนการเดินรถ",
                        type: "page",
                        url: "",
                        children: [
                            {
                                id: "button501",
                                title: "แผนการเดินรถแบบแอดวานซ์",
                                type: "button",
                                url: "",
                                children: []
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: "group601",
        title: "utility",
        type: "group",
        url: "/utility",
        children: [
            {
                id: "menu601",
                title: "เปลี่ยนรหัสผ่าน",
                type: "menu",
                url: "/utility/reset-password",
                children: []
            },
        ],
    }
];

// ------------------------------------------------------------------------------------------------------------

export const adminCustomerPreset: NavigationConfig[] = [
    {
        id: "group001",
        title: "dashboard",
        type: "group",
        children: [
            {
                id: "menu001",
                title: "Overview",
                type: "menu",
                url: "/dashboard/b9cd1be6-239a-4c07-85e2-7a2a276d0cce/page/p_ha952eurcd",
                children: []
            },
            {
                id: "menu002",
                title: "Risk",
                type: "menu",
                url: "/dashboard/43d979c5-d708-4502-bcc2-3bfb290ac245/page/p_sftcutyxcd",
                children: []
            },
            {
                id: "menu003",
                title: "RoadTripPlan",
                type: "menu",
                url: "/dashboard/page/roadTripPlan",
                children: []
            },
            {
                id: "menu004",
                title: "TravelPeriod",
                type: "menu",
                url: "/dashboard/page/travelPeriod",
                children: []
            },
            {
                id: "menu005",
                title: "TransportActivity",
                type: "menu",
                url: "/dashboard/page/transportActivity",
                children: []
            }
        ]
    },
    {
        id: "group101",
        title: "tracking",
        type: "group",
        children: [
            {
                id: "menu101",
                title: "ข้อมูลยานยนต์",
                type: "menu",
                children: []
            },
            {
                id: "menu102",
                title: "ข้อมูลยานยนต์และแผนที่",
                type: "menu",
                children: []
            },
            {
                id: "menu103",
                title: "แผนที่",
                type: "menu",
                children: []
            },
            {
                id: "menu104",
                title: "ตารางและแผนที่",
                type: "menu",
                children: []
            }
        ]
    },
    {
        id: "group201",
        title: "monitor",
        type: "group",
        children: [
            {
                id: "menu201",
                title: "การติดตาม",
                type: "menu",
                children: []
            },
            {
                id: "menu202",
                title: "ดูย้อนหลัง",
                type: "menu",
                children: []
            }
        ]
    },
    {
        id: "group301",
        title: "report",
        type: "group",
        children: [
            {
                id: "menu301",
                title: "รายงานกิจกรรมการขับขี่",
                type: "menu",
                url: "/report/daily",
                children: [
                    {
                        id: "page301",
                        title: "กิจกรรมการขับขี่",
                        type: "page",
                        children: [
                            {
                                id: "button301",
                                title: "ส่งออกข้อมูล",
                                type: "button",
                                children: []
                            }
                        ]
                    }
                ]
            },
            {
                id: "menu302",
                title: "รายงานการขาดหายของสัญญาณ",
                type: "menu",
                url: "/report/lose",
                children: [
                    {
                        id: "page302",
                        title: "การขาดหายของสัญญาณ",
                        type: "page",
                        children: [
                            {
                                id: "button302",
                                title: "ส่งออกข้อมูล",
                                type: "button",
                                children: []
                            }
                        ]
                    }
                ]
            },
            {
                id: "menu303",
                title: "รายงานย้อนหลัง",
                type: "menu",
                url: "/report/history",
                children: [
                    {
                        id: "page303",
                        title: "รายการย้อนหลัง",
                        type: "page",
                        children: [
                            {
                                id: "button303",
                                title: "ส่งออกข้อมูล",
                                type: "button",
                                children: []
                            }
                        ]
                    }
                ]
            },
            {
                id: "menu304",
                title: "รายงานพฤติกรรมฝ่าฝืน",
                type: "menu",
                url: "/report/disobedient",
                children: [
                    {
                        id: "page304",
                        title: "พฤติกรรมฝ่าฝืน",
                        type: "page",
                        children: [
                            {
                                id: "button304",
                                title: "ส่งออกข้อมูล",
                                type: "button",
                                children: []
                            }
                        ]
                    }
                ]
            },
            {
                id: "menu305",
                title: "รายงานการรูดใบขับขี่",
                type: "menu",
                url: "/report/swiping-driver-license",
                children: [
                    {
                        id: "page305",
                        title: "การรูดใบขับขี่",
                        type: "page",
                        children: [
                            {
                                id: "button305",
                                title: "ส่งออกข้อมูล",
                                type: "button",
                                children: []
                            }
                        ]
                    }
                ]
            },
            {
                id: "menu306",
                title: "รายงานอุณหภูมิ",
                type: "menu",
                url: "/report/engine-temperature",
                children: [
                    {
                        id: "page306",
                        title: "อุณหภูมิ",
                        type: "page",
                        children: [
                            {
                                id: "button306",
                                title: "ส่งออกข้อมูล",
                                type: "button",
                                children: []
                            }
                        ]
                    }
                ]
            },
            {
                id: "menu307",
                title: "รายงานน้ำมัน",
                type: "menu",
                url: "/report/oil",
                children: []
            },
            {
                id: "menu308",
                title: "จอดดับเครื่องยนต์",
                type: "menu",
                url: "/report/engine-off",
                children: []
            },
            {
                id: "menu309",
                title: "จอดติดเครื่องยนต์",
                type: "menu",
                url: "/report/engine-on",
                children: []
            },
            {
                id: "menu310",
                title: "ความเร็วเกินกำหนด",
                type: "menu",
                url: "/report/over-speedtime",
                children: []
            },
            {
                id: "menu311",
                title: "ประจำวัน",
                type: "menu",
                url: "/report/daytoday",
                children: []
            }
        ]
    },
    {
        id: "group401",
        title: "การตั้งค่า",
        type: "group",
        url: "/setting",
        children: [
            {
                id: "menu402",
                title: "เมนูบุคคล",
                type: "menu",
                url: "/setting/person",
                children: [
                    {
                        id: "page406",
                        title: "การจัดการ",
                        type: "page",
                        children: [
                            {
                                id: "button408",
                                title: "แก้ไขเซคชั่นบุคคล",
                                type: "button",
                                children: []
                            },
                            {
                                id: "button410",
                                title: "เซคชั่นการติดต่อ",
                                type: "button",
                                children: [
                                    {
                                        id: "action420",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action421",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: "page407",
                        title: "เพิ่ม",
                        type: "page",
                        url: "/setting/person/add-new-person",
                        children: []
                    },
                    {
                        id: "page408",
                        title: "ดู",
                        type: "page",
                        url: "/setting/person/:person-id",
                        children: []
                    },
                    {
                        id: "page409",
                        title: "แก้ไข",
                        type: "page",
                        url: "/setting/person/:person-id/edit",
                        children: []
                    },
                    {
                        id: "page410",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu407",
                title: "เมนูกลุ่มยานยนต์",
                type: "menu",
                url: "/setting/fleet",
                children: [
                    {
                        id: "page431",
                        title: "การจัดการ",
                        type: "page",
                        children: [
                            {
                                id: "button419",
                                title: "แก้ไขเซคชั่นกลุ่มยานยนต์",
                                type: "button",
                                children: []
                            },
                            {
                                id: "button421",
                                title: "เซคชั่นผู้ขับขี่",
                                type: "button",
                                children: [
                                    {
                                        id: "action431",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action432",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action433",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button422",
                                title: "เซคชั่นยานพาหนะ",
                                type: "button",
                                children: [
                                    {
                                        id: "action435",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action436",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: "page432",
                        title: "เพิ่ม",
                        type: "page",
                        url: "/setting/fleet/add-new-fleet",
                        children: []
                    },
                    {
                        id: "page433",
                        title: "ดู",
                        type: "page",
                        url: "/setting/fleet/:fleet-id",
                        children: []
                    },
                    {
                        id: "page434",
                        title: "แก้ไข",
                        type: "page",
                        url: "/setting/fleet/:fleet-id/edit",
                        children: []
                    },
                    {
                        id: "page435",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu408",
                title: "เมนูยานพาหนะ",
                type: "menu",
                url: "/setting/vehicle",
                children: [
                    {
                        id: "page436",
                        title: "การจัดการ",
                        type: "page",
                        children: [
                            {
                                id: "button425",
                                title: "เซคชั่นกลุ่มยานยนต์",
                                type: "button",
                                children: [
                                    {
                                        id: "action440",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action441",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action442",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },
                            {
                                id: "button426",
                                title: "เซคชั่นผู้ขับขี่",
                                type: "button",
                                children: [
                                    {
                                        id: "action443",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action444",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action445",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            },

                            {
                                id: "button445",
                                title: "เซคชั่นผู้เช่า",
                                type: "button",
                                children: [
                                    {
                                        id: "action467",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action468",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: "page438",
                        title: "ดู",
                        type: "page",
                        url: "/setting/vehicle/:vehicle-id",
                        children: []
                    },
                    {
                        id: "page439",
                        title: "แก้ไข",
                        type: "page",
                        url: "/setting/vehicle/:vehicle-id/edit",
                        children: []
                    }
                ]
            },
            {
                id: "menu413",
                title: "เมนูบัญชีผู้ใช้งานระบบ",
                type: "menu",
                url: "/setting/user-account",
                children: [
                    {
                        id: "page461",
                        title: "การจัดการ",
                        type: "page",
                        children: [
                            {
                                id: "button436",
                                title: "แก้ไขเซคชั่นบัญชีผู้ใช้งานระบบ",
                                type: "button",
                                children: []
                            },
                            {
                                id: "button437",
                                title: "เซคชั่นผู้ใช้งานระบบ",
                                type: "button",
                                children: [
                                    {
                                        id: "action453",
                                        title: "เพิ่มใหม่",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action454",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action455",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: "page462",
                        title: "เพิ่ม",
                        type: "page",
                        url: "/setting/user-account/add-new-user-account",
                        children: []
                    },
                    {
                        id: "page463",
                        title: "ดู",
                        type: "page",
                        url: "/setting/user-account/:user-account-id",
                        children: []
                    },
                    {
                        id: "page464",
                        title: "แก้ไข",
                        type: "page",
                        url: "/setting/user-account/:user-account-id/edit",
                        children: []
                    },
                    {
                        id: "page465",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu414",
                title: "เมนูโปรไฟล์",
                type: "menu",
                url: "/setting/profile",
                children: [
                    {
                        id: "page466",
                        title: "การจัดการ",
                        type: "page",
                        children: [
                            {
                                id: "button438",
                                title: "แก้ไขเซคชั่นโปรไฟล์",
                                type: "button",
                                children: []
                            },
                            {
                                id: "button439",
                                title: "เซคชั่นสิทธิ์การใช้งาน",
                                type: "button",
                                children: []
                            },
                            {
                                id: "button440",
                                title: "เซคชั่นกลุ่มยานยนต์",
                                type: "button",
                                children: [
                                    {
                                        id: "action456",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action457",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: "page467",
                        title: "เพิ่ม",
                        type: "page",
                        url: "/setting/profile/add-new-profile",
                        children: []
                    },
                    {
                        id: "page468",
                        title: "ดู",
                        type: "page",
                        url: "/setting/profile/:profile",
                        children: []
                    },
                    {
                        id: "page469",
                        title: "แก้ไข",
                        type: "page",
                        url: "/setting/profile/:profile/edit",
                        children: []
                    },
                    {
                        id: "page470",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu415",
                title: "เมนูกำหนดประเภทเหตุการณ์",
                type: "menu",
                url: "/setting/notification",
                children: [
                    {
                        id: "page471",
                        title: "การจัดการ",
                        type: "page",
                        children: [
                            {
                                id: "button441",
                                title: "แก้ไขเมนูกำหนดประเภทเหตุการณ์",
                                type: "button",
                                children: []
                            },
                            {
                                id: "button442",
                                title: "เซคชั่นกลุ่มยานยนต์",
                                type: "button",
                                children: [
                                    {
                                        id: "action458",
                                        title: "เพิ่มที่มี",
                                        type: "action",
                                        children: []
                                    },
                                    {
                                        id: "action459",
                                        title: "ลบ",
                                        type: "action",
                                        children: []
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: "page472",
                        title: "เพิ่ม",
                        type: "page",
                        url: "/setting/notification/add-new-notification",
                        children: []
                    },
                    {
                        id: "page473",
                        title: "ดู",
                        type: "page",
                        url: "/setting/notification/:notification-id",
                        children: []
                    },
                    {
                        id: "page474",
                        title: "แก้ไข",
                        type: "page",
                        url: "/setting/notification/:notification-id/edit",
                        children: []
                    },
                    {
                        id: "page475",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu416",
                title: "เมนูจัดการกลุ่มยานยนต์",
                type: "menu",
                url: "/setting/fleet-manangement",
                children: [
                    {
                        id: "page476",
                        title: "ย้าย",
                        type: "page",
                        children: []
                    },
                    {
                        id: "page478",
                        title: "เปลี่ยนผู้ขับขี่",
                        type: "page",
                        children: []
                    },
                    {
                        id: "page479",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            },
            {
                id: "menu417",
                title: "เมนูจัดการผู้ขับขี่",
                type: "menu",
                url: "/setting/driver-manangement",
                children: [
                    {
                        id: "page480",
                        title: "ย้าย",
                        type: "page",
                        children: []
                    },
                    {
                        id: "page481",
                        title: "คัดลอก",
                        type: "page",
                        children: []
                    },
                    {
                        id: "page482",
                        title: "ลบ",
                        type: "page",
                        children: []
                    }
                ]
            }
        ]
    },
    {
        id: "group601",
        title: "utility",
        type: "group",
        url: "/utility",
        children: [
            {
                id: "menu601",
                title: "เปลี่ยนรหัสผ่าน",
                type: "menu",
                url: "/utility/reset-password",
                children: []
            },
        ],
    }
];

export const defaultIds = () => {
    const ids = [];
    for (const obj of navigationConfig) ids.push(obj.id);
    return ids;
};

export const recurIds = (node: NavigationConfig[], ids: string[] = []) => {
    for (const obj of node) {
        ids.push(obj.id);
        if (obj.children.length && obj.children[0].type == "group")
            recurIds(obj.children, ids);
    }
    return ids;
};

export const bfsNode = (id: string, featureObject: NavigationConfig[]) => {
    let queue = [...featureObject];

    while (queue.length > 0) {
        const currentNode = queue.shift()!;
        if (currentNode.id == id) {
            return currentNode;
        }
        queue = [...queue, ...currentNode.children];
    }
    return null;
};

export const loopAbleIdsChildren = (node: NavigationConfig) => {
    if (node) {
        const ids: string[] = [];
        for (const child of node.children) {
            ids.push(child.id);
        }
        return ids;
    } else {
        return null;
    }
};

export const traverseAllAbleIds = (
    node: NavigationConfig,
    ids: string[] = []
) => {
    for (const child of node.children) {
        ids.push(child.id);
        traverseAllAbleIds(child, ids);
    }

    return ids;
};

export const bfsParentNodeId = (
    childNodeId: string,
    featureObject: NavigationConfig[]
) => {
    let queue: NavigationConfig[] = [...featureObject];

    while (queue.length > 0) {
        const currentParentNode = queue.shift()!;
        for (const childNode of currentParentNode.children) {
            if (childNode.id == childNodeId) {
                return currentParentNode.id;
            }
            queue = [...queue, childNode];
        }
    }
    return null;
};
