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

const ArtechWhatWeDo: WidgetType = {
  key: "ArtechWhatWeDo",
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
    title: "What We Do",
    subtitle: "We build and commercialize technology products that enables human experiences in live and hybrid events from conferences to tourism, festival and sporting events",
    services: [
      {
        title: "Technology enabler",
        description: "Artech enables seamless, insightful and enriching human experiences in live occasions through the application of advanced technologies",
        icon: "/upload/cog.png",

      },
      {
        title: "Experience co-creation",
        description: "Ease of transitioning through various media - both online & offline in multiple occasions - be it for leisure, work or education",
        icon: "/upload/heart-handshake.png",

      },
      {
        title: "Memory reimagination",
        description: "Capturing the entire user journey from the first discovery in digital home to post-event joyful memory sharing",
        icon: "/upload/network.png",

      },
    ]
  }),
  translations
};

export default ArtechWhatWeDo;
