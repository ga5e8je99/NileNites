"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'ar' | 'en';
export type Direction = 'rtl' | 'ltr';

interface LanguageContextType {
  language: Language;
  dir: Direction;
  isRTL: boolean;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  ar: {
    // Brand & General
    'brand.name': 'نايل نايتس',
    'brand.tagline': 'حجوزات الإقامة الفاخرة والرحلات في مصر',
    'common.currency': 'دولار',
    'common.egp': 'ج.م',
    'common.starting_from': 'تبدأ من',
    'common.per_night': '/ ليلة',
    'common.per_day': '/ يوم',
    'common.per_package': '/ باقة',
    'common.per_person': '/ فرد',
    'common.egypt': 'مصر',
    'common.view_details': 'عرض التفاصيل',
    'common.book_now': 'احجز الآن',
    'common.inspect': 'معاينة',
    'common.search': 'بحث',
    'common.filter': 'تصفية',
    'common.all': 'الكل',
    'common.loading': 'جاري التحميل...',
    'common.confirm': 'تأكيد',
    'common.cancel': 'إلغاء',
    'common.close': 'إغلاق',
    'common.status': 'الحالة',
    'common.date': 'التاريخ',
    'common.actions': 'الإجراءات',
    'common.back': 'رجوع',
    'common.total': 'الإجمالي',
    'common.details': 'التفاصيل',
    'common.print_voucher': 'طباعة القسيمة',
    'common.download': 'تحميل',
    'common.rating': 'التقييم',
    'common.reviews_count': 'تقييم',
    'common.free_wifi': 'واي فاي مجاني',
    'common.pool': 'مسبح خاص',
    'common.spa': 'سبا وساونا',
    'common.nile_view': 'إطلالة نيلية بانورامية',
    'common.airport_shuttle': 'توصيل مطار VIP',
    'common.all_rights': 'جميع الحقوق محفوظة',

    // Navigation
    'nav.home': 'الرئيسية',
    'nav.hotels': 'جميع الفنادق',
    'nav.rooms': 'الغرف والأجنحة',
    'nav.cars': 'تأجير السيارات',
    'nav.tours': 'الرحلات النيلية',
    'nav.reviews': 'التقييمات',
    'nav.contact': 'اتصل بنا',
    'nav.login': 'تسجيل الدخول',
    'nav.register': 'حساب جديد',
    'nav.my_bookings': 'حجوزاتي',
    'nav.dashboard': 'لوحة التحكم',
    'nav.admin_panel': 'إدارة النظام',
    'nav.logout': 'تسجيل الخروج',
    'nav.switch_lang': 'English 🇬🇧',
    'nav.language_label': 'اللغة',

    // Hero Section
    'hero.badge': 'بوابتك الحصرية لأفخم إقامات مصر والرحلات النيلية',
    'hero.title_part1': 'جواز سفرك إلى أرقى',
    'hero.title_part2': 'أماكن الإقامة في مصر',
    'hero.subtitle': 'تشكيلة واسعة من الفنادق الفاخرة، أسطول سيارات VIP، ورحلات نيلية خاصة بين القاهرة والأقصر وأسوان مع تأكيد فوري.',
    'hero.stat_hotels': 'فنادق 5 نجوم موثقة',
    'hero.stat_cars': 'سيارات VIP خاصة',
    'hero.stat_tours': 'رحلات نيلية استثنائية',
    'hero.stat_rating': 'تقييم رضا النزلاء',

    // Search Widget
    'search.tab_hotels': 'الفنادق والأجنحة',
    'search.tab_cars': 'تأجير السيارات',
    'search.tab_tours': 'الرحلات النيلية',
    'search.placeholder_hotels': 'ابحث عن فندق، مدينة (القاهرة، الأقصر، شرم الشيخ، أسوان)...',
    'search.placeholder_cars': 'ابحث عن سيارات فارهة (تيسلا، بي إم دبليو، مرسيدس)...',
    'search.placeholder_tours': 'ابحث عن رحلات نيلية، كروز الأقصر وأسوان، سفاري الأهرامات...',
    'search.btn_hotels': 'بحث عن فنادق',
    'search.btn_cars': 'بحث عن سيارات',
    'search.btn_tours': 'بحث عن رحلات',

    // Destinations Section
    'dest.tag': 'وجهات لا تُنسى',
    'dest.title': 'أشهر الوجهات السياحية في مصر',
    'dest.subtitle': 'من القصور النيلية التاريخية إلى الشعاب المرجانية الساحرة في البحر الأحمر.',
    'dest.view_all': 'عرض كافة المدن الفندقية',
    'dest.badge': 'أهم الوجهات المصرية',
    'dest.explore_hotels': 'استكشف فنادق الوجهة',

    // Hotel Section & Filters
    'hotels.curated': 'تشكيلة مختارة بعناية',
    'hotels.title': 'أفخم الفنادق والمنتجعات الـ 5 نجوم',
    'hotels.subtitle': 'إقامات تطل مباشرة على الأهرامات العظيمة ونهر النيل الخالد وبحر شرم الشيخ الفيروزي.',
    'hotels.view_all': 'عرض كافة الفنادق',
    'hotels.explore_all': 'استكشاف كافة الفنادق',
    'hotels.amenities': 'أبرز المرافق والمزايا',
    'hotels.available_rooms': 'الغرف والأجنحة المتاحة',
    'hotels.filter_city': 'اختر المدينة',
    'hotels.all_cities': 'جميع الوجهات',
    'hotels.no_results': 'لم يتم العثور على فنادق مطابقة للبحث',

    // Car Section
    'cars.travel_comfort': 'سافر بأقصى درجات الراحة',
    'cars.title': 'أسطول السيارات الفارهة والليموزين',
    'cars.subtitle': 'انتقل براحة ملكية عبر أحدث السيارات الكهربائية والفارهة وسيارات الدفع الرباعي في مصر مع سائق خاص.',
    'cars.view_all': 'عرض كامل أسطول السيارات',
    'cars.trims': 'الفئات المتوفرة',
    'cars.transmission': 'ناقل الحركة',
    'cars.seats': 'مقاعد',
    'cars.guests_unit': 'ضيوف',
    'cars.unlimited_km': 'كيلومترات مفتوحة',
    'cars.specs_fuel': 'نوع المحرك',
    'cars.book_car': 'احجز السيارة',

    // Tours Section
    'tours.memories': 'ذكريات لا تُنسى',
    'tours.title': 'رحلات كروز النيل والمزارات الفرعونية',
    'tours.subtitle': 'اكتشف عبق 4,500 عام من الحضارة مع مرشدين وعلماء مصريات معتمدين على متن بواخر نيلية ملكية.',
    'tours.view_all': 'عرض كافة الرحلات',
    'tours.highlights': 'أبرز محطات الرحلة',
    'tours.pharaonic_highlight': 'ميزة الباقة الفرعونية',
    'tours.packages': 'الباقات المتاحة',
    'tours.duration': 'المدة',
    'tours.group_size': 'حجم المجموعة',

    // Advantage Section
    'adv.why_choose': 'لماذا تختار نايل نايتس؟',
    'adv.title': 'مميزات الحجز الفندقي معنا',
    'adv.subtitle': 'كل إقامة ورحلة مدعومة بضمان الضيافة الملكي الاستثنائي.',
    'adv.pet_title': 'إقامات صديقة للحيوانات الأليفة',
    'adv.pet_desc': 'فنادق ترحب برفقائك الأوفياء بحفاوة مع خدمات رعاية وغرف مجهزة بالكامل.',
    'adv.voucher_title': 'قسيمة حجز فورية',
    'adv.voucher_desc': 'تأكيد فوري برمز QR قابل للطباعة يظهر في حسابك مباشرة دون أي انتظار.',
    'adv.concierge_title': 'كونسيرج VIP على مدار 24/7',
    'adv.concierge_desc': 'فريق خبراء في ضيافة النيل لخدمتك عبر الواتساب والهاتف في أي وقت لراحتك.',
    'adv.price_title': 'ضمان أفضل الأسعار',
    'adv.price_desc': 'أسعار شفافة وخالية من أي رسوم سياحية خفية بشراكة مباشرة مع أرقى الفنادق المصرية.',

    // Reviews & Testimonials
    'reviews.tag': 'آراء ضيوفنا',
    'reviews.title': 'ماذا يقول نزلاؤنا وضيوفنا',
    'reviews.subtitle': 'تجارب حقيقية لضيوف عاشوا لحظات لا تُنسى في ضيافة نايل نايتس.',
    'reviews.leave_review': 'أضف تقييمك وتجربتك',
    'reviews.verified': 'نزيل موثق',

    // Contact Us
    'contact.tag': 'تواصل معنا',
    'contact.title': 'تواصل مع كونسيرج نايل نايتس',
    'contact.subtitle': 'فريق خدمة الضيوف الملكي متواجد على مدار الساعة لخدمتكم وتنسيق إقامتكم الخاصة.',
    'contact.name_label': 'الاسم الكامل',
    'contact.name_ph': 'أحمد جمال',
    'contact.email_label': 'البريد الإلكتروني',
    'contact.email_ph': 'name@example.com',
    'contact.subject_label': 'موضوع الاستفسار',
    'contact.subject_ph': 'حجز خاص، استفسار عن فندق، رحلة نيلية...',
    'contact.message_label': 'رسالتك أو طلبك الخاص',
    'contact.message_ph': 'اكتب تفاصيل استفسارك أو طلبك هنا...',
    'contact.send_btn': 'إرسال الرسالة للكونسيرج',
    'contact.sending': 'جاري إرسال الرسالة...',
    'contact.success': 'تم إرسال رسالتك للكونسيرج بنجاح! سنتواصل معك في غضون لحظات.',
    'contact.direct_phone': 'الهاتف المباشر',
    'contact.email_direct': 'البريد المباشر للكونسيرج',
    'contact.address_title': 'المقر الرئيسي',
    'contact.address': 'المقر الرئيسي: جزيرة الزمالك، القاهرة، مصر',
    'contact.location': '26 شارع 26 يوليو، جزيرة الزمالك، القاهرة، مصر',

    // Booking & Payment
    'book.title': 'إتمام تفاصيل الحجز الفوري',
    'book.step1': 'تفاصيل الغرفة والتواريخ',
    'book.step2': 'بيانات النزيل',
    'book.step3': 'الدفع والتأكيد',
    'book.step4': 'قسيمة التأكيد',
    'book.nights': 'ليالي',
    'book.select_room': 'اختر الغرفة أو الجناح المطلوب',
    'book.guest_info': 'بيانات النزيل الأساسية',
    'book.full_name': 'الاسم الكامل',
    'book.phone_number': 'رقم الهاتف (مع كود الدولة)',
    'book.email_address': 'البريد الإلكتروني لتأكيد الحجز',
    'book.checkin_date': 'تاريخ الوصول / بدء الحجز',
    'book.checkout_date': 'تاريخ المغادرة',
    'book.guests_count': 'عدد الضيوف / النزلاء',
    'book.special_requests': 'طلبات خاصة أو تفضيلات الاستقبال (طابق مرتفع، سرير إضافي...)',
    'book.payment_method': 'اختر طريقة الدفع',
    'book.credit_card': 'بطاقة بنكية (فيزا / ماستركارد) - تأكيد فوري',
    'book.cash_on_arrival': 'الدفع نقداً عند الوصول في الفندق',
    'book.order_summary': 'ملخص الحجز والتكلفة',
    'book.subtotal': 'المجموع الفرعي',
    'book.taxes': 'الضرائب والرسوم الخدمية المشمولة',
    'book.total_amount': 'المبلغ الإجمالي',
    'book.confirm_btn': 'تأكيد الحجز الآن',
    'book.processing': 'جاري معالجة وتأكيد الحجز الملكي...',
    'book.success_title': 'تم تأكيد حجزك الملكي بنجاح!',
    'book.voucher_ready': 'رقم حجزك وقسيمة التأكيد جاهزة للاستخدام الفوري.',
    'book.voucher_code': 'رقم الحجز الرسمي',
    'book.print_btn': 'طباعة قسيمة الحجز',
    'book.go_dashboard': 'الانتقال إلى حجوزاتي',

    // Dashboard
    'dash.title': 'حساب الضيف ولوحة التحكم',
    'dash.subtitle': 'إدارة ومتابعة حجوزات الفنادق والسيارات والرحلات وقسائم التأكيد.',
    'dash.stats_total': 'إجمالي الحجوزات',
    'dash.stats_active': 'الحجوزات النشطة',
    'dash.stats_completed': 'الحجوزات السابقة',
    'dash.no_bookings': 'ليس لديك حجوزات مسجلة حالياً',
    'dash.book_first': 'تصفح الفنادق واحجز إقامتك الأولى الآن',
    'dash.booking_id': 'رقم الحجز',
    'dash.item': 'الخدمة / الفندق',
    'dash.dates': 'التواريخ',
    'dash.amount': 'المبلغ',
    'dash.status': 'الحالة',
    'dash.view_voucher': 'عرض القسيمة',

    // Admin Console
    'admin.title': 'لوحة تحكم الإدارة التنفيذية',
    'admin.subtitle': 'مركز المراقبة اللحظية للحجوزات ومخزون الفنادق والأسطول والتقارير المالية.',
    'admin.overview': 'نظرة عامة',
    'admin.bookings': 'إدارة الحجوزات',
    'admin.hotels': 'الفنادق والأجنحة',
    'admin.cars': 'أسطول السيارات',
    'admin.tours': 'الرحلات النيلية',
    'admin.feedback': 'الرسائل والتقييمات',
    'admin.total_revenue': 'إجمالي الإيرادات',
    'admin.total_reservations': 'إجمالي الحجوزات',
    'admin.confirmed': 'مؤكدة',
    'admin.pending': 'قيد الانتظار',
    'admin.cancelled': 'ملغاة',
    'admin.system_live': 'النظام يعمل مباشرة',
    'admin.view_website': 'عرض الموقع العام',
    'admin.recent_bookings': 'أحدث الحجوزات المسجلة',
    'admin.client': 'العميل',
    'admin.guest_phone': 'الهاتف',
    'admin.price': 'المبلغ',
    'admin.confirm_action': 'تأكيد الحجز',
    'admin.cancel_action': 'إلغاء الحجز',

    // Auth
    'auth.signin_title': 'تسجيل الدخول إلى حسابك',
    'auth.signin_subtitle': 'تابع حجوزاتك الفندقية ومسارات رحلاتك الخاصة في مصر',
    'auth.email': 'البريد الإلكتروني',
    'auth.password': 'كلمة المرور',
    'auth.signin_btn': 'تسجيل الدخول إلى نايل نايتس',
    'auth.no_account': 'ليس لديك حساب بعد؟',
    'auth.create_account': 'أنشئ حساباً جديداً',
    'auth.register_title': 'إنشاء حساب جديد في نايل نايتس',
    'auth.register_subtitle': 'انضم إلى منصة الإقامات الفاخرة واستمتع بحجوزات فورية',
    'auth.name': 'الاسم الكامل',
    'auth.confirm_password': 'تأكيد كلمة المرور',
    'auth.register_btn': 'تأكيد التسجيل وإنشاء الحساب',
    'auth.have_account': 'لديك حساب بالفعل؟',

    // Footer
    'footer.about_text': 'المنصة المصرية الرائدة لحجز الإقامات الفندقية الـ 5 نجوم، والرحلات النيلية البانورامية، والليموزين الفارهة.',
    'footer.quick_links': 'روابط سريعة',
    'footer.destinations': 'أهم الوجهات',
    'footer.cairo': 'القاهرة والأهرامات',
    'footer.alexandria': 'الإسكندرية عروس المتوسط',
    'footer.giza': 'الجيزة والأهرامات',
    'footer.luxor': 'الأقصر ووادي الملوك',
    'footer.aswan': 'أسوان وجزر النيل',
    'footer.sharm': 'شرم الشيخ والبحر الأحمر',
    'footer.about_us': 'عن نايل نايتس',
    'footer.newsletter_title': 'النشرة الحصرية الملكية',
    'footer.newsletter_sub': 'اشترك لتصلك عروض الأجنحة الفاخرة والرحلات الخاصة.',
    'footer.newsletter_btn': 'اشتراك',
    'footer.subscribed_msg': 'شكراً لانضمامك لقائمتنا الملكية المميزة!',
    'footer.email_ph': 'أدخل بريدك الإلكتروني',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.terms': 'شروط الخدمة',
    'footer.security': 'معايير الأمان',
    'footer.copyright': 'نايل نايتس للخدمات الفندقية والسياحة الفاخرة. جميع الحقوق محفوظة.'
  },

  en: {
    // Brand & General
    'brand.name': 'NileNites',
    'brand.tagline': 'Luxury Stays & Travel across Egypt',
    'common.currency': 'USD',
    'common.egp': 'EGP',
    'common.starting_from': 'Starting from',
    'common.per_night': '/ night',
    'common.per_day': '/ day',
    'common.per_package': '/ package',
    'common.per_person': '/ person',
    'common.egypt': 'Egypt',
    'common.view_details': 'View Details',
    'common.book_now': 'Book Now',
    'common.inspect': 'Inspect',
    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.all': 'All',
    'common.loading': 'Loading...',
    'common.confirm': 'Confirm',
    'common.cancel': 'Cancel',
    'common.close': 'Close',
    'common.status': 'Status',
    'common.date': 'Date',
    'common.actions': 'Actions',
    'common.back': 'Back',
    'common.total': 'Total',
    'common.details': 'Details',
    'common.print_voucher': 'Print Voucher',
    'common.download': 'Download',
    'common.rating': 'Rating',
    'common.reviews_count': 'reviews',
    'common.free_wifi': 'Free High-speed Wi-Fi',
    'common.pool': 'Private Pool',
    'common.spa': 'Luxury Spa & Sauna',
    'common.nile_view': 'Panoramic Nile View',
    'common.airport_shuttle': 'VIP Airport Shuttle',
    'common.all_rights': 'All rights reserved',

    // Navigation
    'nav.home': 'Home',
    'nav.hotels': 'All Hotels',
    'nav.rooms': 'Rooms & Suites',
    'nav.cars': 'Car Rentals',
    'nav.tours': 'Tours & Cruises',
    'nav.reviews': 'Reviews',
    'nav.contact': 'Contact',
    'nav.login': 'Sign In',
    'nav.register': 'Register',
    'nav.my_bookings': 'My Bookings',
    'nav.dashboard': 'Dashboard',
    'nav.admin_panel': 'Admin Console',
    'nav.logout': 'Sign Out',
    'nav.switch_lang': 'العربية 🇪🇬',
    'nav.language_label': 'Language',

    // Hero Section
    'hero.badge': 'Exclusive Luxury Stays & River Nile Expeditions in Egypt',
    'hero.title_part1': 'Your Passport to Egypt\'s',
    'hero.title_part2': 'Finest Accommodations',
    'hero.subtitle': 'Book 5-star hotels, luxury car rentals, and private pharaonic excursions across Cairo, Luxor, Aswan, and Sharm El-Sheikh with instant confirmation.',
    'hero.stat_hotels': '5-Star Hotels',
    'hero.stat_cars': 'VIP Luxury Fleet',
    'hero.stat_tours': 'Nile Cruises & Tours',
    'hero.stat_rating': 'Guest Satisfaction',

    // Search Widget
    'search.tab_hotels': 'Hotels & Suites',
    'search.tab_cars': 'Car Rentals',
    'search.tab_tours': 'Tours & Nile Cruises',
    'search.placeholder_hotels': 'Search hotels, cities (Cairo, Luxor, Sharm, Aswan)...',
    'search.placeholder_cars': 'Search luxury cars (Tesla, BMW, Mercedes)...',
    'search.placeholder_tours': 'Search Nile cruises, Luxor tours, Pyramids safaris...',
    'search.btn_hotels': 'Search Hotels',
    'search.btn_cars': 'Search Cars',
    'search.btn_tours': 'Search Tours',

    // Destinations Section
    'dest.tag': 'Iconic Getaways',
    'dest.title': 'Top Egyptian Destinations',
    'dest.subtitle': 'From the historic Nile palaces to pristine Red Sea coral lagoons.',
    'dest.view_all': 'View All Hotel Cities',
    'dest.badge': 'Top Egyptian Destination',
    'dest.explore_hotels': 'Explore Destination Hotels',

    // Hotel Section & Filters
    'hotels.curated': 'Curated Selection',
    'hotels.title': 'Handpicked 5-Star Luxury Hotels & Suites',
    'hotels.subtitle': 'Unmatched riverside retreats and pyramid-view suites across Cairo, Luxor, Aswan, and the Red Sea.',
    'hotels.view_all': 'View All Properties',
    'hotels.explore_all': 'Explore All Hotels',
    'hotels.amenities': 'Featured Amenities',
    'hotels.available_rooms': 'Available Rooms & Suites',
    'hotels.filter_city': 'Select City',
    'hotels.all_cities': 'All Destinations',
    'hotels.no_results': 'No hotels found matching your search',

    // Car Section
    'cars.travel_comfort': 'Travel in Comfort',
    'cars.title': 'VIP Luxury Fleet & Chauffeur Services',
    'cars.subtitle': 'Glide in comfort with high-end electric sedans, executive limousines, and off-road 4x4s across Egypt.',
    'cars.view_all': 'View All Fleet',
    'cars.trims': 'Available Trims',
    'cars.transmission': 'Transmission',
    'cars.seats': 'Seats',
    'cars.guests_unit': 'Guests',
    'cars.unlimited_km': 'Unlimited Mileage',
    'cars.specs_fuel': 'Fuel / Powertrain',
    'cars.book_car': 'Book This Car',

    // Tours Section
    'tours.memories': 'Unforgettable Memories',
    'tours.title': 'Pharaonic Excursions & Private Nile Cruises',
    'tours.subtitle': 'Explore 4,500 years of civilization led by certified Egyptologists aboard five-star vessels.',
    'tours.view_all': 'View All Tours',
    'tours.highlights': 'Expedition Highlights',
    'tours.pharaonic_highlight': 'Package Highlight',
    'tours.packages': 'Available Packages',
    'tours.duration': 'Duration',
    'tours.group_size': 'Group Size',

    // Advantage Section
    'adv.why_choose': 'Why Choose Us',
    'adv.title': 'Our Hotel Booking Advantage',
    'adv.subtitle': 'Every stay is backed by our signature hospitality guarantee.',
    'adv.pet_title': 'Pet-Friendly Stays',
    'adv.pet_desc': 'Book hotels that welcome your furry companions with open arms and dedicated pet services.',
    'adv.voucher_title': 'Instant Voucher',
    'adv.voucher_desc': 'No waiting for verification. Your booking voucher with printable QR is confirmed in real-time.',
    'adv.concierge_title': '24/7 VIP Concierge',
    'adv.concierge_desc': 'Dedicated Nile travel experts on standby via hotline, WhatsApp, and email to assist you.',
    'adv.price_title': 'Best Price Guarantee',
    'adv.price_desc': 'Transparent pricing with no hidden tourist fees. Direct partnership with Egypt\'s leading hospitality groups.',

    // Reviews & Testimonials
    'reviews.tag': 'Guest Feedback',
    'reviews.title': 'What Our Esteemed Guests Say',
    'reviews.subtitle': 'Authentic impressions from worldwide travelers discovering Egypt in luxury.',
    'reviews.leave_review': 'Leave a Review',
    'reviews.verified': 'Verified Traveler',

    // Contact Us
    'contact.tag': 'Get in Touch',
    'contact.title': 'Speak with Our Luxury Concierge',
    'contact.subtitle': 'Our royal guest relations team is available 24/7 to coordinate your custom itinerary.',
    'contact.name_label': 'Full Name',
    'contact.name_ph': 'Ahmed Gamal',
    'contact.email_label': 'Email Address',
    'contact.email_ph': 'name@example.com',
    'contact.subject_label': 'Subject',
    'contact.subject_ph': 'Special booking, Nile cruise inquiry...',
    'contact.message_label': 'Your Inquiry or Special Request',
    'contact.message_ph': 'Type your message or special request details here...',
    'contact.send_btn': 'Send Message to Concierge',
    'contact.sending': 'Sending message...',
    'contact.success': 'Your message has been sent to our concierge! We will respond shortly.',
    'contact.direct_phone': 'Direct Telephone',
    'contact.email_direct': 'Direct Concierge Email',
    'contact.address_title': 'Headquarters',
    'contact.address': 'HQ: Zamalek Island, Cairo, Egypt',
    'contact.location': '26 July St, Zamalek Island, Cairo, Egypt',

    // Booking & Payment
    'book.title': 'Instant Reservation Confirmation',
    'book.step1': 'Room Details & Dates',
    'book.step2': 'Guest Information',
    'book.step3': 'Payment & Guarantee',
    'book.step4': 'Confirmation Voucher',
    'book.nights': 'Nights',
    'book.select_room': 'Select Desired Room or Suite',
    'book.guest_info': 'Guest Information',
    'book.full_name': 'Full Name',
    'book.phone_number': 'Phone Number (with country code)',
    'book.email_address': 'Confirmation Email Address',
    'book.checkin_date': 'Check-in / Start Date',
    'book.checkout_date': 'Check-out Date',
    'book.guests_count': 'Number of Guests',
    'book.special_requests': 'Special Requests or Preferences (high floor, extra bed...)',
    'book.payment_method': 'Select Payment Method',
    'book.credit_card': 'Credit / Debit Card (Instant Guarantee)',
    'book.cash_on_arrival': 'Pay Cash on Arrival at Hotel',
    'book.order_summary': 'Reservation Summary',
    'book.subtotal': 'Subtotal',
    'book.taxes': 'Taxes & Service Fees Included',
    'book.total_amount': 'Total Amount',
    'book.confirm_btn': 'Confirm Reservation Now',
    'book.processing': 'Processing instant reservation...',
    'book.success_title': 'Your Reservation is Confirmed!',
    'book.voucher_ready': 'Your booking number and confirmation voucher are ready for immediate use.',
    'book.voucher_code': 'Official Booking ID',
    'book.print_btn': 'Print Confirmation Voucher',
    'book.go_dashboard': 'Go to My Bookings',

    // Dashboard
    'dash.title': 'Guest Profile & Reservations',
    'dash.subtitle': 'Manage and review your confirmed hotel stays, fleet rentals, and pharaonic excursions.',
    'dash.stats_total': 'Total Reservations',
    'dash.stats_active': 'Active Bookings',
    'dash.stats_completed': 'Past Expeditions',
    'dash.no_bookings': 'No reservations recorded yet',
    'dash.book_first': 'Browse hotels and book your first stay now',
    'dash.booking_id': 'Booking ID',
    'dash.item': 'Property / Service',
    'dash.dates': 'Dates',
    'dash.amount': 'Amount',
    'dash.status': 'Status',
    'dash.view_voucher': 'View Voucher',

    // Admin Console
    'admin.title': 'Executive Management Console',
    'admin.subtitle': 'Real-time operational dashboard for bookings, hotel catalog, fleet, and financial metrics.',
    'admin.overview': 'Overview',
    'admin.bookings': 'Bookings',
    'admin.hotels': 'Hotels & Suites',
    'admin.cars': 'Fleet & Cars',
    'admin.tours': 'Tours & Cruises',
    'admin.feedback': 'Feedback & Inquiries',
    'admin.total_revenue': 'Total Revenue',
    'admin.total_reservations': 'Total Reservations',
    'admin.confirmed': 'Confirmed',
    'admin.pending': 'Pending',
    'admin.cancelled': 'Cancelled',
    'admin.system_live': 'System Live',
    'admin.view_website': 'View Public Website',
    'admin.recent_bookings': 'Recent Reservations',
    'admin.client': 'Guest Name',
    'admin.guest_phone': 'Phone',
    'admin.price': 'Price',
    'admin.confirm_action': 'Confirm Booking',
    'admin.cancel_action': 'Cancel Booking',

    // Auth
    'auth.signin_title': 'Sign in to your account',
    'auth.signin_subtitle': 'Access your luxury hotel bookings and private Nile itineraries',
    'auth.email': 'Email Address',
    'auth.password': 'Password',
    'auth.signin_btn': 'Sign In to NileNites',
    'auth.no_account': "Don't have an account?",
    'auth.create_account': 'Create an account',
    'auth.register_title': 'Create your NileNites Account',
    'auth.register_subtitle': 'Join our exclusive club for seamless hotel bookings across Egypt',
    'auth.name': 'Full Name',
    'auth.confirm_password': 'Confirm Password',
    'auth.register_btn': 'Complete Registration',
    'auth.have_account': 'Already have an account?',

    // Footer
    'footer.about_text': "Egypt's premier portal for 5-star hotel stays, scenic Nile cruises, and executive VIP car rentals.",
    'footer.quick_links': 'Quick Links',
    'footer.destinations': 'Key Destinations',
    'footer.cairo': 'Cairo & Pyramids',
    'footer.alexandria': 'Alexandria & Mediterranean',
    'footer.giza': 'Giza & The Pyramids',
    'footer.luxor': 'Luxor & Valley of Kings',
    'footer.aswan': 'Aswan & Nile Islands',
    'footer.sharm': 'Sharm El-Sheikh & Red Sea',
    'footer.about_us': 'About NileNites',
    'footer.newsletter_title': 'Royal Newsletter',
    'footer.newsletter_sub': 'Subscribe to receive private suite offers and seasonal itineraries.',
    'footer.newsletter_btn': 'Subscribe',
    'footer.subscribed_msg': 'Thank you for subscribing to our royal newsletter!',
    'footer.email_ph': 'Enter your email address',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.security': 'Security Standards',
    'footer.copyright': 'NileNites Luxury Hospitality & Travel. All rights reserved.'
  }
};

const LanguageContext = createContext<LanguageContextType>({
  language: 'ar',
  dir: 'rtl',
  isRTL: true,
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: (key: string) => key,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Default to Arabic ('ar') and RTL as requested by user
  const [language, setLanguageState] = useState<Language>('ar');

  useEffect(() => {
    const saved = localStorage.getItem('nn_lang') as Language | null;
    if (saved && (saved === 'ar' || saved === 'en')) {
      setLanguageState(saved);
      applyLanguage(saved);
    } else {
      applyLanguage('ar');
    }
  }, []);

  const applyLanguage = (lang: Language) => {
    const direction: Direction = lang === 'ar' ? 'rtl' : 'ltr';
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      document.documentElement.dir = direction;
      if (lang === 'ar') {
        document.body.classList.add('rtl-layout');
        document.body.classList.remove('ltr-layout');
      } else {
        document.body.classList.add('ltr-layout');
        document.body.classList.remove('rtl-layout');
      }
    }
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('nn_lang', lang);
    }
    applyLanguage(lang);
  };

  const toggleLanguage = () => {
    const next = language === 'ar' ? 'en' : 'ar';
    setLanguage(next);
  };

  const t = (key: string): string => {
    return translations[language]?.[key] || translations['en']?.[key] || key;
  };

  const dir: Direction = language === 'ar' ? 'rtl' : 'ltr';
  const isRTL = language === 'ar';

  return (
    <LanguageContext.Provider value={{ language, dir, isRTL, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
