import { IndianLanguage } from './types';

export const APP_NAME = "KisanRaksha AI";
export const APP_TAGLINE = "Your Expert Crop Doctor";

export const LANGUAGES: IndianLanguage[] = [
  IndianLanguage.English,
  IndianLanguage.Hindi,
  IndianLanguage.Telugu,
  IndianLanguage.Tamil,
  IndianLanguage.Marathi,
  IndianLanguage.Kannada,
  IndianLanguage.Malayalam,
  IndianLanguage.Bengali,
  IndianLanguage.Gujarati,
  IndianLanguage.Punjabi,
  IndianLanguage.Odia,
  IndianLanguage.Assamese,
];

interface LanguageConfig {
  code: string; // BCP 47 language tag for Speech Recognition
  labels: {
    cropNameLabel: string;
    cropNamePlaceholder: string;
    symptomsLabel: string;
    symptomsPlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    submitButton: string;
    consultingButton: string;
    formTitle: string;
    voiceInput: string;
  };
  loginLabels: {
    welcomeTitle: string;
    welcomeSubtitle: string;
    instructionTitle: string;
    instructionStep1: string;
    instructionStep2: string;
    instructionStep3: string;
    mobileLabel: string;
    getOtpButton: string;
    verifyTitle: string;
    verifySubtitle: string;
    otpLabel: string;
    resendOtp: string;
    resendIn: string;
    loginButton: string;
    changeNumber: string;
  };
}

export const LANGUAGE_DATA: Record<IndianLanguage, LanguageConfig> = {
  [IndianLanguage.English]: {
    code: 'en-IN',
    labels: {
      cropNameLabel: "Crop Name",
      cropNamePlaceholder: "e.g., Rice, Cotton, Tomato",
      symptomsLabel: "Symptoms",
      symptomsPlaceholder: "e.g., Yellow leaves, spots, insects...",
      locationLabel: "Location",
      locationPlaceholder: "e.g., Guntur, Punjab",
      submitButton: "Get Diagnosis & Remedies",
      consultingButton: "Consulting Expert...",
      formTitle: "Describe Crop Issue",
      voiceInput: "Tap to Speak"
    },
    loginLabels: {
      welcomeTitle: "Welcome, Farmer!",
      welcomeSubtitle: "Enter your mobile number to access expert crop advice.",
      instructionTitle: "Login Instructions",
      instructionStep1: "Enter your 10-digit Mobile Number below.",
      instructionStep2: "Click 'Get OTP' and wait for the SMS.",
      instructionStep3: "Enter the 4-digit code to login.",
      mobileLabel: "Mobile Number",
      getOtpButton: "Get OTP",
      verifyTitle: "Verify OTP",
      verifySubtitle: "Enter the 4-digit code sent to",
      otpLabel: "One-Time Password",
      resendOtp: "Resend OTP",
      resendIn: "Resend in",
      loginButton: "Login Securely",
      changeNumber: "Change Mobile Number"
    }
  },
  [IndianLanguage.Hindi]: {
    code: 'hi-IN',
    labels: {
      cropNameLabel: "फसल का नाम",
      cropNamePlaceholder: "जैसे: गेहूं, धान, कपास",
      symptomsLabel: "लक्षण / बीमारी",
      symptomsPlaceholder: "जैसे: पत्ते पीले, कीड़े, धब्बे...",
      locationLabel: "स्थान / गाँव",
      locationPlaceholder: "जैसे: जयपुर, इंदौर",
      submitButton: "उपाय और दवा जानें",
      consultingButton: "जांच जारी है...",
      formTitle: "फसल की समस्या बताएं",
      voiceInput: "बोलने के लिए दबाएं"
    },
    loginLabels: {
      welcomeTitle: "किसान भाई का स्वागत है!",
      welcomeSubtitle: "फसल सलाह के लिए अपना मोबाइल नंबर दर्ज करें।",
      instructionTitle: "लॉगिन निर्देश",
      instructionStep1: "नीचे अपना 10 अंकों का मोबाइल नंबर दर्ज करें।",
      instructionStep2: "'Get OTP' पर क्लिक करें और SMS का इंतजार करें।",
      instructionStep3: "लॉग इन करने के लिए 4 अंकों का कोड दर्ज करें।",
      mobileLabel: "मोबाइल नंबर",
      getOtpButton: "ओटीपी (OTP) प्राप्त करें",
      verifyTitle: "ओटीपी सत्यापित करें",
      verifySubtitle: "इस नंबर पर भेजा गया कोड दर्ज करें",
      otpLabel: "वन-टाइम पासवर्ड (OTP)",
      resendOtp: "ओटीपी पुनः भेजें",
      resendIn: "पुनः भेजें",
      loginButton: "लॉगिन करें",
      changeNumber: "मोबाइल नंबर बदलें"
    }
  },
  [IndianLanguage.Telugu]: {
    code: 'te-IN',
    labels: {
      cropNameLabel: "పంట పేరు",
      cropNamePlaceholder: "ఉదా: వరి, పత్తి, మిరప",
      symptomsLabel: "లక్షణాలు / సమస్య",
      symptomsPlaceholder: "ఉదా: ఆకులు పసుపు రంగు, మచ్చలు...",
      locationLabel: "ప్రాంతం",
      locationPlaceholder: "ఉదా: గుంటూరు, వరంగల్",
      submitButton: "పరిష్కారం పొందండి",
      consultingButton: "పరిశీలిస్తోంది...",
      formTitle: "పంట సమస్యను వివరించండి",
      voiceInput: "మాట్లాడటానికి నొక్కండి"
    },
    loginLabels: {
      welcomeTitle: "రైతు సోదరులకు స్వాగతం!",
      welcomeSubtitle: "పంట సలహాల కోసం మీ మొబైల్ నంబర్‌ను నమోదు చేయండి.",
      instructionTitle: "లాగిన్ సూచనలు",
      instructionStep1: "క్రింద మీ 10 అంకెల మొబైల్ నంబర్‌ను నమోదు చేయండి.",
      instructionStep2: "'Get OTP' పై క్లిక్ చేసి SMS కోసం వేచి ఉండండి.",
      instructionStep3: "లాగిన్ చేయడానికి 4 అంకెల కోడ్‌ను నమోదు చేయండి.",
      mobileLabel: "మొబైల్ నంబర్",
      getOtpButton: "OTP పొందండి",
      verifyTitle: "OTP ని నిర్ధారించండి",
      verifySubtitle: "దీనికి పంపిన కోడ్‌ను నమోదు చేయండి",
      otpLabel: "వన్-టైమ్ పాస్‌వర్డ్ (OTP)",
      resendOtp: "OTP మళ్ళీ పంపండి",
      resendIn: "మళ్ళీ పంపండి",
      loginButton: "లాగిన్ అవ్వండి",
      changeNumber: "మొబైల్ నంబర్ మార్చండి"
    }
  },
  [IndianLanguage.Tamil]: {
    code: 'ta-IN',
    labels: {
      cropNameLabel: "பயிர் பெயர்",
      cropNamePlaceholder: "எ.கா: நெல், பருத்தி",
      symptomsLabel: "அறிகுறிகள்",
      symptomsPlaceholder: "எ.கா: மஞ்சள் இலைகள், பூச்சிகள்...",
      locationLabel: "இடம்",
      locationPlaceholder: "எ.கா: மதுரை, சேலம்",
      submitButton: "தீர்வு காணுங்கள்",
      consultingButton: "ஆய்வு செய்கிறது...",
      formTitle: "பயிர் பாதிப்பை விவரிக்கவும்",
      voiceInput: "பேச தட்டவும்"
    },
    loginLabels: {
      welcomeTitle: "விவசாயி நண்பரே வருக!",
      welcomeSubtitle: "பயிர் ஆலோசனை பெற உங்கள் மொபைல் எண்ணை உள்ளிடவும்.",
      instructionTitle: "உள்நுழைவு வழிமுறைகள்",
      instructionStep1: "கீழே உங்கள் 10 இலக்க மொபைல் எண்ணை உள்ளிடவும்.",
      instructionStep2: "'Get OTP' ஐக் கிளிக் செய்து SMS க்காக காத்திருக்கவும்.",
      instructionStep3: "உள்நுழைய 4 இலக்க குறியீட்டை உள்ளிடவும்.",
      mobileLabel: "மொபைல் எண்",
      getOtpButton: "OTP பெறவும்",
      verifyTitle: "OTP ஐ சரிபார்க்கவும்",
      verifySubtitle: "இதற்கு அனுப்பப்பட்ட குறியீட்டை உள்ளிடவும்",
      otpLabel: "ஒரு முறை கடவுச்சொல் (OTP)",
      resendOtp: "மீண்டும் அனுப்பவும்",
      resendIn: "மீண்டும் அனுப்ப",
      loginButton: "உள்நுழையவும்",
      changeNumber: "எண்ணை மாற்றவும்"
    }
  },
  [IndianLanguage.Marathi]: {
    code: 'mr-IN',
    labels: {
      cropNameLabel: "पिकाचे नाव",
      cropNamePlaceholder: "उदा: गहू, कापूस, सोयाबीन",
      symptomsLabel: "लक्षणे / रोग",
      symptomsPlaceholder: "उदा: पाने पिवळी पडणे, कीड...",
      locationLabel: "गावाचे नाव",
      locationPlaceholder: "उदा: नाशिक, पुणे",
      submitButton: "उपाय मिळवा",
      consultingButton: "तपासणी सुरू आहे...",
      formTitle: "पिकाच्या समस्येचे वर्णन करा",
      voiceInput: "बोलण्यासाठी दाबा"
    },
    loginLabels: {
      welcomeTitle: "शेतकरी मित्राचे स्वागत आहे!",
      welcomeSubtitle: "पीक सल्ल्यासाठी तुमचा मोबाईल नंबर टाका.",
      instructionTitle: "लॉगिन सूचना",
      instructionStep1: "खाली तुमचा 10 अंकी मोबाईल नंबर टाका.",
      instructionStep2: "'Get OTP' वर क्लिक करा आणि SMS ची वाट पहा.",
      instructionStep3: "लॉगिन करण्यासाठी 4 अंकी कोड टाका.",
      mobileLabel: "मोबाईल नंबर",
      getOtpButton: "OTP मिळवा",
      verifyTitle: "OTP सत्यापित करा",
      verifySubtitle: "यावर पाठवलेला कोड टाका",
      otpLabel: "वन-टाइम पासवर्ड (OTP)",
      resendOtp: "पुन्हा पाठवा",
      resendIn: "पुन्हा पाठवा",
      loginButton: "लॉगिन करा",
      changeNumber: "नंबर बदला"
    }
  },
  [IndianLanguage.Kannada]: {
    code: 'kn-IN',
    labels: {
      cropNameLabel: "ಬೆಳೆಯ ಹೆಸರು",
      cropNamePlaceholder: "ಉದಾ: ರಾಗಿ, ಭತ್ತ, ಅಡಿಕೆ",
      symptomsLabel: "ರೋಗಲಕ್ಷಣಗಳು",
      symptomsPlaceholder: "ಉದಾ: ಎಲೆಗಳು ಹಳದಿ, ಕೀಟಗಳು...",
      locationLabel: "ಸ್ಥಳ",
      locationPlaceholder: "ಉದಾ: ಮಂಡ್ಯ, ಹಾವೇರಿ",
      submitButton: "ಪರಿಹಾರ ಪಡೆಯಿರಿ",
      consultingButton: "ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...",
      formTitle: "ಬೆಳೆ ಸಮಸ್ಯೆಯನ್ನು ವಿವರಿಸಿ",
      voiceInput: "ಮಾತನಾಡಲು ಒತ್ತಿರಿ"
    },
    loginLabels: {
      welcomeTitle: "ರೈತ ಬಾಂಧವರಿಗೆ ಸ್ವಾಗತ!",
      welcomeSubtitle: "ಬೆಳೆ ಸಲಹೆಗಾಗಿ ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
      instructionTitle: "ಲಾಗಿನ್ ಸೂಚನೆಗಳು",
      instructionStep1: "ಕೆಳಗೆ ನಿಮ್ಮ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
      instructionStep2: "'Get OTP' ಕ್ಲಿಕ್ ಮಾಡಿ ಮತ್ತು SMS ಗಾಗಿ ನಿರೀಕ್ಷಿಸಿ.",
      instructionStep3: "ಲಾಗಿನ್ ಮಾಡಲು 4 ಅಂಕಿಯ ಕೋಡ್ ಅನ್ನು ನಮೂದಿಸಿ.",
      mobileLabel: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
      getOtpButton: "OTP ಪಡೆಯಿರಿ",
      verifyTitle: "OTP ಪರಿಶೀಲಿಸಿ",
      verifySubtitle: "ಇದಕ್ಕೆ ಕಳುಹಿಸಲಾದ ಕೋಡ್ ಅನ್ನು ನಮೂದಿಸಿ",
      otpLabel: "ಒನ್-ಟೈಮ್ ಪಾಸ್‌ವರ್ಡ್ (OTP)",
      resendOtp: "ಮರುಕಳುಹಿಸಿ",
      resendIn: "ಮರುಕಳುಹಿಸಿ",
      loginButton: "ಲಾಗಿನ್ ಮಾಡಿ",
      changeNumber: "ಸಂಖ್ಯೆಯನ್ನು ಬದಲಾಯಿಸಿ"
    }
  },
  [IndianLanguage.Malayalam]: {
    code: 'ml-IN',
    labels: {
      cropNameLabel: "വിളയുടെ പേര്",
      cropNamePlaceholder: "ഉദാ: നെല്ല്, തെങ്ങ്",
      symptomsLabel: "ലക്ഷണങ്ങൾ",
      symptomsPlaceholder: "ഉദാ: ഇല മഞ്ഞളിക്കൽ...",
      locationLabel: "സ്ഥലം",
      locationPlaceholder: "ഉദാ: പാലക്കാട്",
      submitButton: "പരിഹാരം കാണുക",
      consultingButton: "പരിശോധിക്കുന്നു...",
      formTitle: "വിളയുടെ പ്രശ്നം വിവരിക്കുക",
      voiceInput: "സംസാരിക്കാൻ ടാപ്പ് ചെയ്യുക"
    },
    loginLabels: {
      welcomeTitle: "കർഷക സുഹൃത്തിന് സ്വാഗതം!",
      welcomeSubtitle: "വിള ഉപദേശത്തിനായി നിങ്ങളുടെ മൊബൈൽ നമ്പർ നൽകുക.",
      instructionTitle: "ലോഗിൻ നിർദ്ദേശങ്ങൾ",
      instructionStep1: "താഴെ നിങ്ങളുടെ 10 അക്ക മൊബൈൽ നമ്പർ നൽകുക.",
      instructionStep2: "'Get OTP' ക്ലിക്ക് ചെയ്ത് SMS-നായി കാത്തിരിക്കുക.",
      instructionStep3: "ലോഗിൻ ചെയ്യാൻ 4 അക്ക കോഡ് നൽകുക.",
      mobileLabel: "മൊബൈൽ നമ്പർ",
      getOtpButton: "OTP നേടുക",
      verifyTitle: "OTP പരിശോധിക്കുക",
      verifySubtitle: "അയച്ച കോഡ് നൽകുക",
      otpLabel: "വൺ-ടൈം പാസ്‌വേഡ് (OTP)",
      resendOtp: "വീണ്ടും അയക്കുക",
      resendIn: "വീണ്ടും അയക്കുക",
      loginButton: "ലോഗിൻ ചെയ്യുക",
      changeNumber: "നമ്പർ മാറ്റുക"
    }
  },
  [IndianLanguage.Bengali]: {
    code: 'bn-IN',
    labels: {
      cropNameLabel: "ফসলের নাম",
      cropNamePlaceholder: "যেমন: ধান, পাট, আলু",
      symptomsLabel: "লক্ষণ",
      symptomsPlaceholder: "যেমন: পাতা হলুদ হওয়া, পোকা...",
      locationLabel: "স্থান",
      locationPlaceholder: "যেমন: বর্ধমান",
      submitButton: "সমাধান পান",
      consultingButton: "বিশ্লেষণ হচ্ছে...",
      formTitle: "ফসলের সমস্যা বলুন",
      voiceInput: "বলতে ট্যাপ করুন"
    },
    loginLabels: {
      welcomeTitle: "কৃষক বন্ধুকে স্বাগতম!",
      welcomeSubtitle: "ফসলের পরামর্শের জন্য আপনার মোবাইল নম্বর দিন।",
      instructionTitle: "লগইন নির্দেশাবলী",
      instructionStep1: "নিচে আপনার ১০ সংখ্যার মোবাইল নম্বর দিন।",
      instructionStep2: "'Get OTP' ক্লিক করুন এবং SMS এর জন্য অপেক্ষা করুন।",
      instructionStep3: "লগইন করতে ৪ সংখ্যার কোড দিন।",
      mobileLabel: "মোবাইল নম্বর",
      getOtpButton: "OTP পান",
      verifyTitle: "OTP যাচাই করুন",
      verifySubtitle: "এখানে পাঠানো কোডটি দিন",
      otpLabel: "ওয়ান-টাইম পাসওয়ার্ড (OTP)",
      resendOtp: "আবার পাঠান",
      resendIn: "আবার পাঠান",
      loginButton: "লগইন করুন",
      changeNumber: "নম্বর পরিবর্তন করুন"
    }
  },
  [IndianLanguage.Gujarati]: {
    code: 'gu-IN',
    labels: {
      cropNameLabel: "પાકનું નામ",
      cropNamePlaceholder: "દા.ત. કપાસ, મગફળી",
      symptomsLabel: "લક્ષણો",
      symptomsPlaceholder: "દા.ત. પાંદડા પીળા પડવા...",
      locationLabel: "સ્થળ",
      locationPlaceholder: "દા.ત. રાજકોટ",
      submitButton: "ઉપાય મેળવો",
      consultingButton: "ચકાસણી ચાલુ છે...",
      formTitle: "પાકની સમસ્યા જણાવો",
      voiceInput: "બોલવા માટે ટેપ કરો"
    },
    loginLabels: {
      welcomeTitle: "ખેડૂત મિત્રનું સ્વાગત છે!",
      welcomeSubtitle: "પાક સલાહ માટે તમારો મોબાઇલ નંબર દાખલ કરો.",
      instructionTitle: "લોગિન સૂચનાઓ",
      instructionStep1: "નીચે તમારો 10 અંકનો મોબાઇલ નંબર દાખલ કરો.",
      instructionStep2: "'Get OTP' પર ક્લિક કરો અને SMS ની રાહ જુઓ.",
      instructionStep3: "લોગિન કરવા માટે 4 અંકનો કોડ દાખલ કરો.",
      mobileLabel: "મોબાઇલ નંબર",
      getOtpButton: "OTP મેળવો",
      verifyTitle: "OTP ચકાસો",
      verifySubtitle: "અહીં મોકલેલ કોડ દાખલ કરો",
      otpLabel: "વન-ટાઇમ પાસવર્ડ (OTP)",
      resendOtp: "ફરીથી મોકલો",
      resendIn: "ફરીથી મોકલો",
      loginButton: "લોગિન કરો",
      changeNumber: "નંબર બદલો"
    }
  },
  [IndianLanguage.Punjabi]: {
    code: 'pa-IN',
    labels: {
      cropNameLabel: "ਫਸਲ ਦਾ ਨਾਮ",
      cropNamePlaceholder: "ਜਿਵੇਂ: ਕਣਕ, ਚੌਲ",
      symptomsLabel: "ਲੱਛਣ",
      symptomsPlaceholder: "ਜਿਵੇਂ: ਪੱਤੇ ਪੀਲੇ ਹੋਣਾ...",
      locationLabel: "ਸਥਾਨ",
      locationPlaceholder: "ਜਿਵੇਂ: ਬਠਿੰਡਾ",
      submitButton: "ਹੱਲ ਲੱਭੋ",
      consultingButton: "ਜਾਂਚ ਹੋ ਰਹੀ ਹੈ...",
      formTitle: "ਫਸਲ ਦੀ ਸਮੱਸਿਆ ਦੱਸੋ",
      voiceInput: "ਬੋਲਣ ਲਈ ਦਬਾਓ"
    },
    loginLabels: {
      welcomeTitle: "ਕਿਸਾਨ ਵੀਰ ਦਾ ਸੁਆਗਤ ਹੈ!",
      welcomeSubtitle: "ਫਸਲ ਸਲਾਹ ਲਈ ਆਪਣਾ ਮੋਬਾਈਲ ਨੰਬਰ ਭਰੋ।",
      instructionTitle: "ਲੌਗਇਨ ਹਦਾਇਤਾਂ",
      instructionStep1: "ਹੇਠਾਂ ਆਪਣਾ 10 ਅੰਕਾਂ ਦਾ ਮੋਬਾਈਲ ਨੰਬਰ ਭਰੋ।",
      instructionStep2: "'Get OTP' 'ਤੇ ਕਲਿੱਕ ਕਰੋ ਅਤੇ SMS ਦੀ ਉਡੀਕ ਕਰੋ।",
      instructionStep3: "ਲੌਗਇਨ ਕਰਨ ਲਈ 4 ਅੰਕਾਂ ਦਾ ਕੋਡ ਭਰੋ।",
      mobileLabel: "ਮੋਬਾਈਲ ਨੰਬਰ",
      getOtpButton: "OTP ਪ੍ਰਾਪਤ ਕਰੋ",
      verifyTitle: "OTP ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ",
      verifySubtitle: "ਇੱਥੇ ਭੇਜਿਆ ਕੋਡ ਭਰੋ",
      otpLabel: "ਵਨ-ਟਾਈਮ ਪਾਸਵਰਡ (OTP)",
      resendOtp: "ਦੁਬਾਰਾ ਭੇਜੋ",
      resendIn: "ਦੁਬਾਰਾ ਭੇਜੋ",
      loginButton: "ਲੌਗਇਨ ਕਰੋ",
      changeNumber: "ਨੰਬਰ ਬਦਲੋ"
    }
  },
  [IndianLanguage.Odia]: {
    code: 'or-IN',
    labels: {
      cropNameLabel: "ଫସଲର ନାମ",
      cropNamePlaceholder: "ଯଥା: ଧାନ, ମୁଗ",
      symptomsLabel: "ଲକ୍ଷଣ",
      symptomsPlaceholder: "ଯଥା: ପତ୍ର ହଳଦିଆ ପଡିବା...",
      locationLabel: "ସ୍ଥାନ",
      locationPlaceholder: "ଯଥା: କଟକ",
      submitButton: "ସମାଧାନ ପାଆନ୍ତୁ",
      consultingButton: "ଯାଞ୍ଚ ଚାଲିଛି...",
      formTitle: "ଫସଲ ସମସ୍ୟା ବର୍ଣ୍ଣନା କରନ୍ତୁ",
      voiceInput: "କହିବାକୁ ଟ୍ୟାପ୍ କରନ୍ତୁ"
    },
    loginLabels: {
      welcomeTitle: "କୃଷକ ବନ୍ଧୁଙ୍କୁ ସ୍ୱାଗତ!",
      welcomeSubtitle: "ଫସଲ ପରାମର୍ଶ ପାଇଁ ଆପଣଙ୍କ ମୋବାଇଲ୍ ନମ୍ବର ଦିଅନ୍ତୁ।",
      instructionTitle: "ଲଗଇନ୍ ନିର୍ଦ୍ଦେଶାବଳୀ",
      instructionStep1: "ତଳେ ଆପଣଙ୍କ ୧୦ ଅଙ୍କ ବିଶିଷ୍ଟ ମୋବାଇଲ୍ ନମ୍ବର ଦିଅନ୍ତୁ।",
      instructionStep2: "'Get OTP' କ୍ଲିକ କରନ୍ତୁ ଏବଂ SMS ପାଇଁ ଅପେକ୍ଷା କରନ୍ତୁ।",
      instructionStep3: "ଲଗଇନ୍ କରିବାକୁ ୪ ଅଙ୍କ ବିଶିଷ୍ଟ କୋଡ୍ ଦିଅନ୍ତୁ।",
      mobileLabel: "ମୋବାଇଲ୍ ନମ୍ବର",
      getOtpButton: "OTP ପାଆନ୍ତୁ",
      verifyTitle: "OTP ଯାଞ୍ଚ କରନ୍ତୁ",
      verifySubtitle: "ଏଠାରେ ପଠାଯାଇଥିବା କୋଡ୍ ଦିଅନ୍ତୁ",
      otpLabel: "ୱାନ୍-ଟାଇମ୍ ପାସୱାର୍ଡ (OTP)",
      resendOtp: "ପୁନଃ ପଠାନ୍ତୁ",
      resendIn: "ପୁନଃ ପଠାନ୍ତୁ",
      loginButton: "ଲଗଇନ୍ କରନ୍ତୁ",
      changeNumber: "ନମ୍ବର ପରିବର୍ତ୍ତନ"
    }
  },
  [IndianLanguage.Assamese]: {
    code: 'as-IN',
    labels: {
      cropNameLabel: "শস্যৰ নাম",
      cropNamePlaceholder: "উদাহৰণ: ধান, চাহ",
      symptomsLabel: "লক্ষণসমূহ",
      symptomsPlaceholder: "উদাহৰণ: পাত হালধীয়া হোৱা...",
      locationLabel: "স্থান",
      locationPlaceholder: "উদাহৰণ: যোৰহাট",
      submitButton: "সমাধান পাওক",
      consultingButton: "পৰীক্ষা কৰি থকা হৈছে...",
      formTitle: "শস্যৰ সমস্যা বৰ্ণনা কৰক",
      voiceInput: "কবলৈ টিপক"
    },
    loginLabels: {
      welcomeTitle: "কৃষক বন্ধুসকলক স্বাগতম!",
      welcomeSubtitle: "শস্যৰ পৰামৰ্শৰ বাবে আপোনাৰ মোবাইল নম্বৰ দিয়ক।",
      instructionTitle: "লগইন নিৰ্দেশনা",
      instructionStep1: "তলত আপোনাৰ ১০ অংকৰ মোবাইল নম্বৰ দিয়ক।",
      instructionStep2: "'Get OTP' ক্লিক কৰক আৰু SMS ৰ বাবে অপেক্ষা কৰক।",
      instructionStep3: "লগইন কৰিবলৈ ৪ অংকৰ কোড দিয়ক।",
      mobileLabel: "মোবাইল নম্বৰ",
      getOtpButton: "OTP পাওক",
      verifyTitle: "OTP পৰীক্ষা কৰক",
      verifySubtitle: "ইয়াত পঠোৱা কোডটো দিয়ক",
      otpLabel: "ৱান-টাইম পাছৱৰ্ড (OTP)",
      resendOtp: "পুনৰ পঠিয়াওক",
      resendIn: "পুনৰ পঠিয়াওক",
      loginButton: "লগইন কৰক",
      changeNumber: "নম্বৰ সলনি কৰক"
    }
  },
};