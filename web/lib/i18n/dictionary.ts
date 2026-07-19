// Dictionnaire de traduction FR/AR pour l'interface du dashboard (voir
// LanguageContext.tsx). Couvre le "chrome" de l'app — nav, titres, labels,
// boutons — pas les données saisies par l'utilisateur (noms de chevaux, etc).

const DICTIONARY = {
  "nav.overview": { fr: "Vue d'ensemble", ar: "نظرة عامة" },
  "nav.addHorse": { fr: "Ajouter un cheval", ar: "إضافة حصان" },
  "nav.settings": { fr: "Paramètres", ar: "الإعدادات" },
  "nav.signOut": { fr: "Déconnexion", ar: "تسجيل الخروج" },
  "nav.switchToArabic": { fr: "AR", ar: "FR" },
  "nav.switchToArabicLabel": { fr: "Passer à l'arabe", ar: "التبديل إلى الفرنسية" },

  "status.NORMAL": { fr: "Sain", ar: "سليم" },
  "status.SURVEILLANCE": { fr: "Surveillance", ar: "مراقبة" },
  "status.ALERTE": { fr: "Alerte", ar: "تنبيه" },
  "status.INCONNU": { fr: "Inconnu", ar: "غير معروف" },

  "comportement.debout": { fr: "Debout", ar: "واقف" },
  "comportement.couche": { fr: "Couché", ar: "مستلقٍ" },
  "comportement.broute": { fr: "Broute", ar: "يرعى" },
  "comportement.marche": { fr: "Marche", ar: "يمشي" },
  "comportement.trot": { fr: "Trot", ar: "هرولة" },
  "comportement.galop": { fr: "Galop", ar: "عدو" },
  "comportement.roulade": { fr: "Roulade", ar: "يتمرغ" },

  "audio.listen": { fr: "Écouter en darija", ar: "استمع بالدارجة" },
  "audio.playing": { fr: "Lecture en darija…", ar: "جارٍ التشغيل بالدارجة…" },

  "dashboard.title": { fr: "Vue d'ensemble", ar: "نظرة عامة" },
  "dashboard.subtitle": {
    fr: "Suivi en direct de la santé de vos chevaux.",
    ar: "متابعة مباشرة لصحة خيولك.",
  },
  "dashboard.statTotal": { fr: "Chevaux suivis", ar: "الخيول المتابَعة" },
  "dashboard.statAlerte": { fr: "En alerte", ar: "في حالة تنبيه" },
  "dashboard.statSurveillance": { fr: "En surveillance", ar: "تحت المراقبة" },
  "dashboard.statSain": { fr: "Sains", ar: "سليمة" },
  "dashboard.watchSection": { fr: "À surveiller", ar: "تحتاج إلى مراقبة" },
  "dashboard.allHorses": { fr: "Tous les chevaux", ar: "جميع الخيول" },
  "dashboard.empty": {
    fr: "Aucun cheval suivi pour l'instant.",
    ar: "لا يوجد أي حصان متابَع حاليا.",
  },
  "dashboard.addFirst": { fr: "Ajouter votre premier cheval", ar: "أضف حصانك الأول" },
  "dashboard.aiUnavailable": { fr: "Service IA indisponible", ar: "خدمة الذكاء الاصطناعي غير متوفرة" },

  "detail.modify": { fr: "Modifier", ar: "تعديل" },
  "detail.delete": { fr: "Supprimer", ar: "حذف" },
  "detail.deleting": { fr: "Suppression…", ar: "جارٍ الحذف…" },
  "detail.deleteConfirm": {
    fr: "Supprimer ce cheval et son historique d'alertes ? Cette action est irréversible.",
    ar: "هل تريد حذف هذا الحصان وسجل تنبيهاته؟ لا يمكن التراجع عن هذا الإجراء.",
  },
  "detail.sensorId": { fr: "Identifiant capteur :", ar: "معرف المستشعر:" },
  "detail.currentBehavior": { fr: "Comportement actuel :", ar: "السلوك الحالي:" },
  "detail.noExtraInfo": { fr: "Aucune information complémentaire", ar: "لا توجد معلومات إضافية" },
  "detail.anomalyScoreTitle": { fr: "Score d'anomalie", ar: "مؤشر الشذوذ" },
  "detail.behaviorBreakdownTitle": { fr: "Répartition des comportements", ar: "توزيع السلوكيات" },
  "detail.alertsHistoryTitle": { fr: "Historique des alertes", ar: "سجل التنبيهات" },
  "detail.noAlerts": {
    fr: "Aucune alerte envoyée pour ce cheval.",
    ar: "لم يتم إرسال أي تنبيه لهذا الحصان.",
  },
  "detail.noHistoryData": { fr: "Pas encore de données d'historique.", ar: "لا توجد بيانات تاريخية بعد." },
  "detail.noBehaviorData": {
    fr: "Pas encore de données de comportement.",
    ar: "لا توجد بيانات عن السلوك بعد.",
  },

  "form.newTitle": { fr: "Ajouter un cheval", ar: "إضافة حصان" },
  "form.newSubtitle": {
    fr: "Renseignez ses informations et l'identifiant capteur relié au service IA.",
    ar: "أدخل معلوماته ومعرف المستشعر المرتبط بخدمة الذكاء الاصطناعي.",
  },
  "form.editSubtitle": {
    fr: "Mettez à jour les informations du cheval.",
    ar: "حدّث معلومات الحصان.",
  },
  "form.name": { fr: "Nom du cheval", ar: "اسم الحصان" },
  "form.breed": { fr: "Race", ar: "السلالة" },
  "form.age": { fr: "Âge (années)", ar: "العمر (بالسنوات)" },
  "form.owner": { fr: "Propriétaire", ar: "المالك" },
  "form.photoUrl": { fr: "URL de la photo (optionnel)", ar: "رابط الصورة (اختياري)" },
  "form.sensorId": { fr: "Identifiant capteur", ar: "معرف المستشعر" },
  "form.sensorHelp": {
    fr: "Doit correspondre au horse_id utilisé par le simulateur / le service IA.",
    ar: "يجب أن يطابق horse_id المستخدم في المحاكي أو خدمة الذكاء الاصطناعي.",
  },
  "form.submitNew": { fr: "Ajouter le cheval", ar: "إضافة الحصان" },
  "form.submitEdit": { fr: "Enregistrer les modifications", ar: "حفظ التعديلات" },
  "form.saving": { fr: "Enregistrement…", ar: "جارٍ الحفظ…" },

  "settings.title": { fr: "Paramètres", ar: "الإعدادات" },
  "settings.subtitle": {
    fr: "Gérez vos informations et vos préférences de notification.",
    ar: "أدر معلوماتك وتفضيلات الإشعارات.",
  },
  "settings.profile": { fr: "Profil", ar: "الملف الشخصي" },
  "settings.email": { fr: "Email", ar: "البريد الإلكتروني" },
  "settings.fullName": { fr: "Nom complet", ar: "الاسم الكامل" },
  "settings.phone": { fr: "Téléphone (pour SMS)", ar: "الهاتف (لإرسال الرسائل النصية)" },
  "settings.notifications": { fr: "Notifications", ar: "الإشعارات" },
  "settings.notifEmail": { fr: "Alertes par email", ar: "تنبيهات عبر البريد الإلكتروني" },
  "settings.notifSms": {
    fr: "Alertes par SMS (cas d'alerte uniquement)",
    ar: "تنبيهات عبر الرسائل النصية (في حالة التنبيه فقط)",
  },
  "settings.save": { fr: "Enregistrer", ar: "حفظ" },
  "settings.saved": { fr: "Préférences enregistrées.", ar: "تم حفظ التفضيلات." },
} as const;

export type TranslationKey = keyof typeof DICTIONARY;

export default DICTIONARY;
