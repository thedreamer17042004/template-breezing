import {
    WidgetPropCategory,
    WidgetPropInput,
    WidgetTypeCategory,
    type WidgetType,
    AccessLevel
} from "@breezingin/breezing-shared";

const translations = {
    en: {
        __widgetName: "Services",
        __widgetDesc: "Display company services with icons and descriptions",
        __title: "Section Title",
        __titleDesc: "Main title for the services section",
        __subtitle: "Subtitle",
        __subtitleDesc: "Subtitle or description text",
        __services: "Services",
        __servicesDesc: "Service items (JSON array with title, description and icon)",
        __serviceTitle: "Service Title",
        __serviceDescription: "Service Description",
        __serviceIcon: "Service Icon"
    },
    vi: {
        __widgetName: "Dịch Vụ",
        __widgetDesc: "Hiển thị các dịch vụ công ty với icon và mô tả",
        __title: "Tiêu Đề Phần",
        __titleDesc: "Tiêu đề chính cho phần dịch vụ",
        __subtitle: "Tiêu Đề Phụ",
        __subtitleDesc: "Tiêu đề phụ hoặc văn bản mô tả",
        __services: "Dịch Vụ",
        __servicesDesc: "Danh sách dịch vụ (JSON gồm title, description và icon)",
        __serviceTitle: "Tiêu Đề Dịch Vụ",
        __serviceDescription: "Mô Tả Dịch Vụ",
        __serviceIcon: "Icon Dịch Vụ"
    }
};

const ArtechPartners: WidgetType = {
    key: "ArtechPartners",
    name: "__widgetName",
    icon: "business",
    category: WidgetTypeCategory.General,
    desc: "__widgetDesc",
    accessLevel: AccessLevel.Public,
    props: [
        {
            key: "title",
            name: "__title",
            desc: "__titleDesc",
            inputType: WidgetPropInput.Text,
            category: WidgetPropCategory.Content,
            required: true
        },
        {
            key: "subtitle",
            name: "__subtitle",
            desc: "__subtitleDesc",
            inputType: WidgetPropInput.Text,
            category: WidgetPropCategory.Content,
            required: false
        },
        {
            key: "services",
            name: "__services",
            desc: "__servicesDesc",
            inputType: WidgetPropInput.Array,
            category: WidgetPropCategory.Content,
            required: true,
            props: [
                {
                    key: "title",
                    name: "__serviceTitle",
                    inputType: WidgetPropInput.Text,
                    category: WidgetPropCategory.Content,
                    required: true
                },
                {
                    key: "description",
                    name: "__serviceDescription",
                    inputType: WidgetPropInput.Textarea,
                    category: WidgetPropCategory.Content,
                    required: true
                },
                {
                    key: "icon",
                    name: "__serviceIcon",
                    inputType: WidgetPropInput.Text,
                    category: WidgetPropCategory.Content,
                    required: true
                }
            ]
        }
    ],
    defaultProps: JSON.stringify({
        title: "Our Partners",
        subtitle: "We work with a diverse range of high profile partners",
        partners: [
            {
                image: "/upload/partner_01.png",
            },
            {
                image: "/upload/partner_02.png",
            },
            {
                image: "/upload/partner_03.jpg",
            },
            {
                image: "/upload/partner_04.png",
            },
            {
                image: "/upload/partner_05.png",
            },
            {
                image: "/upload/partner_06.png",
            },
            {
                image: "/upload/partner_07.png",
            },
            {
                image: "/upload/partner_08.png",
            },
            {
                image: "/upload/partner_09.png",
            },
            {
                image: "/upload/partner_10.png",
            },
            {
                image: "/upload/partner_11.png",
            },
            {
                image: "/upload/partner_12.png",
            },
        ]
    }),
    translations
};

export default ArtechPartners;
