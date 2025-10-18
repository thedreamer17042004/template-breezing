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

const ArtechFeature: WidgetType = {
    key: "ArtechFeature",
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
            key: "features",
            name: "__features",
            desc: "__featuresDesc",
            inputType: WidgetPropInput.Array,
            category: WidgetPropCategory.Content,
            required: true,
            props: [
                {
                    key: "title",
                    name: "__featureTitle",
                    inputType: WidgetPropInput.Text,
                    category: WidgetPropCategory.Content,
                    required: true
                },
                {
                    key: "tags",
                    name: "__featureTag",
                    inputType: WidgetPropInput.Array,
                    category: WidgetPropCategory.Content,
                    required: true,
                  
                },
                {
                    key: "description",
                    name: "__featureDescription",
                    inputType: WidgetPropInput.Textarea,
                    category: WidgetPropCategory.Content,
                    required: true
                },
                {
                    key: "date",
                    name: "__featureDate",
                    inputType: WidgetPropInput.Text,
                    category: WidgetPropCategory.Content,
                    required: true
                }
            ]
        }
    ],
    defaultProps: JSON.stringify({
        title: "Featured Case Studies Glimpse",
        features: [
            {
                title: "JDI Launch",
                tags: ["breezing", "Expo"],
                description: "1,500 attendees & 2 seconds to check-in. Lorem ipsum dolor sit amet, consectetur adipi",
                date: "Aug 12, 2025",

            },
            {
                title: "TechinAsia Saigon Summit",
                tags: ["breezing", "Summit"],
                description: "1,000+ attendees & 10 seconds to check-in. Lorem ipsum dolor sit amet, consectetur adipi",
                date: "Aug 12, 2025",
            },
            {
                title: "Automation World Expo",
                tags: ["breezing", "Expo"],
                description: "1,000+ attendees & 10 seconds to check-in. Lorem ipsum dolor sit amet, consectetur adipi",
                date: "Aug 12, 2025",
            },

        ]
    }),
    translations
};

export default ArtechFeature;
