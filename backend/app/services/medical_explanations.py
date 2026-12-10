import os
import json
import re

from dotenv import load_dotenv
from google import genai
from google.genai import types

from app.database.connection import db

load_dotenv()
TEST_EXPLANATIONS = {
    "Hemoglobin": {
        "English": "A protein in red blood cells that carries oxygen throughout the body.",
        "తెలుగు": "హీమోగ్లోబిన్ ఎర్ర రక్త కణాలలో ఉండే ప్రోటీన్. ఇది శరీరమంతటా ఆక్సిజన్‌ను చేరవేస్తుంది.",
        "हिन्दी": "हीमोग्लोबिन लाल रक्त कोशिकाओं में पाया जाने वाला प्रोटीन है, जो पूरे शरीर में ऑक्सीजन पहुँचाता है।",
    },
    "ESR": {
        "English": "Measures how quickly red blood cells settle. It can help assess inflammation, but does not identify its cause.",
        "తెలుగు": "ఎర్ర రక్త కణాలు ఎంత వేగంగా కిందకు చేరుకుంటాయో కొలుస్తుంది. ఇది శరీరంలో వాపు ఉందో లేదో అంచనా వేయడానికి సహాయపడుతుంది, కానీ దాని కారణాన్ని తెలియజేయదు.",
        "हिन्दी": "यह मापता है कि लाल रक्त कोशिकाएँ कितनी तेज़ी से नीचे बैठती हैं। इससे सूजन का आकलन करने में मदद मिल सकती है, लेकिन इसका कारण पता नहीं चलता।",
    },
    "HbA1c": {
        "English": "Shows your average blood sugar level over approximately the past 2 to 3 months.",
        "తెలుగు": "గత సుమారు 2 నుండి 3 నెలల కాలంలో మీ రక్తంలో చక్కెర స్థాయి సగటును తెలియజేస్తుంది.",
        "हिन्दी": "यह पिछले लगभग 2 से 3 महीनों के दौरान आपके रक्त में शुगर के औसत स्तर को दर्शाता है।",
    },
    "Estimated Average Glucose": {
        "English": "Estimates average blood sugar using the HbA1c result.",
        "తెలుగు": "HbA1c ఫలితాన్ని ఉపయోగించి రక్తంలో చక్కెర సగటు స్థాయిని అంచనా వేస్తుంది.",
        "हिन्दी": "यह HbA1c परिणाम का उपयोग करके रक्त में शुगर के औसत स्तर का अनुमान लगाता है।",
    },
    "Glucose Fasting": {
        "English": "Measures blood sugar after fasting for the period specified by the lab.",
        "తెలుగు": "ల్యాబ్ సూచించిన సమయం పాటు ఉపవాసం ఉన్న తర్వాత రక్తంలో చక్కెర స్థాయిని కొలుస్తుంది.",
        "हिन्दी": "यह लैब द्वारा बताए गए समय तक उपवास करने के बाद रक्त में शुगर का स्तर मापता है।",
    },
    "Bilirubin Total": {
        "English": "Measures the total bilirubin in your blood. Bilirubin is produced when red blood cells break down.",
        "తెలుగు": "మీ రక్తంలోని మొత్తం బిలిరుబిన్ స్థాయిని కొలుస్తుంది. ఎర్ర రక్త కణాలు విచ్ఛిన్నమైనప్పుడు బిలిరుబిన్ ఉత్పత్తి అవుతుంది.",
        "हिन्दी": "यह आपके रक्त में कुल बिलीरुबिन की मात्रा मापता है। लाल रक्त कोशिकाओं के टूटने पर बिलीरुबिन बनता है।",
    },
    "Bilirubin Direct": {
        "English": "Measures direct bilirubin, a form processed by the liver.",
        "తెలుగు": "కాలేయం ద్వారా ప్రాసెస్ చేయబడే బిలిరుబిన్ రకమైన డైరెక్ట్ బిలిరుబిన్ స్థాయిని కొలుస్తుంది.",
        "हिन्दी": "यह डायरेक्ट बिलीरुबिन मापता है, जिसे यकृत (लिवर) संसाधित करता है।",
    },
    "Bilirubin Indirect": {
        "English": "Measures indirect bilirubin, a form produced before the liver processes it.",
        "తెలుగు": "కాలేయం ప్రాసెస్ చేయడానికి ముందు ఉండే బిలిరుబిన్ రకమైన ఇండైరెక్ట్ బిలిరుబిన్ స్థాయిని కొలుస్తుంది.",
        "हिन्दी": "यह इनडायरेक्ट बिलीरुबिन मापता है, जो लिवर द्वारा संसाधित होने से पहले मौजूद रहता है।",
    },
    "SGOT": {
        "English": "An enzyme also called AST. It is found in the liver and other tissues.",
        "తెలుగు": "దీనిని AST అని కూడా అంటారు. ఈ ఎంజైమ్ కాలేయం మరియు ఇతర శరీర కణజాలాలలో ఉంటుంది.",
        "हिन्दी": "इसे AST भी कहा जाता है। यह एंज़ाइम लिवर और शरीर के अन्य ऊतकों में पाया जाता है।",
    },
    "SGPT": {
        "English": "An enzyme also called ALT, found mainly in the liver. It is used when assessing liver health.",
        "తెలుగు": "దీనిని ALT అని కూడా అంటారు. ఇది ప్రధానంగా కాలేయంలో ఉంటుంది మరియు కాలేయ ఆరోగ్యాన్ని అంచనా వేయడానికి ఉపయోగిస్తారు.",
        "हिन्दी": "इसे ALT भी कहा जाता है। यह मुख्य रूप से लिवर में पाया जाता है और लिवर के स्वास्थ्य का आकलन करने में उपयोग होता है।",
    },
    "Alkaline Phosphatase": {
        "English": "An enzyme found mainly in the liver, bile ducts and bones.",
        "తెలుగు": "ఈ ఎంజైమ్ ప్రధానంగా కాలేయం, పిత్త నాళాలు మరియు ఎముకలలో ఉంటుంది.",
        "हिन्दी": "यह एंज़ाइम मुख्य रूप से लिवर, पित्त नलिकाओं और हड्डियों में पाया जाता है।",
    },
    "GGT": {
        "English": "An enzyme that can help assess the liver and bile ducts.",
        "తెలుగు": "కాలేయం మరియు పిత్త నాళాల ఆరోగ్యాన్ని అంచనా వేయడానికి సహాయపడే ఎంజైమ్.",
        "हिन्दी": "यह एक एंज़ाइम है जो लिवर और पित्त नलिकाओं के स्वास्थ्य का आकलन करने में मदद कर सकता है।",
    },
    "Total Protein": {
        "English": "Measures the combined amount of major proteins, including albumin and globulins, in your blood.",
        "తెలుగు": "మీ రక్తంలోని ఆల్బుమిన్ మరియు గ్లోబులిన్స్ వంటి ప్రధాన ప్రోటీన్ల మొత్తం పరిమాణాన్ని కొలుస్తుంది.",
        "हिन्दी": "यह आपके रक्त में एल्ब्यूमिन और ग्लोब्युलिन सहित प्रमुख प्रोटीनों की कुल मात्रा मापता है।",
    },
    "Albumin": {
        "English": "A protein made by the liver that helps maintain fluid balance and transport substances in the blood.",
        "తెలుగు": "కాలేయం తయారు చేసే ప్రోటీన్. ఇది శరీరంలో ద్రవ సమతుల్యతను కాపాడటానికి మరియు రక్తంలో పదార్థాలను రవాణా చేయడానికి సహాయపడుతుంది.",
        "हिन्दी": "यह लिवर द्वारा बनाया गया प्रोटीन है, जो शरीर में तरल संतुलन बनाए रखने और रक्त में पदार्थों को पहुँचाने में मदद करता है।",
    },
    "Blood Urea": {
        "English": "Measures urea, a waste product formed when the body breaks down protein.",
        "తెలుగు": "శరీరం ప్రోటీన్‌ను విచ్ఛిన్నం చేసినప్పుడు ఏర్పడే వ్యర్థ పదార్థమైన యూరియా స్థాయిని కొలుస్తుంది.",
        "हिन्दी": "यह यूरिया मापता है, जो शरीर में प्रोटीन के टूटने पर बनने वाला अपशिष्ट पदार्थ है।",
    },
    "Creatinine": {
        "English": "A waste product from muscle activity. Its blood level is commonly used when assessing kidney function.",
        "తెలుగు": "కండరాల కార్యకలాపాల వల్ల ఏర్పడే వ్యర్థ పదార్థం. రక్తంలోని దీని స్థాయిని మూత్రపిండాల పనితీరును అంచనా వేయడానికి ఉపయోగిస్తారు.",
        "हिन्दी": "यह मांसपेशियों की गतिविधि से बनने वाला अपशिष्ट पदार्थ है। रक्त में इसका स्तर आमतौर पर किडनी के कार्य का आकलन करने में उपयोग होता है।",
    },
    "Uric Acid": {
        "English": "A waste product formed when the body breaks down substances called purines.",
        "తెలుగు": "ప్యూరిన్స్ అనే పదార్థాలను శరీరం విచ్ఛిన్నం చేసినప్పుడు ఏర్పడే వ్యర్థ పదార్థం.",
        "हिन्दी": "यह एक अपशिष्ट पदार्थ है, जो शरीर में प्यूरिन नामक पदार्थों के टूटने पर बनता है।",
    },
    "Calcium": {
        "English": "Measures calcium in your blood, which is important for bones, muscles and nerves.",
        "తెలుగు": "మీ రక్తంలోని కాల్షియం స్థాయిని కొలుస్తుంది. ఎముకలు, కండరాలు మరియు నరాల పనితీరుకు కాల్షియం ముఖ్యమైనది.",
        "हिन्दी": "यह आपके रक्त में कैल्शियम का स्तर मापता है। कैल्शियम हड्डियों, मांसपेशियों और नसों के लिए महत्वपूर्ण है।",
    },
    "Sodium": {
        "English": "An electrolyte that helps regulate fluid balance and supports nerve and muscle function.",
        "తెలుగు": "శరీరంలో ద్రవ సమతుల్యతను నియంత్రించడంలో మరియు నరాలు, కండరాల పనితీరుకు సహాయపడే ఎలక్ట్రోలైట్.",
        "हिन्दी": "यह एक इलेक्ट्रोलाइट है, जो शरीर में तरल संतुलन बनाए रखने और नसों तथा मांसपेशियों के कार्य में मदद करता है।",
    },
    "Potassium": {
        "English": "An electrolyte important for normal muscle, nerve and heart function.",
        "తెలుగు": "కండరాలు, నరాలు మరియు గుండె సాధారణంగా పనిచేయడానికి అవసరమైన ఎలక్ట్రోలైట్.",
        "हिन्दी": "यह एक इलेक्ट्रोलाइट है, जो मांसपेशियों, नसों और हृदय के सामान्य कामकाज के लिए महत्वपूर्ण है।",
    },
    "Total Cholesterol": {
        "English": "Measures the total amount of cholesterol in your blood.",
        "తెలుగు": "మీ రక్తంలోని మొత్తం కొలెస్ట్రాల్ పరిమాణాన్ని కొలుస్తుంది.",
        "हिन्दी": "यह आपके रक्त में कोलेस्ट्रॉल की कुल मात्रा मापता है।",
    },
    "Triglycerides": {
        "English": "A type of fat in your blood that the body uses for energy.",
        "తెలుగు": "రక్తంలో ఉండే ఒక రకమైన కొవ్వు. శరీరం దీనిని శక్తి కోసం ఉపయోగిస్తుంది.",
        "हिन्दी": "यह रक्त में पाया जाने वाला एक प्रकार का वसा है, जिसका उपयोग शरीर ऊर्जा के लिए करता है।",
    },
    "HDL Cholesterol": {
        "English": "Often called good cholesterol. It helps carry cholesterol away from the bloodstream.",
        "తెలుగు": "దీనిని సాధారణంగా మంచి కొలెస్ట్రాల్ అంటారు. ఇది రక్తప్రవాహం నుండి కొలెస్ట్రాల్‌ను తొలగించడంలో సహాయపడుతుంది.",
        "हिन्दी": "इसे अक्सर अच्छा कोलेस्ट्रॉल कहा जाता है। यह रक्तप्रवाह से कोलेस्ट्रॉल को हटाने में मदद करता है।",
    },
    "LDL Cholesterol": {
        "English": "Often called bad cholesterol because higher levels can contribute to plaque buildup in arteries.",
        "తెలుగు": "దీనిని సాధారణంగా చెడు కొలెస్ట్రాల్ అంటారు. దీని స్థాయి ఎక్కువగా ఉంటే ధమనుల్లో కొవ్వు పేరుకుపోవడానికి దోహదపడవచ్చు.",
        "हिन्दी": "इसे अक्सर खराब कोलेस्ट्रॉल कहा जाता है, क्योंकि इसका अधिक स्तर धमनियों में प्लाक जमा होने में योगदान दे सकता है।",
    },
    "Vitamin B12": {
        "English": "Helps the body make red blood cells and supports normal nerve function.",
        "తెలుగు": "ఎర్ర రక్త కణాల తయారీకి మరియు నరాల సాధారణ పనితీరుకు సహాయపడుతుంది.",
        "हिन्दी": "यह शरीर को लाल रक्त कोशिकाएँ बनाने में मदद करता है और नसों के सामान्य कार्य को बनाए रखता है।",
    },
    "Vitamin D": {
        "English": "Helps the body absorb calcium and supports bone health.",
        "తెలుగు": "శరీరం కాల్షియంను గ్రహించడానికి సహాయపడుతుంది మరియు ఎముకల ఆరోగ్యానికి తోడ్పడుతుంది.",
        "हिन्दी": "यह शरीर को कैल्शियम अवशोषित करने में मदद करता है और हड्डियों के स्वास्थ्य को बनाए रखता है।",
    },
    "T3": {
        "English": "A thyroid hormone that helps regulate the body's energy use and metabolism.",
        "తెలుగు": "శరీరం శక్తిని ఉపయోగించే విధానాన్ని మరియు జీవక్రియను నియంత్రించడంలో సహాయపడే థైరాయిడ్ హార్మోన్.",
        "हिन्दी": "यह एक थायरॉइड हार्मोन है, जो शरीर में ऊर्जा के उपयोग और मेटाबॉलिज़्म को नियंत्रित करने में मदद करता है।",
    },
    "T4": {
        "English": "A thyroid hormone that helps regulate metabolism and is converted into T3 in the body.",
        "తెలుగు": "జీవక్రియను నియంత్రించడంలో సహాయపడే థైరాయిడ్ హార్మోన్. ఇది శరీరంలో T3గా మారుతుంది.",
        "हिन्दी": "यह एक थायरॉइड हार्मोन है, जो मेटाबॉलिज़्म को नियंत्रित करने में मदद करता है और शरीर में T3 में बदलता है।",
    },
    "TSH": {
        "English": "A hormone produced by the pituitary gland that signals the thyroid gland to produce thyroid hormones.",
        "తెలుగు": "పిట్యూటరీ గ్రంథి ఉత్పత్తి చేసే హార్మోన్. ఇది థైరాయిడ్ గ్రంథిని థైరాయిడ్ హార్మోన్లను ఉత్పత్తి చేయమని సూచిస్తుంది.",
        "हिन्दी": "यह पिट्यूटरी ग्रंथि द्वारा बनाया गया हार्मोन है, जो थायरॉइड ग्रंथि को थायरॉइड हार्मोन बनाने का संकेत देता है।",
    },
}

# =========================================================
# ADDITIONAL EXPLANATIONS FOR ALL REMAINING PARAMETERS
# =========================================================

TEST_EXPLANATIONS.update({

    "RBC Count": {
        "English": "Measures the number of red blood cells, which carry oxygen throughout the body.",
        "తెలుగు": "శరీరమంతటా ఆక్సిజన్‌ను తీసుకెళ్లే ఎర్ర రక్త కణాల సంఖ్యను కొలుస్తుంది.",
        "हिन्दी": "यह पूरे शरीर में ऑक्सीजन पहुँचाने वाली लाल रक्त कोशिकाओं की संख्या मापता है।",
    },
    "WBC Count": {
        "English": "Measures the number of white blood cells, which help the body fight infections.",
        "తెలుగు": "అంటువ్యాధులతో పోరాడటానికి సహాయపడే తెల్ల రక్త కణాల సంఖ్యను కొలుస్తుంది.",
        "हिन्दी": "यह संक्रमण से लड़ने में मदद करने वाली सफेद रक्त कोशिकाओं की संख्या मापता है।",
    },
    "Hematocrit": {
        "English": "Measures the percentage of blood volume made up of red blood cells.",
        "తెలుగు": "రక్తంలో ఎర్ర రక్త కణాలు ఆక్రమించిన శాతం పరిమాణాన్ని కొలుస్తుంది.",
        "हिन्दी": "यह रक्त की कुल मात्रा में लाल रक्त कोशिकाओं का प्रतिशत मापता है।",
    },
    "MCV": {
        "English": "Measures the average size of red blood cells.",
        "తెలుగు": "ఎర్ర రక్త కణాల సగటు పరిమాణాన్ని కొలుస్తుంది.",
        "हिन्दी": "यह लाल रक्त कोशिकाओं के औसत आकार को मापता है।",
    },
    "MCH": {
        "English": "Measures the average amount of hemoglobin in each red blood cell.",
        "తెలుగు": "ప్రతి ఎర్ర రక్త కణంలో ఉండే హీమోగ్లోబిన్ సగటు పరిమాణాన్ని కొలుస్తుంది.",
        "हिन्दी": "यह प्रत्येक लाल रक्त कोशिका में हीमोग्लोबिन की औसत मात्रा मापता है।",
    },
    "MCHC": {
        "English": "Measures the average concentration of hemoglobin inside red blood cells.",
        "తెలుగు": "ఎర్ర రక్త కణాలలో హీమోగ్లోబిన్ సగటు సాంద్రతను కొలుస్తుంది.",
        "हिन्दी": "यह लाल रक्त कोशिकाओं के अंदर हीमोग्लोबिन की औसत सांद्रता मापता है।",
    },
    "RDW": {
        "English": "Measures how much red blood cells vary in size.",
        "తెలుగు": "ఎర్ర రక్త కణాల పరిమాణాలలో ఎంత తేడా ఉందో కొలుస్తుంది.",
        "हिन्दी": "यह लाल रक्त कोशिकाओं के आकार में होने वाले अंतर को मापता है।",
    },
    "Neutrophils": {
        "English": "A type of white blood cell that helps fight bacterial and other infections.",
        "తెలుగు": "బ్యాక్టీరియా మరియు ఇతర ఇన్ఫెక్షన్లతో పోరాడటానికి సహాయపడే తెల్ల రక్త కణాల రకం.",
        "हिन्दी": "यह सफेद रक्त कोशिकाओं का एक प्रकार है, जो बैक्टीरिया और अन्य संक्रमणों से लड़ने में मदद करता है।",
    },
    "Lymphocytes": {
        "English": "White blood cells that play an important role in the body's immune system.",
        "తెలుగు": "శరీర రోగనిరోధక వ్యవస్థలో ముఖ్యమైన పాత్ర పోషించే తెల్ల రక్త కణాలు.",
        "हिन्दी": "ये सफेद रक्त कोशिकाएँ हैं, जो शरीर की प्रतिरक्षा प्रणाली में महत्वपूर्ण भूमिका निभाती हैं।",
    },
    "Eosinophils": {
        "English": "White blood cells involved in allergic reactions and defense against certain parasites.",
        "తెలుగు": "అలర్జీ ప్రతిచర్యలు మరియు కొన్ని పరాన్నజీవుల నుండి రక్షణలో పాల్గొనే తెల్ల రక్త కణాలు.",
        "हिन्दी": "ये सफेद रक्त कोशिकाएँ एलर्जी प्रतिक्रियाओं और कुछ परजीवियों से रक्षा करने में शामिल होती हैं।",
    },
    "Monocytes": {
        "English": "White blood cells that help remove germs and damaged cells from the body.",
        "తెలుగు": "శరీరంలోని సూక్ష్మజీవులు మరియు దెబ్బతిన్న కణాలను తొలగించడంలో సహాయపడే తెల్ల రక్త కణాలు.",
        "हिन्दी": "ये सफेद रक्त कोशिकाएँ शरीर से रोगाणुओं और क्षतिग्रस्त कोशिकाओं को हटाने में मदद करती हैं।",
    },
    "Basophils": {
        "English": "A type of white blood cell involved in allergic and inflammatory responses.",
        "తెలుగు": "అలర్జీ మరియు వాపు సంబంధిత ప్రతిచర్యలలో పాల్గొనే తెల్ల రక్త కణాల రకం.",
        "हिन्दी": "यह सफेद रक्त कोशिकाओं का एक प्रकार है, जो एलर्जी और सूजन संबंधी प्रतिक्रियाओं में शामिल होता है।",
    },
    "Platelet Count": {
        "English": "Measures platelets, which help blood clot and stop bleeding.",
        "తెలుగు": "రక్తం గడ్డకట్టడానికి మరియు రక్తస్రావాన్ని ఆపడానికి సహాయపడే ప్లేట్‌లెట్ల సంఖ్యను కొలుస్తుంది.",
        "हिन्दी": "यह प्लेटलेट्स की संख्या मापता है, जो रक्त का थक्का बनाने और रक्तस्राव रोकने में मदद करते हैं।",
    },
    "MPV": {
        "English": "Measures the average size of platelets in the blood.",
        "తెలుగు": "రక్తంలోని ప్లేట్‌లెట్ల సగటు పరిమాణాన్ని కొలుస్తుంది.",
        "हिन्दी": "यह रक्त में प्लेटलेट्स के औसत आकार को मापता है।",
    },
    "VLDL": {
        "English": "A type of lipoprotein that carries triglycerides through the bloodstream.",
        "తెలుగు": "ట్రైగ్లిజరైడ్లను రక్తప్రవాహం ద్వారా తీసుకెళ్లే లిపోప్రోటీన్ రకం.",
        "हिन्दी": "यह एक प्रकार का लिपोप्रोटीन है, जो ट्राइग्लिसराइड्स को रक्तप्रवाह में ले जाता है।",
    },
    "Cholesterol HDL Ratio": {
        "English": "Compares total cholesterol with HDL cholesterol and helps assess the overall cholesterol profile.",
        "తెలుగు": "మొత్తం కొలెస్ట్రాల్‌ను HDL కొలెస్ట్రాల్‌తో పోల్చి కొలెస్ట్రాల్ స్థితిని అంచనా వేయడానికి సహాయపడుతుంది.",
        "हिन्दी": "यह कुल कोलेस्ट्रॉल की HDL कोलेस्ट्रॉल से तुलना करता है और कोलेस्ट्रॉल की स्थिति का आकलन करने में मदद करता है।",
    },
    "LDL HDL Ratio": {
        "English": "Compares LDL cholesterol with HDL cholesterol as part of assessing the cholesterol profile.",
        "తెలుగు": "కొలెస్ట్రాల్ స్థితిని అంచనా వేయడంలో భాగంగా LDL మరియు HDL కొలెస్ట్రాల్ నిష్పత్తిని చూపిస్తుంది.",
        "हिन्दी": "यह कोलेस्ट्रॉल की स्थिति का आकलन करने के लिए LDL और HDL कोलेस्ट्रॉल के अनुपात को दर्शाता है।",
    },
    "Blood Urea Nitrogen": {
        "English": "Measures nitrogen from urea, a waste product formed when the body processes protein. It is used when assessing kidney function.",
        "తెలుగు": "శరీరం ప్రోటీన్‌ను ప్రాసెస్ చేసినప్పుడు ఏర్పడే యూరియా నుండి వచ్చే నైట్రోజన్ స్థాయిని కొలుస్తుంది. ఇది మూత్రపిండాల పనితీరును అంచనా వేయడానికి ఉపయోగపడుతుంది.",
        "हिन्दी": "यह यूरिया से बनने वाले नाइट्रोजन को मापता है। यूरिया प्रोटीन के प्रसंस्करण के दौरान बनता है और इसका उपयोग किडनी के कार्य का आकलन करने में किया जाता है।",
    },
    "Globulin": {
        "English": "Measures a group of blood proteins involved in immune defense and other body functions.",
        "తెలుగు": "రోగనిరోధక రక్షణ మరియు ఇతర శరీర విధుల్లో పాల్గొనే రక్త ప్రోటీన్ల సమూహాన్ని కొలుస్తుంది.",
        "हिन्दी": "यह रक्त में मौजूद उन प्रोटीनों के समूह को मापता है, जो प्रतिरक्षा रक्षा और शरीर के अन्य कार्यों में शामिल होते हैं।",
    },
    "A/G Ratio": {
        "English": "Compares albumin and globulin levels in the blood.",
        "తెలుగు": "రక్తంలోని ఆల్బుమిన్ మరియు గ్లోబులిన్ స్థాయిల నిష్పత్తిని చూపిస్తుంది.",
        "हिन्दी": "यह रक्त में एल्ब्यूमिन और ग्लोब्युलिन के स्तरों के अनुपात को दर्शाता है।",
    },
    "Bilirubin": {
        "English": "Bilirubin is a yellow substance produced when red blood cells break down. Its measurement can help assess liver and bile-related conditions.",
        "తెలుగు": "ఎర్ర రక్త కణాలు విచ్ఛిన్నమైనప్పుడు ఏర్పడే పసుపు రంగు పదార్థం బిలిరుబిన్. దీని కొలత కాలేయం మరియు పిత్త సంబంధిత పరిస్థితులను అంచనా వేయడానికి సహాయపడుతుంది.",
        "हिन्दी": "बिलीरुबिन एक पीला पदार्थ है, जो लाल रक्त कोशिकाओं के टूटने पर बनता है। इसका मापन लिवर और पित्त से जुड़ी स्थितियों का आकलन करने में मदद कर सकता है।",
    },
    "Delta Bilirubin": {
        "English": "A form of bilirubin attached to albumin in the blood, which can be measured as part of a detailed bilirubin assessment.",
        "తెలుగు": "రక్తంలో ఆల్బుమిన్‌కు అనుసంధానమై ఉండే బిలిరుబిన్ రకం. ఇది బిలిరుబిన్ పరీక్షలో భాగంగా కొలవబడుతుంది.",
        "हिन्दी": "यह बिलीरुबिन का एक प्रकार है, जो रक्त में एल्ब्यूमिन से जुड़ा रहता है और विस्तृत बिलीरुबिन जाँच का हिस्सा होता है।",
    },
    "Iron": {
        "English": "Measures iron in the blood. Iron is needed to make hemoglobin, which carries oxygen.",
        "తెలుగు": "రక్తంలోని ఇనుము స్థాయిని కొలుస్తుంది. ఆక్సిజన్‌ను తీసుకెళ్లే హీమోగ్లోబిన్ తయారీకి ఇనుము అవసరం.",
        "हिन्दी": "यह रक्त में आयरन का स्तर मापता है। ऑक्सीजन पहुँचाने वाले हीमोग्लोबिन को बनाने के लिए आयरन आवश्यक है।",
    },
    "TIBC": {
        "English": "Measures the blood's capacity to bind and transport iron.",
        "తెలుగు": "రక్తం ఇనుమును బంధించి రవాణా చేయగల సామర్థ్యాన్ని కొలుస్తుంది.",
        "हिन्दी": "यह रक्त की आयरन को बाँधने और परिवहन करने की क्षमता मापता है।",
    },
    "Transferrin Saturation": {
        "English": "Shows the percentage of iron-binding sites on transferrin that are carrying iron.",
        "తెలుగు": "ట్రాన్స్‌ఫెరిన్‌లో ఇనుమును మోసుకెళ్లే స్థానాల్లో ఎంత శాతం ఇనుముతో నిండి ఉన్నాయో చూపిస్తుంది.",
        "हिन्दी": "यह बताता है कि ट्रांसफेरिन पर आयरन बाँधने वाली जगहों में से कितने प्रतिशत पर आयरन मौजूद है।",
    },
    "Microalbumin": {
        "English": "Measures a small amount of albumin in urine. It can be used to assess kidney health.",
        "తెలుగు": "మూత్రంలో ఉండే కొద్దిపాటి ఆల్బుమిన్‌ను కొలుస్తుంది. ఇది మూత్రపిండాల ఆరోగ్యాన్ని అంచనా వేయడానికి ఉపయోగపడుతుంది.",
        "हिन्दी": "यह मूत्र में मौजूद एल्ब्यूमिन की थोड़ी मात्रा मापता है। इसका उपयोग किडनी के स्वास्थ्य का आकलन करने में किया जा सकता है।",
    },
    "Homocysteine": {
        "English": "Measures an amino acid in the blood that is involved in normal metabolism. Its level may be considered alongside other clinical information.",
        "తెలుగు": "సాధారణ జీవక్రియలో పాల్గొనే హోమోసిస్టీన్ అనే అమినో ఆమ్ల స్థాయిని రక్తంలో కొలుస్తుంది.",
        "हिन्दी": "यह रक्त में होमोसिस्टीन नामक अमीनो अम्ल का स्तर मापता है, जो सामान्य चयापचय में शामिल होता है।",
    },
    "PSA": {
        "English": "Measures prostate-specific antigen, a protein produced by the prostate gland.",
        "తెలుగు": "ప్రోస్టేట్ గ్రంథి ఉత్పత్తి చేసే ప్రోస్టేట్ స్పెసిఫిక్ యాంటిజెన్ అనే ప్రోటీన్ స్థాయిని కొలుస్తుంది.",
        "हिन्दी": "यह प्रोस्टेट ग्रंथि द्वारा बनाए जाने वाले प्रोस्टेट-स्पेसिफिक एंटीजन नामक प्रोटीन का स्तर मापता है।",
    },
    "IgE": {
        "English": "Measures immunoglobulin E, an antibody associated with allergic responses and some immune reactions.",
        "తెలుగు": "అలర్జీ ప్రతిచర్యలు మరియు కొన్ని రోగనిరోధక ప్రతిచర్యలకు సంబంధించిన ఇమ్యునోగ్లోబులిన్ E యాంటీబాడీ స్థాయిని కొలుస్తుంది.",
        "हिन्दी": "यह इम्युनोग्लोबुलिन E नामक एंटीबॉडी का स्तर मापता है, जो एलर्जी और कुछ प्रतिरक्षा प्रतिक्रियाओं से जुड़ी होती है।",
    },
    "HIV I & II Ab/Ag with P24 Ag": {
        "English": "A screening test that looks for HIV antibodies and the p24 antigen. A reactive screening result requires appropriate confirmatory testing.",
        "తెలుగు": "HIV యాంటీబాడీలు మరియు p24 యాంటిజెన్‌ను గుర్తించే స్క్రీనింగ్ పరీక్ష. రియాక్టివ్ ఫలితం వస్తే నిర్ధారణ కోసం తదుపరి పరీక్షలు అవసరం.",
        "हिन्दी": "यह HIV एंटीबॉडी और p24 एंटीजन की जाँच करने वाला स्क्रीनिंग टेस्ट है। रिएक्टिव परिणाम की पुष्टि के लिए आगे की जाँच आवश्यक होती है।",
    },
    "HBsAg": {
        "English": "Detects the hepatitis B surface antigen and is used in screening for hepatitis B infection. A reactive result needs clinical follow-up.",
        "తెలుగు": "హెపటైటిస్ B సర్ఫేస్ యాంటిజెన్‌ను గుర్తించే పరీక్ష. రియాక్టివ్ ఫలితానికి వైద్యపరమైన తదుపరి పరిశీలన అవసరం.",
        "हिन्दी": "यह हेपेटाइटिस B सतही एंटीजन का पता लगाता है। रिएक्टिव परिणाम के लिए चिकित्सकीय जाँच आवश्यक होती है।",
    },
    "Hb A": {
        "English": "The main type of adult hemoglobin, which carries oxygen in the blood.",
        "తెలుగు": "పెద్దవారిలో ప్రధానంగా ఉండే హీమోగ్లోబిన్ రకం. ఇది రక్తంలో ఆక్సిజన్‌ను తీసుకెళ్తుంది.",
        "हिन्दी": "यह वयस्कों में पाया जाने वाला मुख्य हीमोग्लोबिन प्रकार है, जो रक्त में ऑक्सीजन पहुँचाता है।",
    },
    "Hb A2": {
        "English": "A minor type of adult hemoglobin. Its percentage is measured during hemoglobin analysis.",
        "తెలుగు": "పెద్దవారిలో తక్కువ పరిమాణంలో ఉండే హీమోగ్లోబిన్ రకం. హీమోగ్లోబిన్ విశ్లేషణలో దీని శాతాన్ని కొలుస్తారు.",
        "हिन्दी": "यह वयस्कों में कम मात्रा में पाया जाने वाला हीमोग्लोबिन प्रकार है। हीमोग्लोबिन विश्लेषण में इसका प्रतिशत मापा जाता है।",
    },
    "P2 Peak": {
        "English": "A peak reported in the hemoglobin analysis instrument output. Its meaning depends on the laboratory method and the complete electrophoresis pattern.",
        "తెలుగు": "హీమోగ్లోబిన్ విశ్లేషణ పరికరం నివేదికలో కనిపించే ఒక పీక్. దీని అర్థం ల్యాబ్ పద్ధతి మరియు పూర్తి హీమోగ్లోబిన్ నమూనాపై ఆధారపడి ఉంటుంది.",
        "हिन्दी": "यह हीमोग्लोबिन विश्लेषण उपकरण की रिपोर्ट में दिखाई देने वाला एक पीक है। इसका अर्थ प्रयोगशाला की विधि और पूरे हीमोग्लोबिन पैटर्न पर निर्भर करता है।",
    },
    "P3 Peak": {
        "English": "A peak reported in the hemoglobin analysis instrument output. It should be interpreted using the laboratory's method and complete report.",
        "తెలుగు": "హీమోగ్లోబిన్ విశ్లేషణ పరికరం నివేదికలో కనిపించే ఒక పీక్. దీన్ని ల్యాబ్ పరీక్షా పద్ధతి మరియు పూర్తి నివేదిక ఆధారంగా అర్థం చేసుకోవాలి.",
        "हिन्दी": "यह हीमोग्लोबिन विश्लेषण उपकरण की रिपोर्ट में दिखाई देने वाला एक पीक है। इसकी व्याख्या प्रयोगशाला की विधि और पूरी रिपोर्ट के आधार पर की जानी चाहिए।",
    },
    "Foetal Hb": {
        "English": "Measures fetal hemoglobin, a type of hemoglobin normally found in higher amounts before birth and in small amounts in many adults.",
        "తెలుగు": "పిండ దశలో ఎక్కువగా ఉండే హీమోగ్లోబిన్ రకమైన ఫీటల్ హీమోగ్లోబిన్ స్థాయిని కొలుస్తుంది. పెద్దవారిలో కూడా కొద్దిపాటి పరిమాణం ఉండవచ్చు.",
        "हिन्दी": "यह भ्रूणीय हीमोग्लोबिन मापता है, जो जन्म से पहले अधिक मात्रा में होता है और कई वयस्कों में थोड़ी मात्रा में पाया जा सकता है।",
    },
    "Urine Glucose": {
        "English": "Checks whether glucose (sugar) is present in urine. The result should be considered alongside blood glucose and other clinical information.",
        "తెలుగు": "మూత్రంలో గ్లూకోజ్ (చక్కెర) ఉందో లేదో పరీక్షిస్తుంది. ఫలితాన్ని రక్తంలో చక్కెర స్థాయి మరియు ఇతర వైద్య సమాచారంతో కలిపి అర్థం చేసుకోవాలి.",
        "हिन्दी": "यह जाँचता है कि मूत्र में ग्लूकोज़ (शुगर) मौजूद है या नहीं। परिणाम को रक्त शर्करा और अन्य चिकित्सकीय जानकारी के साथ समझना चाहिए।",
    },
    "Urine Protein": {
        "English": "Checks whether protein is present in urine. Protein in urine may need further assessment depending on the amount and clinical context.",
        "తెలుగు": "మూత్రంలో ప్రోటీన్ ఉందో లేదో పరీక్షిస్తుంది. దాని పరిమాణం మరియు ఆరోగ్య పరిస్థితిని బట్టి మరింత పరిశీలన అవసరమవచ్చు.",
        "हिन्दी": "यह जाँचता है कि मूत्र में प्रोटीन मौजूद है या नहीं। इसकी मात्रा और स्वास्थ्य स्थिति के अनुसार आगे जाँच की आवश्यकता हो सकती है।",
    },
    "Urine Ketone": {
        "English": "Checks for ketones in urine. Ketones can appear when the body uses fat for energy instead of glucose.",
        "తెలుగు": "మూత్రంలో కీటోన్లు ఉన్నాయో లేదో పరీక్షిస్తుంది. గ్లూకోజ్‌కు బదులుగా శరీరం కొవ్వును శక్తిగా ఉపయోగించినప్పుడు కీటోన్లు ఏర్పడవచ్చు.",
        "हिन्दी": "यह मूत्र में कीटोन की जाँच करता है। जब शरीर ग्लूकोज़ के बजाय वसा का उपयोग ऊर्जा के लिए करता है, तब कीटोन बन सकते हैं।",
    },
    "Bilirubin": {
        "English": "Checks for bilirubin, a yellow substance produced when red blood cells break down.",
        "తెలుగు": "ఎర్ర రక్త కణాలు విచ్ఛిన్నమైనప్పుడు ఏర్పడే పసుపు పదార్థమైన బిలిరుబిన్‌ను పరీక్షిస్తుంది.",
        "हिन्दी": "यह बिलीरुबिन की जाँच करता है, जो लाल रक्त कोशिकाओं के टूटने पर बनने वाला पीला पदार्थ है।",
    },
    "Urobilinogen": {
        "English": "Measures urobilinogen, a substance formed when intestinal bacteria process bilirubin.",
        "తెలుగు": "పేగుల్లోని బ్యాక్టీరియా బిలిరుబిన్‌ను ప్రాసెస్ చేసినప్పుడు ఏర్పడే యూరోబిలినోజెన్‌ను కొలుస్తుంది.",
        "हिन्दी": "यह यूरोबिलिनोजेन मापता है, जो आँतों के बैक्टीरिया द्वारा बिलीरुबिन को संसाधित करने पर बनता है।",
    },
    "Nitrite": {
        "English": "Checks for nitrite in urine. Its presence can suggest certain bacterial urinary infections, but a negative result does not rule them out.",
        "తెలుగు": "మూత్రంలో నైట్రైట్ ఉందో లేదో పరీక్షిస్తుంది. ఇది కొన్ని బ్యాక్టీరియా మూత్ర ఇన్ఫెక్షన్లకు సూచన కావచ్చు; అయితే నెగటివ్ ఫలితం ఇన్ఫెక్షన్ లేదని పూర్తిగా నిర్ధారించదు.",
        "हिन्दी": "यह मूत्र में नाइट्राइट की जाँच करता है। इसकी मौजूदगी कुछ बैक्टीरियल मूत्र संक्रमणों का संकेत हो सकती है, लेकिन नकारात्मक परिणाम संक्रमण को पूरी तरह खारिज नहीं करता।",
    },
    "pH": {
        "English": "Measures how acidic or alkaline the urine is.",
        "తెలుగు": "మూత్రం ఎంత ఆమ్లత్వం లేదా క్షారత్వం కలిగి ఉందో కొలుస్తుంది.",
        "हिन्दी": "यह मापता है कि मूत्र कितना अम्लीय या क्षारीय है।",
    },
    "Specific Gravity": {
        "English": "Measures how concentrated the urine is compared with water.",
        "తెలుగు": "నీటితో పోలిస్తే మూత్రం ఎంత గాఢంగా ఉందో కొలుస్తుంది.",
        "हिन्दी": "यह पानी की तुलना में मूत्र की सांद्रता को मापता है।",
    },
    "Pus Cells": {
        "English": "Measures white blood cells seen in urine under a microscope. Their presence may occur with inflammation or infection.",
        "తెలుగు": "మైక్రోస్కోప్ ద్వారా మూత్రంలో కనిపించే తెల్ల రక్త కణాలను కొలుస్తుంది. ఇవి వాపు లేదా ఇన్ఫెక్షన్ సమయంలో కనిపించవచ్చు.",
        "हिन्दी": "यह माइक्रोस्कोप से मूत्र में दिखाई देने वाली सफेद रक्त कोशिकाओं को मापता है। ये सूजन या संक्रमण में दिखाई दे सकती हैं।",
    },
    "Red Cells": {
        "English": "Checks for red blood cells in urine under a microscope.",
        "తెలుగు": "మైక్రోస్కోప్ ద్వారా మూత్రంలో ఎర్ర రక్త కణాలు ఉన్నాయో లేదో పరిశీలిస్తుంది.",
        "हिन्दी": "यह माइक्रोस्कोप से मूत्र में लाल रक्त कोशिकाओं की मौजूदगी की जाँच करता है।",
    },
    "Epithelial Cells": {
        "English": "Checks for cells from the lining of the urinary tract that may appear in urine.",
        "తెలుగు": "మూత్ర మార్గం లోపలి పొర నుండి వచ్చిన కణాలు మూత్రంలో ఉన్నాయో లేదో పరిశీలిస్తుంది.",
        "हिन्दी": "यह मूत्र में मूत्र मार्ग की अंदरूनी परत से आई कोशिकाओं की जाँच करता है।",
    },
    "Casts": {
        "English": "Checks for tiny tube-shaped structures formed in kidney tubules and seen in urine under a microscope. Their type can be important for interpretation.",
        "తెలుగు": "మూత్రపిండాల సూక్ష్మ నాళాల్లో ఏర్పడి మూత్రంలో కనిపించే చిన్న గొట్టం ఆకారపు నిర్మాణాలను పరిశీలిస్తుంది. వాటి రకాన్ని బట్టి అర్థం మారవచ్చు.",
        "हिन्दी": "यह किडनी की नलिकाओं में बनने वाली छोटी बेलनाकार संरचनाओं की जाँच करता है, जो मूत्र में दिखाई दे सकती हैं। उनका प्रकार महत्वपूर्ण होता है।",
    },
    "Crystals": {
        "English": "Checks for crystals in urine. Their type and amount may be relevant when assessing urine and kidney stone risk.",
        "తెలుగు": "మూత్రంలో స్ఫటికాలు ఉన్నాయో లేదో పరిశీలిస్తుంది. వాటి రకం మరియు పరిమాణం మూత్రం మరియు మూత్రపిండ రాళ్ల ప్రమాదాన్ని అంచనా వేయడంలో ఉపయోగపడవచ్చు.",
        "हिन्दी": "यह मूत्र में क्रिस्टल की जाँच करता है। उनका प्रकार और मात्रा मूत्र तथा किडनी की पथरी के जोखिम का आकलन करने में उपयोगी हो सकते हैं।",
    },
    "Amorphous Material": {
        "English": "Refers to non-crystalline particles seen in urine under a microscope. Their significance depends on the type and sample conditions.",
        "తెలుగు": "మైక్రోస్కోప్‌లో మూత్రంలో కనిపించే స్ఫటిక ఆకారం లేని కణాలను సూచిస్తుంది. వాటి ప్రాముఖ్యత రకం మరియు నమూనా పరిస్థితులపై ఆధారపడి ఉంటుంది.",
        "हिन्दी": "यह मूत्र में माइक्रोस्कोप से दिखाई देने वाले बिना निश्चित क्रिस्टल आकार के कणों को दर्शाता है। उनका महत्व प्रकार और नमूने की स्थिति पर निर्भर करता है।",
    },
    "Chloride": {
        "English": "An electrolyte that helps maintain fluid balance and supports normal nerve and muscle function.",
        "తెలుగు": "శరీరంలో ద్రవ సమతుల్యతను కాపాడటానికి మరియు నరాలు, కండరాల పనితీరుకు సహాయపడే ఎలక్ట్రోలైట్.",
        "हिन्दी": "यह एक इलेक्ट्रोलाइट है, जो शरीर में तरल संतुलन बनाए रखने और नसों तथा मांसपेशियों के कार्य में मदद करता है।",
    },
})


DEFAULT_EXPLANATIONS = {
    "English": "A simple explanation for this test is not available yet.",
    "తెలుగు": "ఈ పరీక్షకు సంబంధించిన సరళమైన వివరణ ప్రస్తుతం అందుబాటులో లేదు.",
    "हिन्दी": "इस जाँच का सरल विवरण अभी उपलब्ध नहीं है।",
}




def get_explanations(test_name):
    """
    Return explanations in English, Telugu and Hindi.
    Supports direct names, case-insensitive matching,
    and alternate T3/T4 canonical names.
    """

    if not test_name:
        return DEFAULT_EXPLANATIONS

    normalized_name = test_name.strip().lower()

    # Direct match
    if test_name in TEST_EXPLANATIONS:
        return TEST_EXPLANATIONS[test_name]

    # Case-insensitive match
    for name, explanations in TEST_EXPLANATIONS.items():
        if name.lower() == normalized_name:
            return explanations

    # Alternate canonical names
    aliases = {
        "t3 - triiodothyronine": "T3",
        "t4 - thyroxine": "T4",
    }

    mapped_name = aliases.get(normalized_name)

    if mapped_name:
        return TEST_EXPLANATIONS[mapped_name]

    # Fallback when no explanation exists
    return DEFAULT_EXPLANATIONS


def get_explanation(test_name, language="English"):
    """
    Return an explanation in the requested language.
    """

    explanations = get_explanations(test_name)

    return explanations.get(
        language,
        explanations["English"]
    )

# =========================================================
# DYNAMIC EXPLANATION GENERATION USING GEMINI
# =========================================================

DYNAMIC_EXPLANATION_MODEL = "gemini-3.5-flash-lite"

UNIDENTIFIED_EXPLANATIONS = {
    "English": (
        "This test could not be confidently identified. "
        "Please check the test name with the laboratory "
        "or a healthcare professional."
    ),
    "తెలుగు": (
        "ఈ పరీక్షను ఖచ్చితంగా గుర్తించలేకపోయాము. "
        "దయచేసి పరీక్ష పేరును ల్యాబ్ లేదా వైద్య నిపుణులతో "
        "ధృవీకరించండి."
    ),
    "हिन्दी": (
        "इस जाँच की सही पहचान नहीं हो सकी। "
        "कृपया जाँच का नाम प्रयोगशाला या स्वास्थ्य विशेषज्ञ "
        "से सत्यापित करें।"
    ),
}


def get_or_generate_explanations(test_name):
    """
    1. Check existing static explanations.
    2. Check MongoDB cache.
    3. Generate explanations using Gemini.
    4. Validate and cache successful results.
    5. Return a safe notice if identification fails.
    """

    if not test_name:
        return UNIDENTIFIED_EXPLANATIONS

    test_name = str(test_name).strip()

    # -----------------------------------------------------
    # CHECK EXISTING EXPLANATION DICTIONARY
    # -----------------------------------------------------

    existing = get_explanations(test_name)

    if existing != DEFAULT_EXPLANATIONS:
        return existing

    normalized_name = re.sub(
        r"\s+",
        " ",
        test_name.lower()
    ).strip()

    # -----------------------------------------------------
    # CHECK MONGODB CACHE
    # -----------------------------------------------------

    try:
        cached = db.test_explanations.find_one({
            "normalized_test_name": normalized_name,
            "identified": True,
        })

        if cached:
            explanations = cached.get("explanations")

            if (
                isinstance(explanations, dict)
                and all(
                    isinstance(explanations.get(language), str)
                    and explanations[language].strip()
                    for language in ["English", "తెలుగు", "हिन्दी"]
                )
            ):
                return explanations

    except Exception as error:
        print("Explanation cache read error:", error)

    # -----------------------------------------------------
    # CHECK GEMINI API KEY
    # -----------------------------------------------------

    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        print("Gemini API key is not configured.")
        return UNIDENTIFIED_EXPLANATIONS

    # -----------------------------------------------------
    # GENERATE EXPLANATIONS
    # -----------------------------------------------------

    prompt = f"""
You are a careful medical laboratory education assistant.

A laboratory report contains this test name:

TEST NAME: {test_name}

Your task is to identify this test and explain what it measures.

Return a JSON object with exactly these fields:

{{
    "identified": true,
    "English": "Simple explanation in English",
    "తెలుగు": "Simple explanation in Telugu",
    "हिन्दी": "Simple explanation in Hindi"
}}

IMPORTANT RULES:

1. Explain what the test measures, not what the patient's
   result means.
2. Use simple language suitable for ordinary users.
3. Preserve standard medical terminology where necessary.
4. Do not diagnose any disease.
5. Do not prescribe medicines or treatments.
6. Do not invent reference ranges.
7. Do not infer a patient's health condition.
8. Do not guess the meaning of an ambiguous abbreviation.
9. If the test cannot be confidently identified from its name,
   set "identified" to false.
10. If identified is false, provide a short explanation in all
    three languages stating that the test needs verification.
11. Return valid JSON only. Do not use Markdown fences.
"""

    try:

        client = genai.Client(api_key=api_key)

        response = client.models.generate_content(
            model=DYNAMIC_EXPLANATION_MODEL,
            contents=prompt,
            config=types.GenerateContentConfig(
                temperature=0.1,
                max_output_tokens=700,
                response_mime_type="application/json",
            ),
        )

        if not response.text:
            raise ValueError("Gemini returned an empty response.")

        result = json.loads(response.text)

        identified = result.get("identified")

        if not isinstance(identified, bool):
            raise ValueError("Invalid identification status.")

        explanations = {
            "English": result.get("English"),
            "తెలుగు": result.get("తెలుగు"),
            "हिन्दी": result.get("हिन्दी"),
        }

        # -------------------------------------------------
        # VALIDATE ALL THREE LANGUAGES
        # -------------------------------------------------

        for language, explanation in explanations.items():

            if (
                not isinstance(explanation, str)
                or not explanation.strip()
            ):
                raise ValueError(
                    f"Missing explanation for {language}."
                )

        # -------------------------------------------------
        # UNKNOWN OR UNCERTAIN TEST
        # -------------------------------------------------

        if not identified:
            return UNIDENTIFIED_EXPLANATIONS

        # -------------------------------------------------
        # SAVE SUCCESSFUL EXPLANATION IN MONGODB
        # -------------------------------------------------

        db.test_explanations.update_one(
            {
                "normalized_test_name": normalized_name
            },
            {
                "$set": {
                    "test_name": test_name,
                    "normalized_test_name": normalized_name,
                    "identified": True,
                    "explanations": explanations,
                    "source": "Gemini",
                }
            },
            upsert=True,
        )

        return explanations

    except Exception as error:

        print(
            f"Dynamic explanation error for {test_name}:",
            error
        )

        return UNIDENTIFIED_EXPLANATIONS

