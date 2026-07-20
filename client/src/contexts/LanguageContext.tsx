import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ja";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANGUAGE_STORAGE_KEY = "unilune-language";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    // Load from localStorage or default to English
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return (stored === "ja" || stored === "en") ? stored : "en";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  };

  const t = (key: string): string => {
    const keys = key.split(".");
    let value: any = translations[language];
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    return typeof value === "string" ? value : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}

// Translation data
const translations = {
  en: {
    nav: {
      about: "ABOUT",
      philosophy: "PHILOSOPHY",
      services: "SERVICES",
      contact: "CONTACT",
      getInTouch: "Get in Touch",
    },
    hero: {
      title: "UNILUNE",
      subtitle: "Quiet Integrity. Clear Communication.",
      subtitle2: "Bridging Japan and Malaysia.",
      cta: "DISCOVER",
    },
    about: {
      title: "About Us",
      heading: "Bridging Markets with Quiet Precision",
      description: "UNILUNE is a boutique business consultancy connecting Japan and Malaysia. We specialize in market entry, localized branding, and cross-cultural communication for brands in beauty, fashion, D2C, and niche subcultures. Our approach is steady, precise, and rooted in deep cultural understanding.",
    },
    philosophy: {
      title: "Philosophy",
      heading: "We believe in doing business with integrity, clarity, and respect for cultural nuance.",
    },
    values: {
      title: "Our Values",
      quietIntegrity: "Quiet integrity",
      clearCommunication: "Clear communication",
      crossCultural: "Cross-cultural understanding",
      practicalExecution: "Practical execution",
      steadyPartnership: "Steady partnership",
    },
    services: {
      title: "Services",
      heading: "What We Do",
      consulting: {
        title: "Business Consulting",
        description: "Practical advisory for brands entering new markets.",
      },
      marketEntry: {
        title: "Market Entry Support",
        subtitle: "(Japan ⇔ Malaysia)",
        description: "Steady, culturally grounded support for expansion.",
      },
      marketing: {
        title: "Marketing & Branding",
        description: "Localized positioning and communication design.",
      },
      social: {
        title: "SNS / Social Media Management",
        description: "Content planning and daily operations tailored to each market.",
      },
    },
    strengths: {
      title: "Our Strengths",
      crossCultural: {
        title: "Cross-cultural insight",
        description: "Understanding Japanese and Malaysian business contexts.",
      },
      niche: {
        title: "Niche industry knowledge",
        description: "Beauty, fashion, D2C, and subculture markets.",
      },
      boutique: {
        title: "Boutique-style execution",
        description: "Agile, hands-on, precise.",
      },
      multilingual: {
        title: "Multilingual network",
        description: "Japanese / English / Malay support.",
      },
      calm: {
        title: "Calm and steady communication",
        description: "No exaggeration, just practical clarity.",
      },
    },
    target: {
      title: "Target Market",
      heading: "Who We Work With",
      japan: {
        title: "Japanese brands entering Malaysia",
        description: "SME, D2C, beauty, fashion, subculture.",
      },
      malaysia: {
        title: "Malaysian brands entering Japan",
        description: "Consumer goods, fashion, beauty, F&B.",
      },
      niche: {
        title: "Niche markets in both countries",
        description: "Cosplay, anime culture, supplements.",
      },
    },
    contact: {
      title: "Contact",
      heading: "Let's Start a Conversation",
      description: "Whether you're exploring new markets or refining your approach, we're here to help. Reach out to discuss how we can support your business.",
      company: {
        name: "Company Name",
        registration: "Registration No.",
        address: "Address",
        email: "Email",
      },
      form: {
        name: "Name",
        company: "Company",
        email: "Email",
        message: "Message",
        send: "SEND MESSAGE",
        sending: "SENDING...",
        required: "*",
        successMessage: "Thank you for your message! We'll get back to you soon.",
        errorMessage: "Failed to send message. Please try again.",
      },
    },
    footer: {
      rights: "All rights reserved.",
    },
  },
  ja: {
    nav: {
      about: "会社概要",
      philosophy: "理念",
      services: "サービス",
      contact: "お問い合わせ",
      getInTouch: "お問い合わせ",
    },
    hero: {
      title: "UNILUNE",
      subtitle: "誠実さと明確なコミュニケーション。",
      subtitle2: "日本とマレーシアをつなぐ。",
      cta: "詳しく見る",
    },
    about: {
      title: "会社概要",
      heading: "静かな精度で市場をつなぐ",
      description: "UNILUNEは、日本とマレーシアをつなぐブティック型ビジネスコンサルタンシーです。美容、ファッション、D2C、ニッチなサブカルチャー分野のブランドに向けて、市場参入、ローカライズされたブランディング、異文化コミュニケーションを専門としています。私たちのアプローチは着実で正確、そして深い文化理解に根ざしています。",
    },
    philosophy: {
      title: "理念",
      heading: "誠実さ、明確さ、文化的ニュアンスへの敬意を持ってビジネスを行うことを信じています。",
    },
    values: {
      title: "私たちの価値観",
      quietIntegrity: "静かな誠実さ",
      clearCommunication: "明確なコミュニケーション",
      crossCultural: "異文化理解",
      practicalExecution: "実践的な実行",
      steadyPartnership: "着実なパートナーシップ",
    },
    services: {
      title: "サービス",
      heading: "私たちができること",
      consulting: {
        title: "ビジネスコンサルティング",
        description: "新市場参入ブランドへの実践的アドバイザリー。",
      },
      marketEntry: {
        title: "市場参入支援",
        subtitle: "（日本 ⇔ マレーシア）",
        description: "着実で文化に根ざした拡大支援。",
      },
      marketing: {
        title: "マーケティング＆ブランディング",
        description: "ローカライズされたポジショニングとコミュニケーションデザイン。",
      },
      social: {
        title: "SNS / ソーシャルメディア運用",
        description: "各市場に合わせたコンテンツ企画と日常運用。",
      },
    },
    strengths: {
      title: "私たちの強み",
      crossCultural: {
        title: "異文化インサイト",
        description: "日本とマレーシアのビジネス文脈を理解。",
      },
      niche: {
        title: "ニッチ業界の知識",
        description: "美容、ファッション、D2C、サブカルチャー市場。",
      },
      boutique: {
        title: "ブティック型の実行",
        description: "機敏で実践的、正確。",
      },
      multilingual: {
        title: "多言語ネットワーク",
        description: "日本語 / 英語 / マレー語対応。",
      },
      calm: {
        title: "落ち着いた着実なコミュニケーション",
        description: "誇張なし、実践的な明確さのみ。",
      },
    },
    target: {
      title: "ターゲット市場",
      heading: "私たちが協働する相手",
      japan: {
        title: "マレーシアに進出する日本ブランド",
        description: "中小企業、D2C、美容、ファッション、サブカルチャー。",
      },
      malaysia: {
        title: "日本に進出するマレーシアブランド",
        description: "消費財、ファッション、美容、飲食。",
      },
      niche: {
        title: "両国のニッチ市場",
        description: "コスプレ、アニメ文化、サプリメント。",
      },
    },
    contact: {
      title: "お問い合わせ",
      heading: "まずは会話から始めましょう",
      description: "新しい市場を探索している場合でも、アプローチを洗練させている場合でも、私たちがお手伝いします。ビジネスをどのようにサポートできるか、お気軽にご相談ください。",
      company: {
        name: "会社名",
        registration: "登録番号",
        address: "住所",
        email: "メール",
      },
      form: {
        name: "お名前",
        company: "会社名",
        email: "メールアドレス",
        message: "メッセージ",
        send: "送信する",
        sending: "送信中...",
        required: "※",
        successMessage: "お問い合わせありがとうございます。折り返しご連絡いたします。",
        errorMessage: "送信に失敗しました。もう一度お試しください。",
      },
    },
    footer: {
      rights: "All rights reserved.",
    },
  },
};
