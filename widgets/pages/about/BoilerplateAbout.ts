import { 
  WidgetPropCategory, 
  WidgetPropInput, 
  WidgetTypeCategory, 
  type WidgetType, 
  AccessLevel 
} from "@breezingin/breezing-shared";

const translations = {
  en: {
    __widgetName: "About Section",
    __widgetDesc: "About section with company information and values",
    __title: "Section Title",
    __titleDesc: "Main title for the about section",
    __subtitle: "Subtitle",
    __subtitleDesc: "Subtitle or tagline",
    __description: "Description",
    __descriptionDesc: "Main description text",
    __values: "Company Values",
    __valuesDesc: "Company value items (JSON array with title, description, icon)",
    __valueTitle: "Value Title",
    __valueDescription: "Value Description",
    __valueIcon: "Value Icon",
    __showValues: "Show Values Section",
    __showValuesDesc: "Display company values section"
  },
  vi: {
    __widgetName: "Phần Giới Thiệu",
    __widgetDesc: "Phần giới thiệu với thông tin công ty và giá trị",
    __title: "Tiêu Đề Phần",
    __titleDesc: "Tiêu đề chính cho phần giới thiệu",
    __subtitle: "Tiêu Đề Phụ",
    __subtitleDesc: "Tiêu đề phụ hoặc slogan",
    __description: "Mô Tả",
    __descriptionDesc: "Văn bản mô tả chính",
    __values: "Giá Trị Công Ty",
    __valuesDesc: "Danh sách giá trị công ty (JSON gồm title, description, icon)",
    __valueTitle: "Tiêu Đề Giá Trị",
    __valueDescription: "Mô Tả Giá Trị",
    __valueIcon: "Icon Giá Trị",
    __showValues: "Hiển Thị Phần Giá Trị",
    __showValuesDesc: "Hiển thị phần giá trị công ty"
  }
};

const BoilerplateAbout: WidgetType = {
  key: "BoilerplateAbout",
  name: "__widgetName",
  icon: "info",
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
      key: "description",
      name: "__description",
      desc: "__descriptionDesc",
      inputType: WidgetPropInput.Textarea,
      category: WidgetPropCategory.Content,
      required: true
    },
    {
      key: "values",
      name: "__values",
      desc: "__valuesDesc",
      inputType: WidgetPropInput.Array,
      category: WidgetPropCategory.Content,
      required: false,
      props: [
        {
          key: "title",
          name: "__valueTitle",
          inputType: WidgetPropInput.Text,
          category: WidgetPropCategory.Content,
          required: true
        },
        {
          key: "description",
          name: "__valueDescription",
          inputType: WidgetPropInput.Textarea,
          category: WidgetPropCategory.Content,
          required: true
        },
        {
          key: "icon",
          name: "__valueIcon",
          inputType: WidgetPropInput.Select,
          category: WidgetPropCategory.Content,
          required: true,
          options: [
            { text: "Mail", value: "mail" },
            { text: "Mailbox", value: "mailbox" },
            { text: "Map", value: "map" },
            { text: "Grid", value: "grid" }
          ]
        }
      ]
    },
  ],
  defaultProps: JSON.stringify({
    title: "About Our Company",
    subtitle: "Building the Future Together",
    description: "We are a passionate team dedicated to delivering exceptional solutions and creating meaningful experiences for our clients. Our mission is to innovate, inspire, and make a positive impact in everything we do.",
    values: [
      {
        title: "Innovation",
        description: "We constantly push boundaries and embrace new technologies",
        icon: "mail"
      },
      {
        title: "Quality",
        description: "We deliver excellence in every project we undertake",
        icon: "mailbox"
      },
      {
        title: "Collaboration",
        description: "We believe in the power of teamwork and partnership",
        icon: "map"
      },
    ],
  }),
  translations
};

export default BoilerplateAbout;