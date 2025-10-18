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

const ArtechPorfolio: WidgetType = {
  key: "ArtechPorfolio",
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
    title: "Product Porfolio",
    subtitle: "What we can do for you",
    services: [
      {
        title: "DIGITAL TWIN",
        description: "We provide venue owners and heritage site operators with insights on their customers from online to offline. We enable them to make data driven decisions to optimize revenue creation through better pricing of their space, better curation of their activities and better partnerships with brands",
        icon: "mailbox",
        img: "/upload/card_1_default.png",
        imgHover: "/upload/card_3_hover.jpg"

      },
      {
        title: "VERTICAL DIGITIZATION",
        description: "We enable event organizers by connecting with their visitors and event goers in the entire flow of their journey. From event creation to marketing & sales to reception of the guests onsite, our technologies help event organizers create unforgettable memories for their guests, cementing their brands and optimizing revenue generation.",
        img: "/upload/card_1_default.png",
        imgHover: "/upload/card_1_hover.jpg"

      },
      {
        title: "DATA ANALYTICS",
        description: "We bring our expertise and technologies to help our clients to extract insights from their data and enable them to optimizer more value from their events. Acting as data analyst and consultant, we help our clients with timely information to ease their operations & find ways to optimize their business performances.",
        img: "/upload/card_2_default.png",
        imgHover: "/upload/card_2_hover.jpg"

      },
    ]
  }),
  translations
};

export default ArtechPorfolio;
