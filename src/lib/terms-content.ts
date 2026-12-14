/**
 * Terms & Conditions text in English and Hindi.
 * The English text is the original; the Hindi is a translation for readers' convenience.
 */

type Bi = { en: string; hi: string };

export type TermsClause = {
  num: string;
  text: Bi;
  list?: { en: string[]; hi: string[] };
  link?: { href: string; after: Bi };
};

export type TermsSection = {
  id: string;
  number: string;
  title: Bi;
  intro?: Bi;
  clauses: TermsClause[];
};

export const termsSections: TermsSection[] = [
  {
    id: "section-1",
    number: "1",
    title: { en: "Terms and conditions of use", hi: "उपयोग के नियम एवं शर्तें" },
    intro: {
      en: "These terms and conditions shall govern your use of our website.",
      hi: "ये नियम एवं शर्तें हमारी वेबसाइट के आपके उपयोग पर लागू होंगी।",
    },
    clauses: [
      {
        num: "1.1.",
        text: {
          en: "By using our website, you accept these terms and conditions in full; accordingly, if you disagree with these terms and conditions or any part of these terms and conditions, you must not use our website.",
          hi: "हमारी वेबसाइट का उपयोग करके आप इन नियमों एवं शर्तों को पूर्ण रूप से स्वीकार करते हैं; अतः यदि आप इन नियमों एवं शर्तों या इनके किसी भी भाग से असहमत हैं, तो आप हमारी वेबसाइट का उपयोग न करें।",
        },
      },
      {
        num: "1.2.",
        text: {
          en: "If you register with our website, submit any material to our website or use any of our website services, we will ask you to express agree to these terms and conditions.",
          hi: "यदि आप हमारी वेबसाइट पर पंजीकरण करते हैं, कोई सामग्री जमा करते हैं या हमारी किसी वेबसाइट सेवा का उपयोग करते हैं, तो हम आपसे इन नियमों एवं शर्तों पर स्पष्ट सहमति माँगेंगे।",
        },
      },
      {
        num: "1.3.",
        text: {
          en: "You must be at least 18 years of age to use our website; By using our website or agreeing to these terms and conditions, you warrant and represent to us that you are at least 18 years of age.",
          hi: "हमारी वेबसाइट का उपयोग करने के लिए आपकी आयु कम से कम 18 वर्ष होनी चाहिए; वेबसाइट का उपयोग करके या इन नियमों एवं शर्तों से सहमत होकर आप हमें आश्वस्त करते हैं कि आपकी आयु कम से कम 18 वर्ष है।",
        },
      },
      {
        num: "1.4.",
        text: {
          en: "Our website uses cookies; By using our website or agreeing to these terms and conditions, you consent to our use of cookies in accordance with the terms of our privacy and cookies policy.",
          hi: "हमारी वेबसाइट कुकीज़ का उपयोग करती है; वेबसाइट का उपयोग करके या इन नियमों एवं शर्तों से सहमत होकर आप हमारी गोपनीयता एवं कुकी नीति के अनुसार कुकीज़ के उपयोग की सहमति देते हैं।",
        },
      },
    ],
  },
  {
    id: "section-2",
    number: "2",
    title: { en: "License to use the website", hi: "वेबसाइट उपयोग की अनुमति" },
    clauses: [
      {
        num: "2.1.",
        text: { en: "You may:", hi: "आप:" },
        list: {
          en: [
            "(a) view pages from our website in a web browser;",
            "(b) download pages from our website for caching in a web browser;",
            "(c) print pages from our website;",
            "(d) stream audio and video files from our website; and",
            "(e) use our website services by means of a web browser, subject to the other provisions of these terms and conditions.",
          ],
          hi: [
            "(क) वेब ब्राउज़र में हमारी वेबसाइट के पेज देख सकते हैं;",
            "(ख) वेब ब्राउज़र में कैशिंग के लिए हमारी वेबसाइट के पेज डाउनलोड कर सकते हैं;",
            "(ग) हमारी वेबसाइट के पेज प्रिंट कर सकते हैं;",
            "(घ) हमारी वेबसाइट से ऑडियो एवं वीडियो फ़ाइलें स्ट्रीम कर सकते हैं; तथा",
            "(ङ) इन नियमों एवं शर्तों के अन्य प्रावधानों के अधीन, वेब ब्राउज़र के माध्यम से हमारी वेबसाइट सेवाओं का उपयोग कर सकते हैं।",
          ],
        },
      },
      {
        num: "2.2.",
        text: {
          en: "Except as expressly permitted by the provisions of these terms and conditions, you must not download any material from our website or save any such material to your computer.",
          hi: "इन नियमों एवं शर्तों में स्पष्ट रूप से दी गई अनुमति के अतिरिक्त, आप हमारी वेबसाइट से कोई सामग्री डाउनलोड नहीं करेंगे और न ही उसे अपने कंप्यूटर में सहेजेंगे।",
        },
      },
      {
        num: "2.3.",
        text: {
          en: "You may only use our website for information, offering the donation to Mahavir Mandir, submitting the fees for rituals provided by Mahavir Mandir, purchasing Prasad of Shri Hanumanji, booking for philanthropic facilities given by The Trust and you must not use our website for any other purposes.",
          hi: "आप हमारी वेबसाइट का उपयोग केवल जानकारी प्राप्त करने, महावीर मन्दिर को दान देने, महावीर मन्दिर द्वारा कराए जाने वाले अनुष्ठानों का शुल्क जमा करने, श्री हनुमानजी का प्रसाद खरीदने तथा न्यास द्वारा दी जाने वाली परोपकारी सुविधाओं की बुकिंग के लिए कर सकते हैं; किसी अन्य उद्देश्य के लिए नहीं।",
        },
      },
      {
        num: "2.4.",
        text: {
          en: "Except as expressly permitted by these terms and conditions, you must not edit or otherwise modify any material on our website.",
          hi: "इन नियमों एवं शर्तों में स्पष्ट अनुमति के अतिरिक्त, आप हमारी वेबसाइट की किसी भी सामग्री को सम्पादित या परिवर्तित नहीं करेंगे।",
        },
      },
      {
        num: "2.5.",
        text: {
          en: "Unless you own or control the relevant rights in the material, you must not:",
          hi: "जब तक सम्बन्धित सामग्री के अधिकार आपके स्वामित्व या नियन्त्रण में न हों, आप:",
        },
        list: {
          en: [
            "(a) republish material from our website (including republication on another website);",
            "(b) sell, rent or sub-license material from our website;",
            "(c) show any material from our website in public;",
            "(d) exploit material from our website for a commercial purpose; or",
            "(e) redistribute material from our website.",
          ],
          hi: [
            "(क) हमारी वेबसाइट की सामग्री को पुनः प्रकाशित नहीं करेंगे (किसी अन्य वेबसाइट पर प्रकाशन सहित);",
            "(ख) हमारी वेबसाइट की सामग्री को बेचेंगे, किराये पर देंगे या उप-लाइसेंस नहीं देंगे;",
            "(ग) हमारी वेबसाइट की कोई सामग्री सार्वजनिक रूप से प्रदर्शित नहीं करेंगे;",
            "(घ) हमारी वेबसाइट की सामग्री का व्यावसायिक उपयोग नहीं करेंगे; या",
            "(ङ) हमारी वेबसाइट की सामग्री का पुनर्वितरण नहीं करेंगे।",
          ],
        },
      },
      {
        num: "2.6.",
        text: {
          en: "We reserve the right to restrict access to areas of our website, or indeed our entire website, at our discretion; you must not circumvent or bypass, or attempt to circumvent or bypass, any access restriction measures on our website.",
          hi: "हम अपने विवेक से वेबसाइट के किसी भाग या पूरी वेबसाइट तक पहुँच सीमित करने का अधिकार रखते हैं; आप हमारी वेबसाइट पर लगाए गए किसी भी पहुँच प्रतिबन्ध को दरकिनार नहीं करेंगे और न ही ऐसा प्रयास करेंगे।",
        },
      },
    ],
  },
  {
    id: "section-3",
    number: "3",
    title: { en: "Acceptable use", hi: "स्वीकार्य उपयोग" },
    clauses: [
      {
        num: "3.1.",
        text: { en: "You must not:", hi: "आप:" },
        list: {
          en: [
            "(a) use our website in any way or take any action that causes, or may cause, damage to the website or impairment of the performance, availability or accessibility of the website;",
            "(b) use our website in any way that is unlawful, illegal, fraudulent or harmful, or in connection with any unlawful, illegal, fraudulent or harmful purpose or activity;",
            "(c) use our website to copy, store, host, transmit, send, use, publish or distribute any material which consists of (or is linked to) any spyware, computer virus, Trojan horse, worm, keystroke logger, rootkit or other malicious computer software;",
            "(d) conduct any systematic or automated data collection activities (including scraping, data mining, data extraction and data harvesting) on or in relation to our website without our express written consent;",
            "(e) access or otherwise interact with our website using any robot, spider or other automated means, except for the purpose of search engine indexing;",
            "(f) violate the directives set out in the robots.txt file for our website; or",
            "(g) use data collected from our website for any direct marketing activity (including email marketing, SMS marketing, telemarketing and direct mailing).",
          ],
          hi: [
            "(क) वेबसाइट का ऐसा कोई उपयोग या कार्य नहीं करेंगे जिससे वेबसाइट को हानि हो या उसकी कार्यक्षमता, उपलब्धता अथवा सुगमता प्रभावित हो या हो सकती हो;",
            "(ख) वेबसाइट का कोई अवैध, गैरकानूनी, धोखाधड़ीपूर्ण या हानिकारक उपयोग नहीं करेंगे, न ही ऐसे किसी उद्देश्य या गतिविधि के सम्बन्ध में;",
            "(ग) वेबसाइट का उपयोग किसी स्पाइवेयर, कंप्यूटर वायरस, ट्रोजन हॉर्स, वर्म, कीस्ट्रोक लॉगर, रूटकिट या अन्य दुर्भावनापूर्ण सॉफ़्टवेयर वाली (या उससे जुड़ी) सामग्री की प्रतिलिपि, भण्डारण, होस्टिंग, प्रेषण, उपयोग, प्रकाशन या वितरण के लिए नहीं करेंगे;",
            "(घ) हमारी स्पष्ट लिखित सहमति के बिना वेबसाइट पर या उससे सम्बन्धित कोई व्यवस्थित या स्वचालित डेटा संग्रह (स्क्रेपिंग, डेटा माइनिंग, डेटा निष्कर्षण एवं डेटा हार्वेस्टिंग सहित) नहीं करेंगे;",
            "(ङ) सर्च इंजन इंडेक्सिंग के अतिरिक्त, किसी रोबोट, स्पाइडर या अन्य स्वचालित साधन से वेबसाइट तक पहुँच या उससे संवाद नहीं करेंगे;",
            "(च) हमारी वेबसाइट की robots.txt फ़ाइल में दिए निर्देशों का उल्लंघन नहीं करेंगे; या",
            "(छ) वेबसाइट से एकत्रित डेटा का उपयोग किसी प्रत्यक्ष विपणन (ईमेल, एसएमएस, टेलीमार्केटिंग एवं डाक विपणन सहित) के लिए नहीं करेंगे।",
          ],
        },
      },
      {
        num: "3.2.",
        text: {
          en: "You must not use data collected from our website to contact individuals, companies or other persons or entities.",
          hi: "आप हमारी वेबसाइट से एकत्रित डेटा का उपयोग किसी व्यक्ति, कम्पनी या अन्य संस्था से सम्पर्क करने के लिए नहीं करेंगे।",
        },
      },
      {
        num: "3.3.",
        text: {
          en: "You must ensure that all the information you supply to us through our website, or in relation to our website, is true, accurate, current, complete and non-misleading.",
          hi: "आप सुनिश्चित करेंगे कि वेबसाइट के माध्यम से या उसके सम्बन्ध में आपके द्वारा दी गई सभी जानकारी सत्य, सटीक, अद्यतन, पूर्ण एवं भ्रामक न हो।",
        },
      },
      {
        num: "3.4.",
        text: { en: "You are provided to do:", hi: "आपको निम्नलिखित की अनुमति है:" },
        list: {
          en: [
            "(a) You may place a link or embed of any page of our website on your website, blog and social media pages, subject to the conditions being relevant to the context on your page. You may not embed the URL of our website on your page in a way that may be offensive to readers, may contain obscene or provocative material around it, or may advertise an illegal product, such as Viagra, alcohol, etc.",
            "(b) You can put up to 100 words from our page on your website as a quote, but there you have to provide the active URL of our page.",
          ],
          hi: [
            "(क) आप अपनी वेबसाइट, ब्लॉग और सोशल मीडिया पेजों पर हमारी वेबसाइट के किसी भी पेज का लिंक या एम्बेड लगा सकते हैं, बशर्ते वह आपके पेज के सन्दर्भ में प्रासंगिक हो। आप हमारी वेबसाइट का URL ऐसे स्थान पर नहीं लगाएँगे जो पाठकों को आपत्तिजनक लगे, जिसके आसपास अश्लील या उत्तेजक सामग्री हो, या जहाँ किसी अवैध उत्पाद (जैसे वियाग्रा, शराब आदि) का विज्ञापन हो।",
            "(ख) आप हमारे पेज से अधिकतम 100 शब्द उद्धरण के रूप में अपनी वेबसाइट पर लगा सकते हैं, किन्तु वहाँ हमारे पेज का सक्रिय URL देना आवश्यक होगा।",
          ],
        },
      },
    ],
  },
  {
    id: "section-4",
    number: "4",
    title: { en: "Registration and accounts", hi: "पंजीकरण एवं खाते" },
    clauses: [
      {
        num: "4.1.",
        text: {
          en: "You may register for an account with our website by completing and submitting the account registration form on our website, and clicking on the verification link in the email that the website will send to you.",
          hi: "आप वेबसाइट पर खाता पंजीकरण फ़ॉर्म भरकर जमा करने और वेबसाइट द्वारा भेजे गए ईमेल में सत्यापन लिंक पर क्लिक करके खाता बना सकते हैं।",
        },
      },
      {
        num: "4.2.",
        text: {
          en: "You must not allow any other person to use your account to access the website.",
          hi: "आप किसी अन्य व्यक्ति को अपने खाते से वेबसाइट का उपयोग करने की अनुमति नहीं देंगे।",
        },
      },
      {
        num: "4.3.",
        text: {
          en: "You must notify us in writing immediately if you become aware of any unauthorized use of your account.",
          hi: "अपने खाते के किसी अनधिकृत उपयोग की जानकारी मिलते ही आप हमें तुरन्त लिखित रूप में सूचित करेंगे।",
        },
      },
      {
        num: "4.4.",
        text: {
          en: "You must not use any other person's account to access the website, unless you have that person's express permission to do so.",
          hi: "किसी अन्य व्यक्ति की स्पष्ट अनुमति के बिना आप उसके खाते से वेबसाइट का उपयोग नहीं करेंगे।",
        },
      },
    ],
  },
  {
    id: "section-5",
    number: "5",
    title: { en: "User login details", hi: "उपयोगकर्ता लॉगिन विवरण" },
    clauses: [
      {
        num: "5.1.",
        text: {
          en: "If you register for an account with our website, we will provide you with a user ID and password.",
          hi: "यदि आप हमारी वेबसाइट पर खाता बनाते हैं, तो हम आपको एक यूज़र आईडी और पासवर्ड देंगे।",
        },
      },
      {
        num: "5.2.",
        text: {
          en: "Your user ID must not be liable to mislead; you must not use your account or user ID for or in connection with the impersonation of any person.",
          hi: "आपकी यूज़र आईडी भ्रामक नहीं होनी चाहिए; आप अपने खाते या यूज़र आईडी का उपयोग किसी अन्य व्यक्ति का रूप धारण करने के लिए नहीं करेंगे।",
        },
      },
      {
        num: "5.3.",
        text: { en: "You must keep your password confidential.", hi: "आप अपना पासवर्ड गोपनीय रखेंगे।" },
      },
      {
        num: "5.4.",
        text: {
          en: "You must notify us in writing immediately if you become aware of any disclosure of your password.",
          hi: "पासवर्ड उजागर होने की जानकारी मिलते ही आप हमें तुरन्त लिखित रूप में सूचित करेंगे।",
        },
      },
      {
        num: "5.5.",
        text: {
          en: "You are responsible for any activity on our website arising out of any failure to keep your password confidential, and may be held liable for any losses arising out of such a failure.",
          hi: "पासवर्ड गोपनीय न रखने के कारण वेबसाइट पर होने वाली किसी भी गतिविधि के लिए आप उत्तरदायी होंगे, और इससे होने वाली किसी भी हानि के लिए आपको उत्तरदायी ठहराया जा सकता है।",
        },
      },
    ],
  },
  {
    id: "section-6",
    number: "6",
    title: { en: "Cancellation and suspension of account", hi: "खाता रद्द एवं निलम्बित करना" },
    clauses: [
      {
        num: "6.1.",
        text: {
          en: "We may: (a) suspend your account; (b) cancel your account; and/or (c) edit your account details, at any time in our sole discretion without notice or explanation.",
          hi: "हम अपने पूर्ण विवेक से, बिना सूचना या स्पष्टीकरण के, किसी भी समय: (क) आपका खाता निलम्बित कर सकते हैं; (ख) आपका खाता रद्द कर सकते हैं; और/या (ग) आपके खाते का विवरण बदल सकते हैं।",
        },
      },
      {
        num: "6.2.",
        text: {
          en: "You may cancel your account on our website using your account control panel on the website.",
          hi: "आप वेबसाइट पर अपने खाते के नियन्त्रण पैनल से अपना खाता रद्द कर सकते हैं।",
        },
      },
    ],
  },
  {
    id: "section-7",
    number: "7",
    title: { en: "Your content: license", hi: "आपकी सामग्री: अनुमति" },
    clauses: [
      {
        num: "7.1.",
        text: {
          en: 'In these terms and conditions, "your content" means all works and materials (including text, graphics, images, audio material, video material, audio-visual material, scripts, software and files) that you submit to us or our website for storage or publication on, processing by, or transmission via, our website.',
          hi: "इन नियमों एवं शर्तों में \"आपकी सामग्री\" का अर्थ वे सभी रचनाएँ और सामग्री (पाठ, ग्राफ़िक्स, चित्र, ऑडियो, वीडियो, दृश्य-श्रव्य सामग्री, स्क्रिप्ट, सॉफ़्टवेयर एवं फ़ाइलें सहित) हैं, जो आप हमारी वेबसाइट पर भण्डारण, प्रकाशन, प्रसंस्करण या प्रेषण के लिए हमें या वेबसाइट को देते हैं।",
        },
      },
      {
        num: "7.2.",
        text: {
          en: "You grant to us a worldwide, irrevocable, non-exclusive, royalty-free license to reproduce, store and publish your content on and in relation to this website and any successor website.",
          hi: "आप हमें इस वेबसाइट और किसी भी उत्तरवर्ती वेबसाइट पर एवं उनके सम्बन्ध में अपनी सामग्री को पुनः प्रस्तुत, संग्रहीत और प्रकाशित करने का विश्वव्यापी, अपरिवर्तनीय, गैर-अनन्य, रॉयल्टी-मुक्त लाइसेंस देते हैं।",
        },
      },
      {
        num: "7.3.",
        text: {
          en: "You hereby waive all your moral rights in your content to the maximum extent permitted by applicable law; and you warrant and represent that all other moral rights in your content have been waived to the maximum extent permitted by applicable law.",
          hi: "लागू कानून द्वारा अनुमत अधिकतम सीमा तक आप अपनी सामग्री पर अपने सभी नैतिक अधिकारों का त्याग करते हैं; और आश्वस्त करते हैं कि आपकी सामग्री पर अन्य सभी नैतिक अधिकारों का भी उसी सीमा तक त्याग कर दिया गया है।",
        },
      },
      {
        num: "7.4.",
        text: {
          en: "You may edit your content to the extent permitted using the editing functionality made available on our website.",
          hi: "आप वेबसाइट पर उपलब्ध सम्पादन सुविधा से, अनुमत सीमा तक, अपनी सामग्री सम्पादित कर सकते हैं।",
        },
      },
      {
        num: "7.5.",
        text: {
          en: "Without prejudice to our other rights under these terms and conditions, if you breach any provision of these terms and conditions in any way, or if we reasonably suspect that you have breached these terms and conditions in any way, we may delete, unpublish or edit any or all of your content.",
          hi: "इन नियमों एवं शर्तों के अन्तर्गत हमारे अन्य अधिकारों पर प्रभाव डाले बिना, यदि आप किसी प्रावधान का उल्लंघन करते हैं या हमें उचित रूप से ऐसा सन्देह होता है, तो हम आपकी कुछ या सभी सामग्री हटा सकते हैं, अप्रकाशित कर सकते हैं या सम्पादित कर सकते हैं।",
        },
      },
    ],
  },
  {
    id: "section-8",
    number: "8",
    title: { en: "Your content: rules", hi: "आपकी सामग्री: नियम" },
    clauses: [
      {
        num: "8.1.",
        text: {
          en: "You warrant and represent that your content will comply with these terms and conditions.",
          hi: "आप आश्वस्त करते हैं कि आपकी सामग्री इन नियमों एवं शर्तों का पालन करेगी।",
        },
      },
      {
        num: "8.2.",
        text: {
          en: "Your content must not be illegal or unlawful, must not infringe any person's legal rights, and must not be capable of giving rise to legal action against any person.",
          hi: "आपकी सामग्री अवैध या गैरकानूनी नहीं होनी चाहिए, किसी व्यक्ति के कानूनी अधिकारों का उल्लंघन नहीं करनी चाहिए, और किसी व्यक्ति के विरुद्ध कानूनी कार्यवाही का कारण नहीं बननी चाहिए।",
        },
      },
      {
        num: "8.3.",
        text: {
          en: "Your content must not: (a) be libelous or maliciously false; (b) be obscene or indecent; (c) infringe any copyright, moral right, database right, trade mark right, design right, right in passing off, or other intellectual property right; (d) infringe any right of confidence, right of privacy or right under data protection legislation; (e) constitute negligent advice or contain any negligent statement; (f) constitute an incitement to commit a crime; (g) be in contempt of any court, or in breach of any court order; (h) be in breach of racial or religious hatred or discrimination legislation; (i) be blasphemous; (j) be in breach of official secrets legislation; (k) be in breach of any contractual obligation owed to any person; (l) depict violence in an explicit, graphic or gratuitous manner; (m) be pornographic, lewd, suggestive or sexually explicit; (n) be untrue, false, inaccurate or misleading; (o) consist of or contain any instructions, advice or other information which may be acted upon and could, if acted upon, cause illness, injury or death, or any other loss or damage; (p) constitute spam; (q) be offensive, deceptive, fraudulent, threatening, abusive, harassing, anti-social, menacing, hateful, discriminatory or inflammatory; or (r) cause annoyance, inconvenience or unnecessary anxiety to any person.",
          hi: "आपकी सामग्री: (क) मानहानिकारक या दुर्भावनापूर्ण रूप से असत्य नहीं होगी; (ख) अश्लील या अभद्र नहीं होगी; (ग) किसी कॉपीराइट, नैतिक अधिकार, डेटाबेस अधिकार, ट्रेडमार्क, डिज़ाइन अधिकार, पासिंग-ऑफ़ अधिकार या अन्य बौद्धिक सम्पदा अधिकार का उल्लंघन नहीं करेगी; (घ) गोपनीयता, निजता या डेटा संरक्षण कानून के अन्तर्गत किसी अधिकार का उल्लंघन नहीं करेगी; (ङ) लापरवाहीपूर्ण सलाह या कथन नहीं होगी; (च) अपराध के लिए उकसाने वाली नहीं होगी; (छ) किसी न्यायालय की अवमानना या न्यायालय आदेश का उल्लंघन नहीं करेगी; (ज) नस्लीय या धार्मिक घृणा अथवा भेदभाव सम्बन्धी कानून का उल्लंघन नहीं करेगी; (झ) ईशनिन्दापूर्ण नहीं होगी; (ञ) शासकीय गोपनीयता कानून का उल्लंघन नहीं करेगी; (ट) किसी व्यक्ति के प्रति किसी संविदात्मक दायित्व का उल्लंघन नहीं करेगी; (ठ) हिंसा का स्पष्ट, वीभत्स या अनावश्यक चित्रण नहीं करेगी; (ड) अश्लील, कामुक या यौन रूप से स्पष्ट नहीं होगी; (ढ) असत्य, गलत, अशुद्ध या भ्रामक नहीं होगी; (ण) ऐसे निर्देश, सलाह या जानकारी नहीं देगी जिन पर अमल करने से बीमारी, चोट, मृत्यु या कोई अन्य हानि हो सकती हो; (त) स्पैम नहीं होगी; (थ) आपत्तिजनक, कपटपूर्ण, धोखाधड़ीपूर्ण, धमकीपूर्ण, अपमानजनक, उत्पीड़क, समाज-विरोधी, भयावह, घृणास्पद, भेदभावपूर्ण या भड़काऊ नहीं होगी; या (द) किसी व्यक्ति को परेशानी, असुविधा या अनावश्यक चिन्ता नहीं देगी।",
        },
      },
    ],
  },
  {
    id: "section-9",
    number: "9",
    title: { en: "Limited warranties", hi: "सीमित आश्वासन" },
    clauses: [
      {
        num: "9.1.",
        text: {
          en: "We do not warrant or represent: (a) the completeness or accuracy of the information published on our website; (b) that the material on the website is up to date; or (c) that the website or any service on the website will remain available.",
          hi: "हम यह आश्वासन नहीं देते कि: (क) वेबसाइट पर प्रकाशित जानकारी पूर्ण या सटीक है; (ख) वेबसाइट की सामग्री अद्यतन है; या (ग) वेबसाइट या उसकी कोई सेवा उपलब्ध बनी रहेगी।",
        },
      },
      {
        num: "9.2.",
        text: {
          en: "We reserve the right to discontinue or alter any or all of our website services, and to stop publishing our website, at any time in our sole discretion without notice or explanation; and save to the extent expressly provided otherwise in these terms and conditions, you will not be entitled to any compensation or other payment upon the discontinuance or alteration of any website services, or if we stop publishing the website.",
          hi: "हम अपने पूर्ण विवेक से, बिना सूचना या स्पष्टीकरण के, किसी भी समय अपनी कुछ या सभी वेबसाइट सेवाएँ बन्द करने या बदलने, तथा वेबसाइट का प्रकाशन रोकने का अधिकार रखते हैं; इन नियमों एवं शर्तों में स्पष्ट रूप से अन्यथा उल्लिखित को छोड़कर, ऐसा होने पर आप किसी क्षतिपूर्ति या भुगतान के हकदार नहीं होंगे।",
        },
      },
      {
        num: "9.3.",
        text: {
          en: "To the maximum extent permitted by applicable law, we exclude all representations and warranties relating to the subject matter of these terms and conditions, our website and the use of our website.",
          hi: "लागू कानून द्वारा अनुमत अधिकतम सीमा तक, हम इन नियमों एवं शर्तों की विषय-वस्तु, अपनी वेबसाइट और उसके उपयोग से सम्बन्धित सभी अभिवेदनों और आश्वासनों को अपवर्जित करते हैं।",
        },
      },
    ],
  },
  {
    id: "section-10",
    number: "10",
    title: { en: "Breaches of these terms and conditions", hi: "नियमों एवं शर्तों का उल्लंघन" },
    clauses: [
      {
        num: "10.1.",
        text: {
          en: "Without prejudice to our other rights under these terms and conditions, if you breach these terms and conditions in any way, or if we reasonably suspect that you have breached these terms and conditions in any way, we may: (a) send you one or more formal warnings; (b) temporarily suspend your access to our website; (c) permanently prohibit you from accessing our website; (d) block computers using your IP address from accessing our website; (e) contact any or all of your internet service providers and request that they block your access to our website; (f) commence legal action against you, whether for breach of contract or otherwise; and/or (g) suspend or delete your account on our website.",
          hi: "इन नियमों एवं शर्तों के अन्तर्गत हमारे अन्य अधिकारों पर प्रभाव डाले बिना, यदि आप इनका किसी भी प्रकार उल्लंघन करते हैं या हमें उचित रूप से ऐसा सन्देह होता है, तो हम: (क) आपको एक या अधिक औपचारिक चेतावनी भेज सकते हैं; (ख) वेबसाइट तक आपकी पहुँच अस्थायी रूप से निलम्बित कर सकते हैं; (ग) आपको वेबसाइट उपयोग से स्थायी रूप से प्रतिबन्धित कर सकते हैं; (घ) आपके आईपी पते वाले कंप्यूटरों को अवरुद्ध कर सकते हैं; (ङ) आपके इंटरनेट सेवा प्रदाताओं से आपकी पहुँच अवरुद्ध करने का अनुरोध कर सकते हैं; (च) अनुबन्ध उल्लंघन या अन्य आधार पर आपके विरुद्ध कानूनी कार्यवाही आरम्भ कर सकते हैं; और/या (छ) वेबसाइट पर आपका खाता निलम्बित या हटा सकते हैं।",
        },
      },
      {
        num: "10.2.",
        text: {
          en: "Where we suspend or prohibit or block your access to our website or a part of our website, you must not take any action to circumvent such suspension or prohibition or blocking.",
          hi: "जब हम वेबसाइट या उसके किसी भाग तक आपकी पहुँच निलम्बित, प्रतिबन्धित या अवरुद्ध करें, तो आप इसे दरकिनार करने का कोई प्रयास नहीं करेंगे।",
        },
      },
    ],
  },
  {
    id: "section-11",
    number: "11",
    title: { en: "Variation", hi: "संशोधन" },
    clauses: [
      {
        num: "11.1.",
        text: {
          en: "We may revise these terms and conditions from time to time.",
          hi: "हम समय-समय पर इन नियमों एवं शर्तों में संशोधन कर सकते हैं।",
        },
      },
      {
        num: "11.2.",
        text: {
          en: "The revised terms and conditions shall apply to the use of our website from the date of publication of the revised terms and conditions on the website, and you hereby waive any right you may otherwise have to be notified of, or to consent to, revisions of these terms and conditions.",
          hi: "संशोधित नियम एवं शर्तें वेबसाइट पर उनके प्रकाशन की तिथि से लागू होंगी, और आप संशोधनों की सूचना पाने या उन पर सहमति देने के किसी भी अधिकार का त्याग करते हैं।",
        },
      },
      {
        num: "11.3.",
        text: {
          en: "If you have given your express agreement to these terms and conditions, we will ask for your express agreement to any revision of these terms and conditions; and if you do not give your express agreement to the revised terms and conditions within such period as we may specify, we will disable or delete your account on the website, and you must stop using the website.",
          hi: "यदि आपने इन नियमों एवं शर्तों पर स्पष्ट सहमति दी है, तो हम किसी भी संशोधन पर आपकी स्पष्ट सहमति माँगेंगे; और यदि आप हमारे द्वारा निर्धारित अवधि में सहमति नहीं देते, तो हम वेबसाइट पर आपका खाता निष्क्रिय या हटा देंगे, और आपको वेबसाइट का उपयोग बन्द करना होगा।",
        },
      },
    ],
  },
  {
    id: "section-12",
    number: "12",
    title: { en: "Assignment", hi: "हस्तान्तरण" },
    clauses: [
      {
        num: "12.1.",
        text: {
          en: "You hereby agree that we may assign, transfer, sub-contract or otherwise deal with our rights and/or obligations under these terms and conditions.",
          hi: "आप सहमत हैं कि हम इन नियमों एवं शर्तों के अन्तर्गत अपने अधिकारों और/या दायित्वों को सौंप, हस्तान्तरित या उप-अनुबन्धित कर सकते हैं अथवा अन्यथा उनका निपटान कर सकते हैं।",
        },
      },
      {
        num: "12.2.",
        text: {
          en: "You may not without our prior written consent assign, transfer, sub-contract or otherwise deal with any of your rights and/or obligations under these terms and conditions.",
          hi: "हमारी पूर्व लिखित सहमति के बिना आप इन नियमों एवं शर्तों के अन्तर्गत अपने किसी अधिकार और/या दायित्व को सौंप, हस्तान्तरित या उप-अनुबन्धित नहीं कर सकते।",
        },
      },
    ],
  },
  {
    id: "section-13",
    number: "13",
    title: { en: "Severity", hi: "पृथक्करणीयता" },
    clauses: [
      {
        num: "13.1.",
        text: {
          en: "If a provision of these terms and conditions is determined by any court or other competent authority to be unlawful and/or unenforceable, the other provisions will continue in effect.",
          hi: "यदि कोई न्यायालय या सक्षम प्राधिकारी इन नियमों एवं शर्तों के किसी प्रावधान को गैरकानूनी और/या अप्रवर्तनीय ठहराता है, तो शेष प्रावधान प्रभावी बने रहेंगे।",
        },
      },
      {
        num: "13.2.",
        text: {
          en: "If any unlawful and/or unenforceable provision of these terms and conditions would be lawful or enforceable if part of it were deleted, that part will be deemed to be deleted, and the rest of the provision will continue in effect.",
          hi: "यदि कोई गैरकानूनी और/या अप्रवर्तनीय प्रावधान उसका कोई भाग हटाने पर वैध या प्रवर्तनीय हो जाए, तो वह भाग हटाया हुआ माना जाएगा और शेष प्रावधान प्रभावी रहेगा।",
        },
      },
    ],
  },
  {
    id: "section-14",
    number: "14",
    title: { en: "Third-party rights", hi: "तृतीय पक्ष के अधिकार" },
    clauses: [
      {
        num: "14.1.",
        text: {
          en: "A contract under these terms and conditions is for our benefit and your benefit, and is not intended to benefit or be enforceable by any third party.",
          hi: "इन नियमों एवं शर्तों के अन्तर्गत अनुबन्ध हमारे और आपके लाभ के लिए है; इसका उद्देश्य किसी तृतीय पक्ष को लाभ देना या उसके द्वारा प्रवर्तनीय होना नहीं है।",
        },
      },
      {
        num: "14.2.",
        text: {
          en: "The exercise of the parties' rights under a contract under these terms and conditions is not subject to the consent of any third party.",
          hi: "इन नियमों एवं शर्तों के अन्तर्गत अनुबन्ध में पक्षों के अधिकारों का प्रयोग किसी तृतीय पक्ष की सहमति के अधीन नहीं है।",
        },
      },
    ],
  },
  {
    id: "section-15",
    number: "15",
    title: { en: "Entire agreement", hi: "सम्पूर्ण समझौता" },
    clauses: [
      {
        num: "15.1.",
        text: {
          en: "The terms and conditions, together with our privacy and cookies policy, shall constitute the entire agreement between you and us in relation to your use of our website and shall supersede all previous agreements between you and us in relation to your use of our website.",
          hi: "ये नियम एवं शर्तें, हमारी गोपनीयता एवं कुकी नीति के साथ, वेबसाइट के आपके उपयोग के सम्बन्ध में आपके और हमारे बीच सम्पूर्ण समझौता होंगी और इस विषय पर पूर्व के सभी समझौतों का स्थान लेंगी।",
        },
      },
    ],
  },
  {
    id: "section-16",
    number: "16",
    title: { en: "Law and jurisdiction", hi: "कानून एवं क्षेत्राधिकार" },
    clauses: [
      {
        num: "16.1.",
        text: {
          en: "These terms and conditions shall be governed by and construed in accordance with Indian Law.",
          hi: "ये नियम एवं शर्तें भारतीय कानून द्वारा शासित होंगी और उसी के अनुसार इनकी व्याख्या की जाएगी।",
        },
      },
      {
        num: "16.2.",
        text: {
          en: "Any disputes relating to these terms and conditions shall be subject to the exclusive jurisdiction of the courts of India.",
          hi: "इन नियमों एवं शर्तों से सम्बन्धित कोई भी विवाद केवल भारत के न्यायालयों के क्षेत्राधिकार के अधीन होगा।",
        },
      },
    ],
  },
  {
    id: "section-17",
    number: "17",
    title: { en: "Statutory and regulatory disclosures", hi: "वैधानिक एवं नियामक प्रकटीकरण" },
    clauses: [
      {
        num: "17.1.",
        text: {
          en: "We are registered in Religious Trust; you can find the online version of the register at",
          hi: "हम धार्मिक न्यास में पंजीकृत हैं; पंजी का ऑनलाइन संस्करण यहाँ देखा जा सकता है:",
        },
        link: {
          href: "https://bsbrtrust.in/",
          after: { en: ", and our registration number is 657.", hi: "; हमारी पंजीकरण संख्या 657 है।" },
        },
      },
      {
        num: "17.2.",
        text: {
          en: "We are subject to Hindu Religious Trust, which is supervised by Bihar State Board of Religious Trusts, Vidyapati Marg, Patna-800001, Bihar (India).",
          hi: "हम हिन्दू धार्मिक न्यास के अधीन हैं, जिसकी देखरेख बिहार राज्य धार्मिक न्यास पर्षद, विद्यापति मार्ग, पटना-800001, बिहार (भारत) द्वारा की जाती है।",
        },
      },
      {
        num: "17.3.",
        text: {
          en: "We are registered as Shri Mahavir Sthan Nyas Samiti with Bihar State Board of Religious Trusts in Bihar (India) and are subject to By-laws of our Trust, which can be found at",
          hi: "हम बिहार राज्य धार्मिक न्यास पर्षद, बिहार (भारत) में श्री महावीर स्थान न्यास समिति के नाम से पंजीकृत हैं और अपने न्यास की उपविधियों के अधीन हैं, जो यहाँ उपलब्ध हैं:",
        },
        link: {
          href: "https://mahavirmandirpatna.org/events/bye-laws/bye-laws-shri-mahavir-sthan-nyas-samiti/",
          after: { en: ".", hi: "।" },
        },
      },
      {
        num: "17.4.",
        text: { en: "Our GST number is 10AABTS7972G3ZE.", hi: "हमारा जीएसटी नंबर 10AABTS7972G3ZE है।" },
      },
    ],
  },
  {
    id: "section-18",
    number: "18",
    title: { en: "Our details", hi: "हमारा विवरण" },
    clauses: [
      {
        num: "18.1.",
        text: {
          en: "This website is owned and operated by Shri Mahavir Sthan Nyas Samiti.",
          hi: "यह वेबसाइट श्री महावीर स्थान न्यास समिति के स्वामित्व में है और उसी के द्वारा संचालित है।",
        },
      },
      {
        num: "18.2.",
        text: {
          en: "We are registered in Bihar, India under Bihar State Board of Religious Trusts situated at Vidyapati Marg, Patna, 800001, registration number 657, and our registered office is at Mahavir Mandir, Near Patna Railway Junction, Patna-800001, Bihar (India).",
          hi: "हम बिहार, भारत में विद्यापति मार्ग, पटना-800001 स्थित बिहार राज्य धार्मिक न्यास पर्षद के अन्तर्गत पंजीकरण संख्या 657 से पंजीकृत हैं, और हमारा पंजीकृत कार्यालय महावीर मन्दिर, पटना रेलवे जंक्शन के पास, पटना-800001, बिहार (भारत) में है।",
        },
      },
      {
        num: "18.3.",
        text: {
          en: "Our principal place of service is at Mahavir Mandir, Near Patna Railway Junction, Patna-800001, Bihar (India).",
          hi: "हमारा मुख्य सेवा स्थल महावीर मन्दिर, पटना रेलवे जंक्शन के पास, पटना-800001, बिहार (भारत) है।",
        },
      },
      {
        num: "18.4.",
        text: {
          en: "You can contact us: (a) by post, using the postal address given above; (b) using our website contact form; (c) by telephone, on the contact number published on our website from time to time; or (d) by email, using the email address published on our website from time to time.",
          hi: "आप हमसे सम्पर्क कर सकते हैं: (क) ऊपर दिए डाक पते पर पत्र द्वारा; (ख) वेबसाइट के सम्पर्क फ़ॉर्म द्वारा; (ग) वेबसाइट पर समय-समय पर प्रकाशित सम्पर्क नंबर पर फ़ोन द्वारा; या (घ) वेबसाइट पर समय-समय पर प्रकाशित ईमेल पते पर ईमेल द्वारा।",
        },
      },
    ],
  },
];
