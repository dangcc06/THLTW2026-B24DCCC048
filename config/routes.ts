export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	// {
	// 	path: '/dashboard',
	// 	name: 'Dashboard',
	// 	component: './TrangChu',
	// 	icon: 'HomeOutlined',
	// },
	// {
	// 	path: '/gioi-thieu',
	// 	name: 'About',
	// 	component: './TienIch/GioiThieu',
	// 	hideInMenu: true,
	// },
	// {
	// 	path: '/random-user',
	// 	name: 'RandomUser',
	// 	component: './RandomUser',
	// 	icon: 'ArrowsAltOutlined',
	// },
	// {
	// 	path: '/todo-list',
	// 	name: 'TodoList',
	// 	icon: 'OrderedListOutlined',
	// 	component: './TodoList',
	// },
	{
		path: '/product',
		name: 'Quản lý sản phẩm',
		icon: 'ShoppingOutlined',
		component: './Product',
	},
	{
		path: '/order',
		name: 'Quản lý đơn hàng',
		icon: 'ShoppingCartOutlined',
		component: './Order',
	},
	{
		path: '/quan-ly-khoa-hoc',
		name: 'Quản lý khóa học online',
		icon: 'BookOutlined',
		component: './CourseManagement',
	},
	{
		path: '/dashboard',
		name: 'Thống kê',
		icon: 'DashboardOutlined',
		component: './Dashboard',
	},
	// {
	// 	path: '/bth1',
	// 	name: 'Bài thực hành 1',
	// 	icon: 'TrophyOutlined',
	// 	component: './BTH1',
	// },
	// {
	// 	path: '/bth2',
	// 	name: 'Bài thực hành 2',
	// 	icon: 'BookOutlined',
	// 	component: './BTH2',
	// },
	// {
	// 	path: '/th02/bt1',
	// 	name: 'TH02 - Oẳn Tù Tì',
	// 	icon: 'TrophyOutlined',
	// 	component: './TH02/BT1',
	// },
	// {
	// 	path: '/th02/bt2',
	// 	name: 'TH02 - Ngân hàng câu hỏi',
	// 	icon: 'DatabaseOutlined',
	// 	component: './TH02/BT2',
	// },

	// {
	// 	path: '/th03/employee',
	// 	name: 'Quản lý nhân viên',
	// 	icon: 'UserOutlined',
	// 	component: './TH03/Employee',
	// },
	// {
	// 	path: '/th03/service',
	// 	name: 'Quản lý dịch vụ',
	// 	icon: 'AppstoreOutlined',
	// 	component: './TH03/Service',
	// },
	// {
	// 	path: '/th03/booking',
	// 	name: 'Quản lý lịch hẹn',
	// 	icon: 'CalendarOutlined',
	// 	component: './TH03/Booking',
	// },
	// {
	// 	path: '/th03/review',
	// 	name: 'Đánh giá',
	// 	icon: 'StarOutlined',
	// 	component: './TH03/Review',
	// },
	// {
	// 	path: '/th03/report',
	// 	name: 'Thống kê',
	// 	icon: 'BarChartOutlined',
	// 	component: './TH03/Report',
	// },
	// {
	// 	path: '/th04',
	// 	name: 'Quản lý văn bằng',
	// 	icon: 'BookOutlined',
	// 	routes: [
	// 		{
	// 			path: '/th04/registry',
	// 			name: 'Sổ văn bằng',
	// 			icon: 'DatabaseOutlined',
	// 			component: './TH04/RegistryBook',
	// 		},
	// 		{
	// 			path: '/th04/decision',
	// 			name: 'Quyết định',
	// 			icon: 'FileTextOutlined',
	// 			component: './TH04/Decision',
	// 		},
	// 		{
	// 			path: '/th04/field',
	// 			name: 'Cấu hình biểu mẫu',
	// 			icon: 'SettingOutlined',
	// 			component: './TH04/FieldConfig',
	// 		},
	// 		{
	// 			path: '/th04/diploma',
	// 			name: 'Văn bằng',
	// 			icon: 'IdcardOutlined',
	// 			component: './TH04/Diploma',
	// 		},
	// 		{
	// 			path: '/th04/search',
	// 			name: 'Tra cứu',
	// 			icon: 'SearchOutlined',
	// 			component: './TH04/Search',
	// 		},
	// 	],
	// },

	// {
	// 	path: '/th05',
	// 	name: 'Quản lý clb',
	// 	icon: 'BookOutlined',
	// 	routes: [
	// 		{
	// 			path: '/th05/club',
	// 			name: 'Câu lạc bộ',
	// 			component: './TH05/Club',
	// 		},
	// 		{
	// 			path: '/th05/application',
	// 			name: 'Đơn đăng ký',
	// 			component: './TH05/Application',
	// 		},
	// 		{
	// 			path: '/th05/member',
	// 			name: 'Thành viên',
	// 			component: './TH05/Member',
	// 		},
	// 		{
	// 			path: '/th05/report',
	// 			name: 'Thống kê',
	// 			component: './TH05/Report',
	// 		},
	// 	],
	// },
	{
		path: '/th06',
		name: 'Lập kế hoạch du lịch',
		icon: 'EnvironmentOutlined',
		routes: [
			{
				path: '/th06/home',
				name: 'Khám phá',
				component: './TravelPlanning/Explore',
			},
			{
				path: '/th06/itinerary',
				name: 'Lịch trình',
				component: './TravelPlanning/Itinerary',
			},
			{
				path: '/th06/budget',
				name: 'Ngân sách',
				component: './TravelPlanning/Budget',
			},
		],
	},
	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/th09',
		name: 'Quản lý công việc',
		icon: 'CheckSquareOutlined',
		routes: [
			{
				path: '/th09/dashboard',
				name: 'Dashboard',
				component: './TH09/Dashboard',
			},
			{
				path: '/th09/kanban',
				name: 'Kanban Board',
				component: './TH09/KanbanBoard',
			},
			{
				path: '/th09/tasks',
				name: 'Danh sách Task',
				component: './TH09/TaskList',
			},
		],
	},
	{
		path: '/',
	},
	{
		path: '/blog',
		name: 'Blog',
		icon: 'ReadOutlined',
		routes: [
			{
				path: '/blog',
				name: 'Danh sách bài viết',
				component: './blog',
			},
			{
				path: '/blog/about',
				name: 'Giới thiệu',
				component: './blog/about',
			},
			{
				path: '/blog/manage',
				name: 'Quản lý bài viết',
				component: './blog/manage',
			},
			{
				path: '/blog/tags',
				name: 'Quản lý thẻ',
				component: './blog/tags',
			},
			{
				path: '/blog/:slug',
				component: './blog/$slug',
				hideInMenu: true,
			},
		],
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
