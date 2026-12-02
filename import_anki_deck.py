import argparse
import html
import json
import re
import sqlite3
import zipfile
from collections import Counter, defaultdict
from pathlib import Path, PurePosixPath


DECK_NAME = "The_Delights_of_Learning_Turkish_Vocabulary__Sentences.apkg"
MODEL_NAME = "The Delights of Learning Turkish"
AUDIO_PATTERN = re.compile(r"\[sound:([^\]]+)\]")
TAG_PATTERN = re.compile(r"<[^>]+>")
CATEGORY_RULES = [
    ("numbers-amounts", "Numbers & amounts", re.compile(r"\b(number|zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|billion|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|once|twice|half|quarter|pair|dozen|percent|percentage|few|several|many|amount|quantity|measure|double|single|multiple|plenty|enough)\b", re.I)),
    ("family-people", "Family & people", re.compile(r"\b(family|mother|father|brother|sister|parent|child|children|son|daughter|grandmother|grandfather|grandchild|uncle|aunt|cousin|friend|friendship|husband|wife|boy|girl|man|woman|person|people|guest|stranger|adult|baby|relative|neighbor|neighbour|elder brother|elder sister|boyfriend|girlfriend|spouse|darling|male|female|sir|madam|mr\.?|mrs\.?|miss|marry|married|wedding|divorce)\b", re.I)),
    ("family-people", "Family & people", re.compile(r"\b(family|mother|father|brother|sister|parent|child|children|son|daughter|grandmother|grandfather|grandchild|uncle|aunt|cousin|friend|friendship|husband|wife|boy|girl|man|woman|person|people|guest|stranger|adult|baby|relative|neighbor|neighbour|elder brother|elder sister|marry|married|wedding|divorce)\b", re.I)),
    ("roles-professions", "Roles & professions", re.compile(r"\b(actor|actress|artist|author|barber|butcher|baker|cook|farmer|gardener|driver|pilot|policeman|police officer|soldier|singer|musician|dancer|painter|writer|secretary|cashier|waiter|waitress|shopkeeper|mechanic|plumber|carpenter|electrician|nurse|doctor|dentist|judge|president|minister|king|queen|prince|princess|captain|athlete|coach|guard|porter|servant|housewife|businessman|businesswoman|profession|occupation|career)\b", re.I)),
    ("body-health", "Body & health", re.compile(r"\b(body|head|face|hand|foot|feet|footstep|leg|arm|eye|ear|nose|mouth|tooth|teeth|heart|stomach|back|knee|finger|shoulder|hair|skin|blood|lung|kidney|liver|ankle|wrist|throat|brain|elbow|lip|tongue|neck|pain|ache|sick|ill|hospital|medicine|health|healthy|fever|cough|injury|hurt|tired|pregnant|die|death|alive|plaster|ankle)\b", re.I)),
    ("clothes-care", "Clothes & personal care", re.compile(r"\b(clothes|clothing|shirt|trousers|pants|dress|skirt|coat|jacket|shoe|shoes|sock|socks|hat|scarf|glove|gloves|pocket|wear|wearing|fashion|haircut|shave|soap|shampoo|towel|toothbrush|toothpaste|comb|makeup|beauty|beautiful|handsome|ugly|tall|short|thin|fat|blond|blonde|beard|moustache)\b", re.I)),
    ("home-daily", "Home & daily life", re.compile(r"\b(home|house|apartment|block of flats|building|room|bedroom|bathroom|kitchen|door|window|bed|chair|table|sofa|furniture|lamp|light bulb|bulb|wall|floor|ceiling|roof|key|cupboard|closet|mirror|blanket|pillow|curtain|carpet|washing machine|refrigerator|fridge|clean|cleaning|wash|washing|sweep|broom|rent|tenant|yard|balcony|stairs|elevator|lift|diary|agenda|calendar|address|telephone|phone|television|radio|appliance|appliances)\b", re.I)),
    ("work-study", "Work & study", re.compile(r"\b(work|job|office|school|study|studying|learn|learning|teach|teacher|student|business|company|worker|engineer|lawyer|meeting|exam|lesson|class|university|professor|career|profession|occupation|boss|colleague|homework|factory|employee|employer|salary|wage|interview|computer|desk|bookstore)\b", re.I)),
    ("money-shopping", "Money & shopping", re.compile(r"\b(buy|buying|sell|selling|shop|shopping|store|shopkeeper|price|money|cash|cheap|expensive|cost|pay|payment|wallet|purse|market|bill|coin|bank|customer|merchant|discount|receipt|change|credit|debt|rich|poor|afford|spend|spending|save|saving|sale|purchase|piece|unit|quantity|measure|amount|half|quarter|dozen|pair|single|double)\b", re.I)),
    ("places-travel", "Places & travel", re.compile(r"\b(street|road|avenue|path|station|airport|bus|train|airplane|plane|ship|boat|ticket|travel|trip|journey|country|city|town|village|hotel|map|direction|left|right|straight|north|south|east|west|museum|border|bridge|port|stop|traffic|car|taxi|bicycle|bike|drive|walk|walkway|passport|luggage|suitcase|tourist|tourism|abroad|arrive|departure|destination|square|park|capital city|region|district|plot|land|continent|island|Europe|Asia|Africa|America|Germany|Bulgaria|Iraq|Syria|Turkey|Türkiye|Finland|Ankara|Istanbul|Bosphorus|Boğaziçi|Bulgaristan|Almanya|Amerika|Asya|Avrupa)\b", re.I)),
    ("objects-tools", "Objects & tools", re.compile(r"\b(object|item|tool|device|machine|equipment|vehicle|wallet|purse|knife|glass|cup|plate|fork|spoon|bowl|bottle|bag|umbrella|paper|envelope|stamp|box|package|card|battery|wire|switch|button|camera|computer|screen|keyboard|printer|rope|paint|brush|toothbrush|comb|book|pen|pencil|notebook|shelf|suitcase|bicycle|watch|clock|jewelry|bracelet|ring|necklace|cigarette|alcohol|beer|wine|tobacco|fuel|petrol|gas|toolbox|hammer|nail|needle|thread|fabric|cotton|wool|plastic|metal|wood|iron|steel|gold|silver|copper|stone|brick|concrete)\b", re.I)),
    ("places-countries", "Countries & regions", re.compile(r"\b(Germany|Bulgaria|Iraq|Syria|Turkey|Türkiye|Finland|America|Europe|Asia|Africa|Australia|Canada|France|Italy|Spain|Russia|England|Britain|China|Japan|India|Iran|Greece|Poland|Holland|Netherlands|Sweden|Norway|Denmark|Ankara|Istanbul|Boğaziçi|Bosphorus|Almanya|Bulgaristan|Amerika|Asya|Avrupa|Irak|Suriye)\b", re.I)),
    ("materials-colors", "Materials & colors", re.compile(r"\b(color|colour|red|blue|yellow|orange|purple|pink|brown|black|white|grey|gray|green|beige|gold|silver|copper|iron|steel|wood|wooden|plastic|glass|cotton|wool|silk|leather|rubber|paper|paint|mud|clay|sand|brick|stone|material|fabric|metal)\b", re.I)),
    ("ideas-information", "Ideas & information", re.compile(r"\b(knowledge|information|idea|reason|reasoning|courage|success|failure|problem|solution|opinion|advice|application|request|result|difference|effect|example|fact|point|subject|cause|purpose|condition|chance|opportunity|relationship|system|rule|justice|republic|republican|application|answer|choice|decision|plan|memory|information|skill|ability|experience|experience|education|news|truth|lie|secret|surprise|event|case|example|situation|method|way)\b", re.I)),
    ("nature-weather", "Nature & weather", re.compile(r"\b(tree|flower|animal|bird|dog|cat|horse|cow|sheep|goat|insect|fish|sea|ocean|mountain|river|lake|forest|rain|wind|weather|cloud|sun|snow|plant|garden|field|earth|nature|environment|sky|star|moon|forest|grass|stone|rock|sand|beach|island|fire|water|ice|season|spring|summer|autumn|fall|winter|hot|cold|warm|cool|dry|wet|green|grow|planting|farm|farmer|wild|natural|pollution|earthquake|storm)\b", re.I)),
    ("time-routine", "Time & routines", re.compile(r"\b(time|day|week|month|year|morning|evening|night|today|tomorrow|yesterday|hour|minute|second|early|late|always|usually|sometimes|often|never|daily|weekly|monthly|yearly|date|calendar|weekend|weekday|holiday|birthday|age|old|young|before|after|during|while|now|soon|later|recently|past|future|schedule|clock|watch|noon|midnight|sunrise|sunset)\b", re.I)),
    ("arts-leisure", "Arts & free time", re.compile(r"\b(game|play|sport|football|soccer|basketball|tennis|swim|swimming|music|song|dance|dancing|movie|film|cinema|theater|theatre|art|painting|draw|drawing|photograph|photo|hobby|holiday|vacation|picnic|party|celebrate|celebration|concert|instrument|guitar|piano|sing|singing|read|reading|magazine|newspaper|television|tv|radio|show|performance|fun|funny|boring|interesting)\b", re.I)),
    ("feelings-ideas", "Feelings & ideas", re.compile(r"\b(feel|feeling|happy|sad|angry|afraid|fear|love|like|hate|hope|wish|want|need|think|thought|believe|wonder|worry|remember|forget|memory|opinion|idea|mind|understand|know|knowingly|surprise|surprised|excited|bored|lonely|calm|proud|shame|regret|care|interest|prefer|imagine|dream|decide|decision|plan|reason|meaning|important|possible|impossible|easy|difficult|hard|strange|surprising)\b", re.I)),
    ("language-conversation", "Language & conversation", re.compile(r"\b(word|language|speak|speaking|talk|talking|say|tell|ask|answer|question|reply|conversation|listen|hear|sound|voice|letter|write|writing|read|reading|translate|translation|meaning|pronounce|pronunciation|hello|hi|goodbye|please|thank you|thanks|sorry|excuse me|welcome|greeting|expression|sentence|name|call|message|phone|telephone|email|new|news|story|truth|lie|promise|agree|disagree|explain|describe|discuss|shout|whisper)\b", re.I)),
    ("society-culture", "Society & culture", re.compile(r"\b(government|president|minister|politics|political|law|legal|court|police|army|war|peace|religion|god|mosque|church|culture|custom|tradition|history|historical|nation|national|society|community|public|private|rule|right|freedom|election|vote|news|newspaper|festival|ceremony|flag|capital|language|united|world|global|organization|organization|authority|crime|criminal|prison|justice|education|population|citizen|foreign|local|race|ethnic|sex|gender|marriage|married)\b", re.I)),
]

PRECISE_CATEGORY_RULES = [
    ("numbers-amounts", "Numbers & amounts", re.compile(r"\b(number|zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|billion|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|once|twice|half|quarter|pair|dozen|percent|percentage|few|several|many|amount|quantity|measure|double|single|multiple|plenty|enough)\b", re.I)),
    ("food-meals", "Food & meals", re.compile(r"\b(food|eat|drink|meal|bread|soup|fruit|vegetable|coffee|tea|restaurant|hungry|taste|dish|rice|cheese|meat|fish|egg|milk|breakfast|lunch|dinner|snack|grocery|salt|sugar|spicy|sweet|bitter|sour|recipe|bake|boil|fry|flour|butter|yogurt|dessert|menu|pear|apple|banana|orange|lemon|grape|strawberry|blackberry|tomato|potato|onion|garlic|pepper|honey|steak|pastry|wheat|chocolate|chips|baklava|börek|spice|herb|oil|vinegar|jam|bean|nut|almond|olive|sausage|chicken|turkey|lamb|beef|pork|cream|cake|cookie|biscuit|candy|cherry|watermelon|melon|peach|plum|apricot|cucumber|carrot|cabbage|lettuce|mushroom|corn|maize|cips|çay|ekmek|kahve|çorba|köfte|makarna|meyve)\b", re.I)),
    ("places-travel", "Places & travel", re.compile(r"\b(entrance|entry|exit|arrival|departure|boulevard|seaside|shore|coast|castle|tower|garage|florist|greengrocer|hairdresser|library|pharmacy|chemist|corner|center|centre|view|tour|route|entrance|kale|kule|kıyı|bulvar|çıkış|giriş|merkez|manzara|gezi)\b", re.I)),
    ("roles-professions", "Roles & professions", re.compile(r"\b(actor|actress|artist|author|barber|butcher|baker|farmer|gardener|driver|pilot|policeman|police officer|soldier|singer|musician|dancer|painter|writer|secretary|cashier|mechanic|plumber|carpenter|electrician|nurse|doctor|dentist|judge|president|minister|king|queen|prince|princess|captain|athlete|coach|guard|porter|servant|housewife|businessman|businesswoman|profession|occupation|career)\b", re.I)),
    ("places-countries", "Countries & regions", re.compile(r"\b(Germany|Bulgaria|Iraq|Syria|Turkey|Türkiye|Finland|America|Europe|Asia|Africa|Australia|Canada|France|Italy|Spain|Russia|England|Britain|China|Japan|India|Iran|Greece|Poland|Holland|Netherlands|Sweden|Norway|Denmark|Ankara|Istanbul|Boğaziçi|Bosphorus|Almanya|Bulgaristan|Amerika|Asya|Avrupa|Irak|Suriye|region|district|area|continent|island|republic|province|state|capital city)\b", re.I)),
    ("food-meals", "Food & meals", re.compile(r"\b(pear|apple|banana|orange|lemon|grape|strawberry|blackberry|tomato|potato|onion|garlic|pepper|honey|steak|pastry|wheat|chocolate|chips|baklava|börek|spice|herb|oil|vinegar|jam|bean|nut|almond|olive|sausage|chicken|turkey|lamb|beef|pork|cream|cake|cookie|biscuit|candy|cherry|watermelon|melon|peach|plum|apricot|cucumber|carrot|cabbage|lettuce|mushroom|corn|maize)\b", re.I)),
    ("body-health", "Body & health", re.compile(r"\b(lung|kidney|liver|ankle|wrist|throat|brain|elbow|lip|tongue|neck|footstep|toothache|headache|plaster|pharmacy|chemist|medicine|illness|disease|health|healthy|injury|pregnant|birth|born|death|alive)\b", re.I)),
    ("home-daily", "Home & daily life", re.compile(r"\b(light bulb|bulb|block of flats|apartment|appliances|white goods|teapot|kettle|diary|agenda|file|folder|document|shower|rubbish bin|trash can|housework|real estate|landlord|homeowner|electricity|frame|sheet|curtain|bedding)\b", re.I)),
    ("objects-tools", "Objects & tools", re.compile(r"\b(object|item|tool|device|machine|equipment|vehicle|wallet|purse|knife|glass|cup|plate|fork|spoon|bowl|bottle|bag|umbrella|paper|envelope|stamp|box|package|card|battery|wire|switch|button|camera|computer|screen|keyboard|printer|rope|brush|toothbrush|comb|book|pen|pencil|notebook|shelf|watch|clock|jewelry|bracelet|ring|necklace|cigarette|toolbox|hammer|nail|needle|thread|utensil|appliance|license|permit|ball|toy|radio|television|phone|telephone|belonging|belongings|thing|stuff|handful|piece)\b", re.I)),
    ("materials-colors", "Materials & colors", re.compile(r"\b(material|cotton|wool|silk|leather|rubber|plastic|metal|wood|wooden|iron|steel|gold|silver|copper|stone|brick|concrete|paint|mud|clay|sand|fabric|color|colour|red|blue|yellow|orange|purple|pink|brown|black|white|grey|gray|green|beige)\b", re.I)),
    ("ideas-information", "Ideas & information", re.compile(r"\b(knowledge|information|idea|reason|reasoning|courage|success|failure|problem|solution|opinion|advice|application|request|result|difference|effect|example|fact|point|subject|cause|purpose|condition|chance|opportunity|relationship|system|rule|justice|answer|choice|decision|plan|memory|skill|ability|experience|secret|surprise|event|case|situation|method|meaning|behavior|childhood|universe|bet|joke|humor)\b", re.I)),
    ("animals-plants", "Animals & plants", re.compile(r"\b(animal|bird|dog|cat|horse|cow|sheep|goat|insect|fish|pine|pine tree|plant|flower|tree|seed|leaf|leaves|root|branch|bush|rose|oak|pet|puppy|kitten|duck|goose|bee|butterfly|spider|snake|wolf|fox|bear|lion|tiger|elephant|monkey|rabbit|mouse|rat|donkey|camel|deer|frog|turtle|whale|dolphin|eagle|crow|pigeon|nest|feather|tail|fur|crop|harvest)\b", re.I)),
    ("time-routine", "Time & routines", re.compile(r"\b(january|february|march|april|may|june|july|august|september|october|november|december|monday|tuesday|wednesday|thursday|friday|saturday|sunday|weekend|weekday|calendar|date|noon|midnight|sunrise|sunset|century|decade)\b", re.I)),
    ("arts-leisure", "Arts & free time", re.compile(r"\b(jazz|entertainment|childhood|actor|actress|poem|poetry|novel|theater|theatre|concert|performance|joke|humor|hobby|pastime|chess|guitar|piano|song|dance|dancing)\b", re.I)),
    ("clothes-care", "Clothes & personal care", re.compile(r"\b(blouse|undershirt|underwear|sweater|jumper|panties|underpants|swimsuit|sunglasses|spectacles|lipstick|shorts|suit|collar|garment|vest|wardrobe|handkerchief|scarf|glasses)\b", re.I)),
    ("home-daily", "Home & daily life", re.compile(r"\b(wardrobe|broom|vase|fireplace|candle|armchair|sink|rug|lock|cupboard|teapot|closet|dirty dishes|rubbish|trash|bin|garage|apartment|heating|light|key|faucet|tap|stove|oven|kettle|lamp|household|furniture)\b", re.I)),
    ("food-meals", "Food & meals", re.compile(r"\b(casserole|meatball|pasta|macaroni|tangerine|parsley|appetizer|mussel|eggplant|aubergine|salad|sandwich|lemonade|dessert|pastry|chocolate|bread|tea|meal|food|cereal|beverage|drink|snack|sauce|syrup|baklava|börek|köfte|makarna|maydanoz|midye|patlıcan|limonata)\b", re.I)),
    ("body-health", "Body & health", re.compile(r"\b(flu|prescription|temperature|heat|illness|sickness|diet|toothache|headache|fever|cough|injury|health|healthcare|clinic|pharmacy|pharmacist|remedy|symptom|pulse|breath|temperature|sıcaklık|grip|reçete)\b", re.I)),
    ("work-study", "Work & study", re.compile(r"\b(estate agent|mail carrier|postman|architect|manager|salesperson|florist|greengrocer|hairdresser|industry|project|course|duty|task|assignment|report|office|profession|business|job|work|architect|mimar|müdür|çiçekçi|manav|tercüman)\b", re.I)),
    ("places-travel", "Places & travel", re.compile(r"\b(Ireland|Scotland|Switzerland|Cyprus|Portugal|boulevard|seaside|coast|passage|entrance|exit|arrival|flight|route|center|centre|view|tour|castle|tower|pool|shore|horizon|bulvar|İrlanda|İskoçya|İsviçre|Kıbrıs|Portekiz|pasaj|giriş|çıkış|kale|kule|kıyı|ufuk|havuz|uçuş|manzara|gezi)\b", re.I)),
    ("ideas-information", "Ideas & information", re.compile(r"\b(kind|type|variety|duty|trust|quality|life|youth|permission|error|mistake|fault|suggestion|complaint|respect|coincidence|order|line|row|queue|turn|degree|token|bet|offer|proposal|choice|behavior|noise|gürültü|çeşit|görev|güven|kalite|gençlik|izin|hata|öneri|saygı|tesadüf|sıra|jeton|bahis)\b", re.I)),
    ("family-people", "Family & people", re.compile(r"\b(mr\.?|mrs\.?|sir|madam|gentleman|lady|host|thief|postal worker|male|female|spouse|boyfriend|girlfriend|darling|beyefendi|hanımefendi|efendim|hırsız|eş|canım)\b", re.I)),
    ("arts-leisure", "Arts & free time", re.compile(r"\b(sports match|match|team|entertainment|jazz|music|theater|theatre|game|caz|maç|takım|eğlence)\b", re.I)),
    ("society-culture", "Society & culture", re.compile(r"\b(nationality|republic|industry|sanayi|milliyet|cumhuriyet|culture|custom|tradition|society|community|world|universe|evren)\b", re.I)),
]


def categorize(record):
    searchable = " ".join((record["english"], record["partOfSpeech"])).lower()
    for category_id, title, pattern in PRECISE_CATEGORY_RULES:
        if pattern.search(searchable):
            return category_id, title
    for category_id, title, pattern in CATEGORY_RULES:
        if pattern.search(searchable):
            return category_id, title

    part_of_speech = record["partOfSpeech"].lower()
    if "verb" in part_of_speech and record["sentenceEnglish"]:
        example = record["sentenceEnglish"].lower()
        for category_id, title, pattern in PRECISE_CATEGORY_RULES:
            if pattern.search(example):
                return category_id, title
    if "proper noun" in part_of_speech:
        return "names-places", "Names & places"
    if "numeral" in part_of_speech:
        return "numbers-amounts", "Numbers & amounts"
    if "verb" in part_of_speech and record["sentenceEnglish"]:
        example = record["sentenceEnglish"].lower()
        for category_id, title, pattern in CATEGORY_RULES:
            if pattern.search(example):
                return category_id, title
    if "adjective" in part_of_speech:
        return "describing-things", "Describing people & things"
    if "verb" in part_of_speech:
        return "actions-movement", "Actions & movement"
    if "adverb" in part_of_speech:
        return "how-things-happen", "How things happen"
    if any(kind in part_of_speech for kind in ("pronoun", "conjunction", "postposition", "interjection", "phrase")):
        return "useful-expressions", "Useful expressions"
    return "everyday-words", "Everyday words"


def plain_text(value):
    value = re.sub(r"<br\s*/?>", " ", value, flags=re.IGNORECASE)
    value = TAG_PATTERN.sub(" ", value)
    value = html.unescape(value)
    return re.sub(r"\s+", " ", value).strip()


def audio_files(value):
    return AUDIO_PATTERN.findall(value)


def safe_filename(value):
    if PurePosixPath(value).name != value or "\\" in value or value in {"", ".", ".."}:
        raise ValueError(f"Unsafe media filename in deck: {value!r}")
    return value


def extract_deck(deck_path, output_dir):
    with zipfile.ZipFile(deck_path) as archive:
        collection_name = "collection.anki21" if "collection.anki21" in archive.namelist() else "collection.anki2"
        connection = sqlite3.connect(":memory:")
        connection.deserialize(archive.read(collection_name))
        cursor = connection.cursor()

        models, = cursor.execute("SELECT models FROM col").fetchone()
        models = json.loads(models)
        model_id, model = next(
            (int(model_id), model)
            for model_id, model in models.items()
            if model["name"] == MODEL_NAME
        )
        field_indexes = {field["name"]: index for index, field in enumerate(model["flds"])}
        required_fields = {
            "Front",
            "Back",
            "Example Sentence (Turkish)",
            "Example Sentence Translation (English)",
            "Example Sentence Literal Translation (English)",
            "Part of Speech",
            "Word Audio",
            "Sentence Audio",
            "Unit",
        }
        missing_fields = required_fields - field_indexes.keys()
        if missing_fields:
            raise ValueError(f"The Anki model is missing expected fields: {sorted(missing_fields)}")

        media_manifest = json.loads(archive.read("media"))
        member_by_filename = {}
        for member_name, filename in media_manifest.items():
            member_by_filename.setdefault(safe_filename(filename), member_name)

        grouped_notes = defaultdict(list)
        needed_audio = set()
        query = "SELECT id, flds FROM notes WHERE mid = ? ORDER BY id"
        for note_id, field_data in cursor.execute(query, (model_id,)):
            fields = field_data.split("\x1f")
            value = lambda name: fields[field_indexes[name]] if field_indexes[name] < len(fields) else ""
            word_audio = audio_files(value("Word Audio"))
            sentence_audio = audio_files(value("Sentence Audio"))
            needed_audio.update(word_audio)
            needed_audio.update(sentence_audio)

            unit_number = plain_text(value("Unit"))
            note_key = str(note_id)
            record = {
                "id": note_key,
                "turkish": plain_text(value("Front")),
                "english": plain_text(value("Back")),
                "partOfSpeech": plain_text(value("Part of Speech")),
                "wordAudio": word_audio,
                "sentenceTurkish": plain_text(value("Example Sentence (Turkish)")),
                "sentenceEnglish": plain_text(value("Example Sentence Translation (English)")),
                "sentenceLiteral": plain_text(value("Example Sentence Literal Translation (English)")),
                "sentenceAudio": sentence_audio,
                "sourceUnit": int(unit_number),
            }
            category_id, category_title = categorize(record)
            record["categoryId"] = category_id
            record["categoryTitle"] = category_title
            grouped_notes[(category_id, category_title)].append(record)

        media_dir = output_dir / "media"
        media_dir.mkdir(parents=True, exist_ok=True)
        reverse_media = {filename: member for filename, member in member_by_filename.items()}
        for filename in sorted(needed_audio):
            safe_filename(filename)
            member_name = reverse_media.get(filename)
            if member_name is None:
                raise ValueError(f"Anki note references media absent from its package: {filename}")
            (media_dir / filename).write_bytes(archive.read(member_name))

        units = []
        ordered_rules = PRECISE_CATEGORY_RULES + CATEGORY_RULES
        category_order = {category_id: index for index, (category_id, _, _) in enumerate(ordered_rules)}
        for category_id, category_title in sorted(grouped_notes, key=lambda category: (category_order.get(category[0], len(category_order)), category[1])):
            records = grouped_notes[(category_id, category_title)]
            vocabulary = []
            sentences = []
            for record in records:
                if record["turkish"] and record["english"]:
                    vocabulary.append({
                        "id": record["id"],
                        "turkish": record["turkish"],
                        "english": record["english"],
                        "partOfSpeech": record["partOfSpeech"],
                        "sourceUnit": record["sourceUnit"],
                        "audio": [f"media/{name}" for name in record["wordAudio"]],
                    })
                if record["sentenceTurkish"] and record["sentenceEnglish"]:
                    sentences.append({
                        "id": record["id"],
                        "turkish": record["sentenceTurkish"],
                        "english": record["sentenceEnglish"],
                        "literalEnglish": record["sentenceLiteral"],
                        "sourceUnit": record["sourceUnit"],
                        "audio": [f"media/{name}" for name in record["sentenceAudio"]],
                    })

            source_units = sorted({record["sourceUnit"] for record in records})
            units.append({
                "id": f"delights-{category_id}",
                "categoryId": category_id,
                "title": category_title,
                "subtitle": f"{len(vocabulary)} words · {len(sentences)} example sentences",
                "focus": category_title,
                "difficultyLevels": source_units,
                "sourceTitle": "The Delights of Learning Turkish",
                "sourceFile": DECK_NAME,
                "vocabulary": vocabulary,
                "sentences": sentences,
            })

        output_path = output_dir / "units.js"
        output_path.write_text(
            "window.TURKISH_UNITS = " + json.dumps(units, ensure_ascii=False, separators=(",", ":")) + ";\n",
            encoding="utf-8",
        )
        connection.close()
        print(f"Imported {sum(len(unit['vocabulary']) for unit in units)} vocabulary notes")
        print(f"Created {len(units)} topical groups with {sum(len(unit['sentences']) for unit in units)} example sentences")
        print("Topic counts:")
        for unit in units:
            print(f"  {unit['title']}: {len(unit['vocabulary'])} words, source units {min(unit['difficultyLevels'])}-{max(unit['difficultyLevels'])}")
        print(f"Copied {len(needed_audio)} referenced audio files to {media_dir}")
        print(f"Wrote {output_path}")


def main():
    parser = argparse.ArgumentParser(description="Import Turkish vocabulary, example sentences, and audio from an Anki package.")
    parser.add_argument("deck", nargs="?", type=Path, default=Path(__file__).with_name(DECK_NAME))
    parser.add_argument("--output", type=Path, default=Path(__file__).parent)
    args = parser.parse_args()
    extract_deck(args.deck, args.output)


if __name__ == "__main__":
    main()