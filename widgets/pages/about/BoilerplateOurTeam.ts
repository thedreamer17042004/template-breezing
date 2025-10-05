import { 
  WidgetPropCategory, 
  WidgetPropInput, 
  WidgetTypeCategory, 
  type WidgetType, 
  AccessLevel 
} from "@breezingin/breezing-shared";

const translations = {
  en: {
    __widgetName: "Our Team",
    __widgetDesc: "Team members section with placeholder images",
    __title: "Section Title",
    __titleDesc: "Main title for the team section",
    __teamMembers: "Team Members",
    __teamMembersDesc: "Team member items (JSON array with name, position, image, bio)",
    __memberName: "Member Name",
    __memberPosition: "Member Position",
    __memberImage: "Member Image",
    __memberBio: "Member Bio"
  },
  vi: {
    __widgetName: "Đội Ngũ Của Chúng Tôi",
    __widgetDesc: "Phần thành viên team với hình ảnh placeholder",
    __title: "Tiêu Đề Phần",
    __titleDesc: "Tiêu đề chính cho phần team",
    __teamMembers: "Thành Viên Team",
    __teamMembersDesc: "Danh sách thành viên team (JSON gồm name, position, image, bio)",
    __memberName: "Tên Thành Viên",
    __memberPosition: "Vị Trí",
    __memberImage: "Hình Ảnh",
    __memberBio: "Tiểu Sử"
  }
};

const BoilerplateOurTeam: WidgetType = {
  key: "BoilerplateOurTeam",
  name: "__widgetName",
  icon: "group",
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
      required: false
    },
    {
      key: "teamMembers",
      name: "__teamMembers",
      desc: "__teamMembersDesc",
      inputType: WidgetPropInput.Array,
      category: WidgetPropCategory.Content,
      required: false,
      props: [
        {
          key: "name",
          name: "__memberName",
          inputType: WidgetPropInput.Text,
          category: WidgetPropCategory.Content,
          required: true
        },
        {
          key: "position",
          name: "__memberPosition",
          inputType: WidgetPropInput.Text,
          category: WidgetPropCategory.Content,
          required: true
        },
        {
          key: "image",
          name: "__memberImage",
          inputType: WidgetPropInput.Text,
          category: WidgetPropCategory.Content,
          required: true
        },
        {
          key: "bio",
          name: "__memberBio",
          inputType: WidgetPropInput.Textarea,
          category: WidgetPropCategory.Content,
          required: true
        }
      ]
    }
  ],
  defaultProps: JSON.stringify({
    title: "Meet Our Team",
    teamMembers: [
      {
        name: "John Doe",
        position: "CEO & Founder",
        image: "https://placehold.co/300x300",
        bio: "Visionary leader with 10+ years of experience"
      },
      {
        name: "Jane Smith",
        position: "CTO",
        image: "https://placehold.co/300x300",
        bio: "Technology expert passionate about innovation"
      },
      {
        name: "Mike Johnson",
        position: "Lead Designer",
        image: "https://placehold.co/300x300",
        bio: "Creative designer with an eye for detail"
      },
      {
        name: "Sarah Wilson",
        position: "Marketing Director",
        image: "https://placehold.co/300x300",
        bio: "Strategic marketer focused on growth"
      }
    ]
  }),
  translations
};

export default BoilerplateOurTeam;
