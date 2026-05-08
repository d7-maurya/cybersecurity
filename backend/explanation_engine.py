def generate_explanation(reasons, context_type, mode='normal', lang='en'):
    """
    Generates a human-readable, educational explanation based on the findings.
    Supports 'normal' and 'eli5' modes, and 'en' and 'hinglish' languages.
    """
    if not reasons:
        if lang == 'hinglish':
            return ["Sab sahi hai! Hame koi bada khatra nahi mila."]
        return ["Great job! We detected no significant threats or issues based on our analysis."]
    
    data = {
        'url': {
            'length': {
                'en': {
                    'normal': "This URL is unusually long. Attackers often use long URLs to hide suspicious parts of the link.",
                    'eli5': "This link is way too long, like a super long train. Bad people use long links to hide where they really take you."
                },
                'hinglish': {
                    'normal': "Yeh URL bahut bada hai. Hackers aksar bade links use karte hain taaki woh asli destination chhupa sakein.",
                    'eli5': "Yeh link bahut lamba hai. Chor log bade links use karte hain taaki aapko ullu bana sakein."
                }
            },
            'ip_address': {
                'en': {
                    'normal': "This link uses an IP address instead of a standard domain name. Legitimate websites rarely do this.",
                    'eli5': "This link uses numbers instead of a name. It's like someone giving you coordinates instead of an address. Very fishy!"
                },
                'hinglish': {
                    'normal': "Yeh link IP address use kar raha hai. Asli websites hamesha apna naam (domain) use karti hain.",
                    'eli5': "Isme naam ki jagah numbers hain. Yeh khatarnak ho sakta hai."
                }
            },
            'special_chars': {
                'en': {
                    'normal': "Contains special characters like '@'. This can be used to redirect you to a fake site.",
                    'eli5': "It has weird symbols like '@'. It's a trick to send you to a bad place while making it look okay."
                },
                'hinglish': {
                    'normal': "Isme '@' jaise special symbols hain. Yeh aapko galat website par bhejne ki trick ho sakti hai.",
                    'eli5': "Isme ajeeb symbols hain jo aapko dhoka dene ke liye lagaye gaye hain."
                }
            },
            'suspicious_keywords': {
                'en': {
                    'normal': "Contains words like 'login' or 'verify'. Attackers use these to mimic real login pages.",
                    'eli5': "It uses words like 'login' to make you think it's official. It's pretending to be something it's not."
                },
                'hinglish': {
                    'normal': "Isme 'login' ya 'verify' jaise words hain. Hackers aise words use karte hain taaki aapko lage yeh asli page hai.",
                    'eli5': "Yeh 'login' dikha kar aapka password churane ki koshish kar raha hai."
                }
            },
            'no_https': {
                'en': {
                    'normal': "This link does not use HTTPS. Your connection is not encrypted and is unsafe.",
                    'eli5': "It's missing the 'S' in HTTPS. That 'S' stands for Secure. Without it, your data is out in the open!"
                },
                'hinglish': {
                    'normal': "Yeh link HTTPS use nahi kar raha. Iska matlab aapka connection secure nahi hai.",
                    'eli5': "Isme security ki kami hai. Aapki jaankari koi bhi chura sakta hai."
                }
            },
            'domain_similarity': {
                'en': {
                    'normal': "The domain mimics a well-known brand (e.g., 'amaz0n'). This is a major phishing sign.",
                    'eli5': "It looks like a famous name but with a tiny spelling mistake. Like 'G00gle' instead of 'Google'. Don't fall for it!"
                },
                'hinglish': {
                    'normal': "Yeh domain kisi badi brand ki nakal kar raha hai (jaise 'amaz0n'). Yeh phishing ki nishani hai.",
                    'eli5': "Spelling check karo! Yeh asli website nahi hai, bas us jaisi dikh rahi hai."
                }
            },
            'ml_flagged': {
                'en': {
                    'normal': "Our AI model recognized patterns common in known phishing attacks.",
                    'eli5': "Our smart robot thinks this link looks like a trap it has seen before."
                },
                'hinglish': {
                    'normal': "Hamare AI model ko isme phishing ke patterns mile hain.",
                    'eli5': "Hamari AI keh rahi hai ki yeh link ek dhoka hai."
                }
            }
        },
        'password': {
            'short': {
                'en': {
                    'normal': "Your password is too short. Short passwords are easy to crack.",
                    'eli5': "Your password is too small. It's like a tiny lock that's easy to break."
                },
                'hinglish': {
                    'normal': "Aapka password bahut chhota hai. Isse koi bhi tod sakta hai.",
                    'eli5': "Password bahut chhota hai, isse thoda lamba karo."
                }
            },
            'no_upper': {
                'en': {
                    'normal': "Add uppercase letters to increase complexity.",
                    'eli5': "Use some BIG LETTERS to make it harder to guess."
                },
                'hinglish': {
                    'normal': "Bade akshar (Uppercase) use karein complexity badhane ke liye.",
                    'eli5': "Thode CAPITAL letters dalo, mazboot banega."
                }
            },
            'no_numbers': {
                'en': {
                    'normal': "Numbers add randomness and security.",
                    'eli5': "Throw in some numbers like 1, 2, 3 to mix things up."
                },
                'hinglish': {
                    'normal': "Numbers use karein security badhane ke liye.",
                    'eli5': "Thode numbers bhi dalo."
                }
            },
            'no_special': {
                'en': {
                    'normal': "Special characters ($, !, @) make it much harder to crack.",
                    'eli5': "Add symbols like ! or @. It's like adding a secret ingredient."
                },
                'hinglish': {
                    'normal': "Special characters ($, !, @) use karein taaki password strong bane.",
                    'eli5': "!, @, # jaise symbols use karo, chor pareshan ho jayenge."
                }
            },
            'common_pattern': {
                'en': {
                    'normal': "Avoid common patterns like '1234' or 'qwerty'.",
                    'eli5': "Don't use easy things like '123'. Everyone knows that one!"
                },
                'hinglish': {
                    'normal': "Aise patterns avoid karein jo sab use karte hain (jaise '123456').",
                    'eli5': "Yeh toh bahut easy hai! Kuch alag socho."
                }
            }
        },
        'email': {
            'urgency': {
                'en': {
                    'normal': "Uses urgency words to make you act without thinking.",
                    'eli5': "It's trying to rush you. When you hurry, you make mistakes!"
                },
                'hinglish': {
                    'normal': "Yeh aapko jaldbazi mein galat kadam uthane par majboor kar raha hai.",
                    'eli5': "Yeh aapko dara raha hai taaki aap bina soche click kar dein."
                }
            },
            'sensitive_info': {
                'en': {
                    'normal': "Requests sensitive info like passwords or SSNs.",
                    'eli5': "It's asking for your secrets. Never share your password in an email!"
                },
                'hinglish': {
                    'normal': "Yeh aapse aapki private jaankari maang raha hai.",
                    'eli5': "Apne secrets mat batao! Yeh aapka password chura sakta hai."
                }
            },
            'suspicious_link': {
                'en': {
                    'normal': "Contains suspicious or deceptive links.",
                    'eli5': "There's a hidden trap door in one of those links."
                },
                'hinglish': {
                    'normal': "Is email mein khatarnak links hain.",
                    'eli5': "In links par click mat karna, yeh dhoka hai."
                }
            },
            'greeting': {
                'en': {
                    'normal': "Uses a generic greeting. Legitimate companies usually use your name.",
                    'eli5': "It doesn't even know your name! Real friends use your name."
                },
                'hinglish': {
                    'normal': "Yeh generic greeting use kar raha hai, aapka naam nahi.",
                    'eli5': "Yeh aapko jaanta tak nahi, bas 'Customer' bol raha hai."
                }
            }
        },
        'vulnerability': {
            'SQL Injection': {
                'en': {
                    'normal': "SQL Injection allows attackers to interfere with queries that an application makes to its database.",
                    'eli5': "It's like someone tricking a librarian into giving them all the secret books in the back room."
                },
                'hinglish': {
                    'normal': "SQL Injection se hackers aapke database ki jaankari chura sakte hain.",
                    'eli5': "Yeh aapke database ke saath chhed-chhad karne ki koshish hai."
                }
            },
            'Cross-Site Scripting (XSS)': {
                'en': {
                    'normal': "XSS allows attackers to inject malicious scripts into web pages viewed by other users.",
                    'eli5': "It's like a bad person putting a 'kick me' sign on your back without you knowing."
                },
                'hinglish': {
                    'normal': "XSS ke zariye hackers doosre users ke browser mein galat scripts chala sakte hain.",
                    'eli5': "Yeh aapki website par galat code dalne ki koshish hai."
                }
            },
            'Sensitive Data Exposure': {
                'en': {
                    'normal': "Sensitive data exposure occurs when an application does not adequately protect sensitive information.",
                    'eli5': "It's like leaving your front door unlocked with your wallet on the table."
                },
                'hinglish': {
                    'normal': "Isme aapki private jaankari (jaise passwords) leak hone ka khatra hai.",
                    'eli5': "Aapki secret jaankari khule mein padi hai, koi bhi dekh sakta hai."
                }
            }
        },
        'network': {
            'Open Port': {
                'en': {
                    'normal': "An open port is a communication endpoint that is actively accepting connections. Unnecessary open ports can be security risks.",
                    'eli5': "It's like leaving a window open in your house. It lets fresh air in, but a burglar could also use it!"
                },
                'hinglish': {
                    'normal': "Open port ka matlab hai ki aapke system ka ek rasta khula hai. Faltu ports khule rakhna khatarnak ho sakta hai.",
                    'eli5': "Yeh system ki khuli khidki jaisa hai, jaha se koi bhi andar aa sakta hai."
                }
            },
            'Filtered Port': {
                'en': {
                    'normal': "A filtered port means a firewall or filter is blocking the port. This is a good security sign.",
                    'eli5': "It's like having a screen on your window. Air gets in, but bugs stay out!"
                },
                'hinglish': {
                    'normal': "Filtered port ka matlab hai ki firewall isse protect kar raha hai.",
                    'eli5': "Is raste par security guard khada hai."
                }
            }
        }
    }

    explanations = []
    category_data = data.get(context_type, {})
    
    for reason in reasons:
        reason_data = category_data.get(reason, {})
        lang_data = reason_data.get(lang, reason_data.get('en', {}))
        explanation = lang_data.get(mode, lang_data.get('normal', reason))
        explanations.append(explanation)

    return explanations
