import { 
  WidgetPropCategory, 
  WidgetPropInput, 
  WidgetTypeCategory, 
  type WidgetType, 
  AccessLevel 
} from "@breezingin/breezing-shared";

const translations = {
  en: {
    __widgetName: "Footer",
    __widgetDesc: "Website footer with company info and navigation links",
    __companyName: "Company Name",
    __companyNameDesc: "Displayed as the brand or company name in the footer",
    __footerSections: "Footer Sections",
    __footerSectionsDesc: "Navigation groups in the footer (each with a title and links)",
    __sectionTitle: "Section Title",
    __sectionLinks: "Section Links",
    __sectionLinksDesc: "List of links under this section",
    __linkLabel: "Link Text",
    __linkUrl: "Link URL",
    __copyrightText: "Copyright",
    __copyrightTextDesc: "Copyright message displayed at the bottom"
  },
  vi: {
    __widgetName: "Footer",
    __widgetDesc: "Phần chân trang với thông tin công ty và liên kết điều hướng",
    __companyName: "Tên công ty",
    __companyNameDesc: "Hiển thị dưới dạng thương hiệu hoặc tên công ty ở footer",
    __footerSections: "Các nhóm liên kết",
    __footerSectionsDesc: "Nhóm điều hướng ở footer (mỗi nhóm có tiêu đề và danh sách link)",
    __sectionTitle: "Tiêu đề nhóm",
    __sectionLinks: "Danh sách liên kết",
    __sectionLinksDesc: "Các liên kết trong nhóm này",
    __linkLabel: "Nội dung liên kết",
    __linkUrl: "Địa chỉ URL",
    __copyrightText: "Bản quyền",
    __copyrightTextDesc: "Thông điệp bản quyền hiển thị cuối footer"
  }
};

const BoilerplateFooter: WidgetType = {
  key: "BoilerplateFooter",
  name: "__widgetName",
  icon: "footer",
  category: WidgetTypeCategory.Footer,
  desc: "__widgetDesc",
  accessLevel: AccessLevel.Public,
  props: [
    {
      key: "companyName",
      name: "__companyName",
      desc: "__companyNameDesc",
      inputType: WidgetPropInput.Text,
      category: WidgetPropCategory.Content,
      required: true
    },
    {
      key: "footerSections",
      name: "__footerSections",
      desc: "__footerSectionsDesc",
      inputType: WidgetPropInput.Array,
      category: WidgetPropCategory.Content,
      required: false,
      props: [
        {
          key: "title",
          name: "__sectionTitle",
          inputType: WidgetPropInput.Text,
          category: WidgetPropCategory.Content,
          required: true
        },
        {
          key: "links",
          name: "__sectionLinks",
          desc: "__sectionLinksDesc",
          inputType: WidgetPropInput.Array,
          category: WidgetPropCategory.Content,
          required: true,
          props: [
            {
              key: "label",
              name: "__linkLabel",
              inputType: WidgetPropInput.Text,
              category: WidgetPropCategory.Content,
              required: true
            },
            {
              key: "link",
              name: "__linkUrl",
              inputType: WidgetPropInput.Text,
              category: WidgetPropCategory.Content,
              required: true
            }
          ]
        }
      ]
    },
    {
      key: "copyrightText",
      name: "__copyrightText",
      desc: "__copyrightTextDesc",
      inputType: WidgetPropInput.Text,
      category: WidgetPropCategory.Content,
      required: false
    }
  ],
  defaultProps: JSON.stringify({
    companyName: "MyWebsite",
    footerSections: [
      {
        title: "Quick Links",
        links: [
          { label: "Home", link: "/" },
          { label: "About", link: "/about" },
          { label: "Services", link: "/services" },
          { label: "Contact", link: "/contact" }
        ]
      },
      {
        title: "Support",
        links: [
          { label: "Help Center", link: "/help" },
          { label: "Privacy Policy", link: "/privacy" },
          { label: "Terms of Service", link: "/terms" }
        ]
      }
    ],
    copyrightText: "© 2024 MyWebsite. All rights reserved."
  }),
  translations
};

export default BoilerplateFooter;
