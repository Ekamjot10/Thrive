/* Thrive: foods and cultures for the plate in the Experiment Zone.

   To add a food:    put its name on a line in FOODS. A line is "part shape colour: names".
                     Part is V (vegetables and fruit), G (grains and starches) or P (protein).
                     "Saag~cooked greens" shows the words after ~ as a small explanation.
   To add a culture: put a line in CULTURES under its region, using food names from FOODS.
                     Give it at least 4 V, 2 G and 3 P foods so the plate can be filled. */
(function (root) {
  'use strict';
  var FOODS = `
V leaf #66856a: Spinach, Kale, Collard greens, Callaloo~leafy greens, Cassava leaves, Sweet potato leaves, Amaranth greens, Moringa leaves, Swiss chard, Pumpkin leaves, Taro leaves, Wild greens, Sorrel leaves, Nettles, Molokhia~jute leaves, Bitterleaf, Perilla leaves, Fresh herbs, Lettuce, Grape leaves, Dandelion greens, Watercress, Arugula, Curry leaves
V leaf #6da558: Bok choy, Gai lan~Chinese broccoli, Water spinach, Mustard greens, Saag~cooked greens, Gomen~cooked greens, Sukuma wiki~collards and onion, Gundruk~fermented greens, Fenugreek leaves, Chicory, Turnip greens
V fern #608f50: Fiddleheads, Fern shoots
V kelp #2f7061: Seaweed, Kelp, Sea grapes~a crunchy seaweed, Laverbread~Welsh seaweed, Dulse~red seaweed
V broccoli #4e9a67: Broccoli
V broccoli #fcf2de: Cauliflower
V carrot #e08a5a: Carrots
V carrot #fcf5e9: Daikon~white radish, Parsnips
V beet #a44f6a: Beets, Radishes
V beet #caafd2: Turnips, Rutabaga, Kohlrabi
V tomato #cc5f6b: Tomatoes
V tomato #e08a5a: Persimmons
V tomato #8eb05c: Tomatillos~small green husk fruit
V apple #bd5339: Apples, Pomegranate, Lychee, Quandong~a wild peach
V apple #a2b962: Pears, Guava, Feijoa
V apple #e1b16d: Peaches, Apricots, Nectarines, Quince
V apple #81639f: Plums, Mangosteen, Passion fruit, Star apple
V citrus #dca059: Oranges, Mandarins
V citrus #e0c366: Lemons, Grapefruit, Pomelo
V citrus #9ab85d: Limes, Calamansi~tiny citrus
V berry #6a73b9: Blueberries, Saskatoon berries, Huckleberries, Bilberries
V berry #cc5f6b: Cranberries, Lingonberries, Raspberries, Strawberries, Cherries, Soapberries, Red currants
V berry #e1a46b: Cloudberries, Salmonberries, Sea buckthorn, Golden berries
V berry #604579: Blackberries, Crowberries, Grapes, Açaí, Black currants, Mulberries, Jamun~Java plum
V eggplant #725690: Eggplant
V okra #79a359: Okra
V pepper #cc5f6b: Peppers, Roasted peppers, Ajvar~pepper spread
V pepper #79a359: Green peppers, Poblano peppers
V corn #e6b25a: Corn
V squash #e08a5a: Pumpkin, Squash, Butternut squash, Calabaza~pumpkin
V squash #a9c080: Chayote~a crisp squash
V cabbage #aeca8c: Cabbage, Napa cabbage, Brussels sprouts
V cabbage #a680b5: Red cabbage
V cuke #5a9d68: Cucumber, Zucchini, Bottle gourd, Luffa, Winter melon, Ridge gourd
V cuke #85ae63: Bitter melon
V avocado #79a359: Avocado
V mango #dcaa59: Mango
V banana #e2c971: Bananas
V papaya #e2986f: Papaya
V pineapple #e0b966: Pineapple
V spiky #a0af64: Jackfruit, Soursop, Durian
V onion #b8809b: Onions, Shallots
V leek #85ae63: Leeks, Green onions, Asparagus, Hearts of palm, Bamboo shoots, Celery
V mushroom #ba9173: Mushrooms, Wild mushrooms, Shiitake mushrooms
V beans #669f60: Green beans, Long beans, Snow peas, Drumstick pods~moringa pods
V olive #77834a: Olives
V date #7e5640: Dates, Figs, Prunes, Raisins, Tamarind
V melon #dd6b4d: Watermelon
V melon #e5b57d: Melon
V cactus #6fa676: Nopales~cactus paddles
V lotus #f2e4cf: Lotus root
V artichoke #87a26d: Artichokes, Banana blossom
V salad #7dae63: Tabbouleh~parsley salad, Fattoush~crunchy salad, Shepherd salad~tomato and cucumber, Som tam~green papaya salad, Gado-gado~vegetables with peanut sauce, Greek salad, Ensalada~fresh salad, Kachumbari~tomato and onion salad, Kachumber~chopped salad, Curtido~cabbage slaw, Urap~vegetables with coconut, Namul~seasoned vegetables, Coleslaw, Mallung~shredded greens
V bowl #cd7162: Kimchi, Ratatouille~vegetable stew, Borscht~beet soup, Gazpacho~cold tomato soup, Salsa, Imam bayildi~stuffed eggplant, Pinakbet~mixed vegetables, Chakalaka~spicy vegetables, Lecsó~pepper stew
V bowl #e3d9bb: Sauerkraut, Pickled vegetables, Undhiyu~winter vegetables, Avial~vegetables in coconut, Thoran~vegetables with coconut, Shukto~bitter vegetable stew, Curry vegetables
G rice #fffaf0: Rice, Sticky rice, Basmati rice, Jasmine rice, Coconut rice, Sushi rice, Congee~rice porridge, Poha~flattened rice
G rice #b9946f: Brown rice, Red rice, Buckwheat~also called kasha, Farro, Whole grain rice, Matta rice~Kerala red rice, Kiribath~milk rice
G rice #4a3934: Wild rice, Black rice
G rice #e08a5a: Jollof rice, Thieboudienne rice~cooked in tomato, Waakye~rice and beans, Biryani rice, Arroz con gandules~rice with pigeon peas
G rice #dbbf82: Pilaf, Plov~rice pilaf, Saffron rice, Kabuli rice~rice with carrots and raisins, Kabsa rice~spiced rice, Paella rice, Bulgur, Couscous, Attiéké~cassava couscous, Fonio~a tiny grain, Millet, Quinoa, Freekeh~smoky green wheat, Barley, Amaranth grain, Sorghum, Yellow rice, Pelau~rice with pigeon peas
G rice #cfa79b: Rice and peas, Rice and beans, Gallo pinto~rice and beans, Moro~rice and beans, Khichdi~rice and lentils, Congrí~rice and black beans
G flat #d1b083: Whole wheat roti, Chapati, Naan, Pita, Lavash~thin flatbread, Paratha, Tandoor bread, Msemen~layered flatbread, Kesra~semolina flatbread, Khobz~round bread, Lefse~potato flatbread, Flatbread, Phulka~puffed roti, Manakish~za’atar flatbread, Sangak~stone-baked bread, Yufka~thin flatbread, Trinidad roti, Dhalpuri roti~filled with split peas, Bing~wheat flatbread, Focaccia, Bolani~stuffed flatbread, Taftoon~soft flatbread, Kulcha~soft flatbread, Shotis puri~long bread
G flat #d8bd6e: Corn tortillas, Arepas~corn cakes, Pupusas~filled corn cakes, Makki roti~corn roti, Cornbread, Johnnycakes~corn cakes, Bakes~small breads, Festival~cornmeal bread, Sorullitos~corn sticks, Gorditas~thick corn cakes
G flat #a0876d: Bajra rotla~millet flatbread, Jolada roti~sorghum roti, Ragi roti~finger millet roti, Buckwheat pancakes, Rye crispbread, Barley flatbread, Galettes~buckwheat crêpes, Thalipeeth~multigrain flatbread
G holes #b09782: Injera~teff flatbread, Kisra~sorghum flatbread, Hoppers~rice pancakes
G holes #e3d2b0: Canjeero~soft pancake bread, Lahoh~spongy flatbread, Baghrir~pancake with holes, Bánh xèo~rice pancake
G flat #f4ebd8: Cassava bread, Bammy~cassava bread, Dosa~rice and lentil crêpe, Akki roti~rice flatbread, Neer dosa~soft rice crêpe, Rice paper, Pathiri~rice flatbread
G loaf #b48c5a: Whole grain bread, Sourdough, Crusty bread, Bannock, Soda bread, Damper~bush bread, Rēwena~Māori potato bread, Challah, Barley bread, Barley rusks, Coco bread, Broa~corn bread, Simit~sesame bread ring, Fry jacks, Baguette, Roosterkoek~grilled bread, Oatcakes, Bara brith, Mkate wa mchele~rice bread
G loaf #664c3a: Rye bread, Pumpernickel, Dark rye bread
G ball #fdf4e2: Fufu, Pounded yam, Ugali~maize meal, Sadza~maize meal, Nshima~maize meal, Nsima~maize meal, Pap~maize meal, Banku~fermented corn dough, Kenkey~fermented corn, Tuwo~rice or corn dough, Eba~cassava dough, Xima~maize meal, Isitshwala~maize meal, Posho~maize meal, Bread dumplings, Tsampa~roasted barley, Akple~corn dough, Funje~cassava dough, Phaleche~maize meal, Papa~maize meal, Ubugari~cassava dough, Potato dumplings, Oshifima~millet meal
G ball #796255: Ragi mudde~finger millet, Amala~yam flour dough, Tô~millet dough, Tuwon dawa~sorghum dough, Asida~wheat or sorghum dough, Bogobe~sorghum meal
G ball #e5c97d: Polenta, Mămăligă~cornmeal, Cou-cou~cornmeal and okra, Fungee~cornmeal, Funche~cornmeal, Mofongo~mashed plantain, Fungi~cornmeal
G noodles #e8d3a0: Wheat noodles, Egg noodles, Whole wheat pasta, Laghman noodles, Spaetzle~soft egg noodles, Hand-pulled noodles, Pancit~noodles, Reshteh~wheat noodles, Couscous beads, Beshbarmak noodles, Trahana~cracked wheat pasta
G noodles #fffaee: Rice noodles, Udon, Vermicelli, Glass noodles, Idiyappam~rice string hoppers, Mohinga noodles~rice noodles
G noodles #b5a192: Soba~buckwheat noodles
G porridge #eadbbc: Oats, Corn soup~hominy corn, Hominy, Grits, Millet porridge, Mazamorra~corn porridge, Genfo~barley porridge, Pinole~toasted corn, Porridge, Sago
G porridge #baa7bf: Poi~pounded taro
G root #9a7156: Cassava, Yam, Taro, Malanga, Dalo~taro, Ube~purple yam
G potato #c8a97d: Potatoes, New potatoes, Boiled potatoes, Papas arrugadas~small salty potatoes
G potato #c6825e: Sweet potatoes, Kūmara~sweet potato
G potato #665e6e: Chuño~freeze-dried potato
G plantain #d5b663: Plantain, Tostones~flattened plantain, Kelewele~spiced plantain
G plantain #84a762: Green bananas, Matoke~steamed bananas
G spiky #9db471: Breadfruit
G wrap #579062: Tamales, Zongzi~rice in bamboo leaves, Hallacas~corn dough in leaves, Ketupat~rice in palm leaves, Humitas~fresh corn in husks, Suman~sticky rice in leaves, Bánh chưng~sticky rice cake, Hudut~mashed plantain
G bun #fffaf0: Idli~steamed rice cakes, Mantou~steamed buns, Tteok~rice cakes, Puto~steamed rice cakes, Mochi rice, Onigiri~rice balls, Puttu~steamed rice flour, Tingmo~steamed bread, Bao~steamed buns, Pierogi~dumplings, Varenyky~dumplings, Kopytka~potato dumplings
P fish #8bb5cc: Fish, Whitefish, Trout, Walleye, Pickerel, Herring, Cod, Sardines, Mackerel, Tilapia, Carp, Hilsa~river fish, Barramundi, Snapper, Tuna, Halibut, Flying fish, Pike, Eulachon~small oily fish, Milkfish, Hake, Catfish, Kapenta~small dried fish, Omena~small fish, Sea bass, Haddock, Anchovies, Eel, Bonito, Poke~cubed raw fish, Ceviche~fish in lime, Oka iʻa~fish in coconut milk, Kokoda~fish in coconut milk
P fish #eaa090: Salmon, Arctic char, Smoked salmon, Redfish
P fish #e4dac6: Saltfish, Dried fish, Bacalhau~salt cod, Bacalao~salt cod, Stockfish, Smoked fish, Fish cakes, Fish balls
P shrimp #eaa390: Shrimp, Prawns, Crayfish, Lobster
P clam #d0c1d3: Clams, Mussels, Oysters, Conch, Pipis~shellfish, Pāua~abalone, Scallops
P crab #d47766: Crab
P squid #e6b3bf: Squid, Octopus
P egg #ffffff: Eggs, Shakshuka~eggs in tomato, Tortilla española~egg and potato, Kuku sabzi~herb omelette, Steamed egg
P leg #c39168: Chicken, Turkey, Duck, Goose, Grouse, Guinea fowl, Jerk chicken, Tandoori chicken, Chicken adobo, Doro wat~spicy chicken stew, Chicken yassa~with lemon and onion, Tabaka chicken, Quail, Poulet DG~chicken and plantain, Nyama choma~grilled meat, Peri-peri chicken, Chicken curry
P meat #a46656: Lean beef, Lamb, Goat, Bison, Moose, Caribou, Venison, Elk, Reindeer, Seal, Kangaroo, Camel, Lean pork, Rabbit, Muskox, Yak, Alpaca, Biltong~dried meat, Pemmican~dried bison and berries, Arctic hare, Goat curry, Mutton, Rendang~slow-cooked beef, Bulgogi~grilled beef, Zebu beef, Emu, Boerewors
P skewer #b07259: Kebab, Suya~spiced beef skewers, Satay~grilled skewers, Souvlaki~grilled skewers, Yakitori~chicken skewers, Shashlik~grilled skewers, Anticuchos~grilled skewers, Brochettes~grilled skewers, Ćevapi~grilled minced meat, Kofta~minced meat, Khorovats~grilled meat
P beanbowl #3c2f34: Black beans
P beanbowl #995752: Red beans, Kidney beans, Rajma~kidney beans, Baked beans, Adzuki beans
P beanbowl #bb9679: Pinto beans, Black-eyed peas, Cowpeas, Pigeon peas, Fava beans, Ful medames~fava beans, Borlotti beans, Bambara beans~a groundnut, Three Sisters beans
P beanbowl #e9dbbc: Chickpeas, Chana~chickpeas, White beans, Lima beans, Lupini beans, Gigantes~giant beans, Butter beans
P beanbowl #83a361: Mung beans, Edamame~young soybeans, Split peas, Peas, Mushy peas
P soup #cda160: Dal~lentil stew, Lentil soup, Sambar~lentil and vegetable stew, Shiro~chickpea stew, Groundnut stew~peanut stew, Harira~lentil and chickpea soup, Misir wot~lentil stew, Dhal~lentil stew, Dhokla~steamed chickpea cake, Kadhi~yogurt and chickpea sauce, Moambe~palm nut stew, Bean soup, Dalma~lentils and vegetables, Loubia~white bean stew
P soup #9a7156: Lentils, Egusi~melon seed soup, Pea soup, Hakka stuffed tofu, Feijoada~bean stew, Mafé~peanut stew, Irish stew, Goulash~beef stew, Pho broth with beef, Caldo de res~beef soup
P soup #ecddbe: Miso soup, Hummus, Tahini~sesame paste, Khash
P block #fff7e8: Tofu, Paneer~fresh cheese, Feta, Halloumi~grilling cheese, Queso fresco~fresh cheese, Cottage cheese, Chhurpi~yak cheese, White cheese, Oaxaca cheese, Akkawi cheese, Chhena~fresh cheese
P block #c9aa81: Tempeh~fermented soybeans, Natto~fermented soybeans, Cheese, Seitan, Doenjang~soybean paste
P yogurt #ffffff: Yogurt, Labneh~strained yogurt, Kefir, Skyr~Icelandic yogurt, Curd~yogurt, Quark, Raita~yogurt with cucumber, Ayran~yogurt drink, Doogh~yogurt drink, Lassi~yogurt drink, Kumis~fermented milk, Airag~fermented milk, Maas~sour milk, Tvorog~fresh curd cheese, Ayib~fresh cheese, Mursik~fermented milk
P nut #c19d74: Peanuts, Almonds, Cashews, Walnuts, Pistachios, Hazelnuts, Pine nuts, Macadamia nuts, Brazil nuts, Chestnuts, Mongongo nuts, Pumpkin seeds, Sunflower seeds, Bunya nuts, Sesame seeds, Pili nuts
P fritter #a77e57: Falafel, Ta’amiya~fava falafel, Akara~bean fritters, Koose~bean fritters, Moin moin~steamed bean cake, Bean cakes, Accras~cod fritters, Köttbullar~meatballs, Fårikål~lamb and cabbage, Pholourie~split pea fritters, Acarajé~bean fritters, Doubles~chickpeas in bread, Vada~lentil fritters, Tourtière~meat pie, Momo~filled dumplings, Mantı~filled dumplings, Khinkali~filled dumplings, Kibbeh~bulgur and meat, Buuz~filled dumplings, Chapli kebab~spiced patties`;

  var CULTURES = `
# Indigenous peoples in Canada
Anishinaabe (Ojibwe, Odawa, Potawatomi): Blueberries, Squash, Corn, Wild greens, Cranberries, Wild rice, Bannock, Corn soup, Whitefish, Walleye, Venison, Moose
Blackfoot: Saskatoon berries, Turnips, Onions, Raspberries, Wild greens, Bannock, Potatoes, Bison, Elk, Venison, Pemmican
Coast Salish: Salmonberries, Huckleberries, Seaweed, Wild greens, Fern shoots, Potatoes, Bannock, Salmon, Clams, Halibut, Crab
Cree: Blueberries, Saskatoon berries, Cranberries, Raspberries, Turnips, Bannock, Wild rice, Moose, Goose, Whitefish, Pickerel
Dene: Cranberries, Blueberries, Cloudberries, Wild greens, Raspberries, Bannock, Potatoes, Caribou, Moose, Whitefish, Trout
Haida: Seaweed, Salmonberries, Huckleberries, Kelp, Crowberries, Potatoes, Bannock, Salmon, Halibut, Herring, Clams
Haudenosaunee (Six Nations): Squash, Corn, Strawberries, Wild greens, Blueberries, Corn soup, Cornbread, Three Sisters beans, Venison, Turkey, Trout
Innu: Blueberries, Cloudberries, Lingonberries, Cranberries, Wild greens, Bannock, Potatoes, Caribou, Salmon, Goose, Trout
Inuit: Crowberries, Cloudberries, Blueberries, Sorrel leaves, Kelp, Bannock, Oats, Arctic char, Caribou, Seal, Muskox
Métis: Saskatoon berries, Blueberries, Turnips, Carrots, Cranberries, Bannock, Wild rice, Potatoes, Bison, Moose, Pea soup, Whitefish
Mi’kmaq: Blueberries, Fiddleheads, Blackberries, Cranberries, Squash, Bannock, Corn soup, Salmon, Eel, Moose, Lobster
Nuu-chah-nulth: Salmonberries, Seaweed, Kelp, Huckleberries, Wild greens, Potatoes, Bannock, Salmon, Halibut, Mussels, Herring
Wolastoqey (Maliseet): Fiddleheads, Blueberries, Corn, Squash, Strawberries, Bannock, Corn soup, Salmon, Moose, Trout, Three Sisters beans
# Canada and the United States
Acadian: Cabbage, Carrots, Turnips, Blueberries, Leeks, Potatoes, Buckwheat pancakes, Barley, Chicken, Clams, Cod, Peas
African American (soul food): Collard greens, Okra, Corn, Turnip greens, Watermelon, Cornbread, Grits, Sweet potatoes, Black-eyed peas, Catfish, Chicken, Butter beans
African Nova Scotian: Cabbage, Turnip greens, Carrots, Blueberries, Corn, Brown rice, Potatoes, Cornbread, Baked beans, Cod, Chicken, Lobster
Cajun and Creole: Okra, Green peppers, Celery, Onions, Tomatoes, Rice, Cornbread, Grits, Red beans, Crayfish, Catfish, Shrimp
Diné (Navajo): Squash, Corn, Peaches, Wild greens, Melon, Corn tortillas, Hominy, Bannock, Mutton, Pinto beans, Pine nuts
Hopi and Pueblo: Corn, Squash, Green peppers, Melon, Peaches, Hominy, Corn tortillas, Pinto beans, Turkey, Pine nuts, Venison
Lakota and Dakota: Turnips, Corn, Squash, Plums, Blackberries, Bannock, Wild rice, Bison, Venison, Three Sisters beans, Pemmican
Mennonite: Cabbage, Cucumber, Carrots, Plums, Red currants, Rye bread, Egg noodles, Potatoes, Chicken, Cottage cheese, Bean soup
Newfoundland and Labrador: Cabbage, Turnips, Carrots, Cloudberries, Lingonberries, Potatoes, Whole grain bread, Cod, Salmon, Pea soup, Moose
Québécois: Carrots, Turnips, Cabbage, Blueberries, Apples, Buckwheat pancakes, Potatoes, Whole grain bread, Pea soup, Baked beans, Tourtière, Trout
Tejano: Peppers, Avocado, Corn, Salsa, Squash, Corn tortillas, Rice, Pinto beans, Chicken, Lean beef, Eggs
# Mexico and Central America
Belizean: Cabbage, Okra, Mango, Papaya, Callaloo, Rice and beans, Fry jacks, Plantain, Red beans, Conch, Chicken, Snapper
Costa Rican: Cabbage, Hearts of palm, Papaya, Chayote, Pineapple, Gallo pinto, Corn tortillas, Plantain, Black beans, Eggs, Chicken
Garifuna: Okra, Cabbage, Mango, Sweet potato leaves, Papaya, Hudut, Cassava bread, Green bananas, Fish, Conch, Red beans, Shrimp
Guatemalan: Chayote, Tomatoes, Avocado, Cabbage, Papaya, Corn tortillas, Tamales, Rice, Black beans, Chicken, Eggs, Queso fresco
Honduran: Cabbage, Avocado, Mango, Tomatoes, Pineapple, Corn tortillas, Plantain, Rice, Red beans, Conch, Chicken, Eggs
Maya: Squash, Tomatoes, Peppers, Avocado, Papaya, Corn tortillas, Tamales, Hominy, Black beans, Turkey, Pumpkin seeds, Eggs
Mexican: Nopales, Tomatillos, Avocado, Salsa, Papaya, Corn tortillas, Tamales, Hominy, Black beans, Pinto beans, Chicken, Queso fresco
Mixtec and Zapotec: Nopales, Squash, Tomatillos, Avocado, Guava, Corn tortillas, Tamales, Amaranth grain, Black beans, Turkey, Oaxaca cheese, Pumpkin seeds
Nahua: Nopales, Squash, Tomatillos, Amaranth greens, Corn, Corn tortillas, Tamales, Amaranth grain, Pinto beans, Turkey, Pumpkin seeds
Nicaraguan: Cabbage, Tomatoes, Mango, Papaya, Chayote, Gallo pinto, Corn tortillas, Plantain, Red beans, Lean beef, White cheese, Eggs
Panamanian: Tomatoes, Pineapple, Papaya, Cabbage, Peppers, Rice, Yam, Plantain, Chicken, Black beans, Shrimp, Lentils
Salvadoran: Curtido, Chayote, Avocado, Papaya, Tomatoes, Pupusas, Corn tortillas, Rice, Red beans, Eggs, Queso fresco, Chicken
# Caribbean
Bahamian: Tomatoes, Cabbage, Guava, Soursop, Pineapple, Johnnycakes, Pelau, Grits, Conch, Snapper, Pigeon peas, Chicken
Barbadian (Bajan): Okra, Cabbage, Mango, Pumpkin, Cucumber, Cou-cou, Breadfruit, Sweet potatoes, Flying fish, Pigeon peas, Chicken, Fish cakes
Cuban: Avocado, Tomatoes, Peppers, Mango, Papaya, Congrí, Cassava, Tostones, Black beans, Lean pork, Chicken, Fish
Dominican: Avocado, Eggplant, Cabbage, Passion fruit, Tomatoes, Moro, Tostones, Cassava, Red beans, Chicken, Bacalao, Eggs
Grenadian: Callaloo, Pumpkin, Carrots, Soursop, Mango, Breadfruit, Green bananas, Taro, Saltfish, Chicken, Pigeon peas, Fish
Guyanese: Callaloo, Okra, Pumpkin, Bitter melon, Mango, Whole wheat roti, Cassava, Rice and peas, Dhal, Fish, Chicken curry, Black-eyed peas
Haitian: Pickled vegetables, Spinach, Eggplant, Mango, Avocado, Rice and beans, Plantain, Millet, Red beans, Chicken, Snapper, Accras
Indo-Caribbean: Pumpkin, Bitter melon, Okra, Spinach, Mango, Dhalpuri roti, Brown rice, Cassava, Dhal, Chickpeas, Chicken curry, Pholourie
Jamaican: Callaloo, Cabbage, Carrots, Okra, Mango, Rice and peas, Bammy, Yam, Saltfish, Jerk chicken, Kidney beans, Mackerel
Kalinago: Callaloo, Papaya, Pineapple, Guava, Sweet potato leaves, Cassava bread, Taro, Breadfruit, Crab, Fish, Pigeon peas
Martinican and Guadeloupean: Chayote, Cucumber, Avocado, Callaloo, Pineapple, Breadfruit, Yam, Rice, Accras, Red beans, Chicken curry, Conch
Puerto Rican: Avocado, Calabaza, Peppers, Mango, Papaya, Arroz con gandules, Mofongo, Tostones, Red beans, Bacalao, Chicken, Pigeon peas
Saint Lucian and Vincentian: Callaloo, Cucumber, Pumpkin, Mango, Carrots, Green bananas, Breadfruit, Bakes, Saltfish, Fish, Pigeon peas, Chicken
Surinamese: Long beans, Bitter melon, Okra, Cabbage, Mango, Brown rice, Cassava, Whole wheat roti, Chicken curry, Peanuts, Fish, Tempeh
Trinidadian and Tobagonian: Callaloo, Pumpkin, Okra, Mango, Cucumber, Pelau, Trinidad roti, Bakes, Doubles, Dhal, Pigeon peas, Fish
# South America
Afro-Brazilian (Bahia): Okra, Tomatoes, Peppers, Cabbage, Mango, Rice, Cassava, Couscous, Acarajé, Shrimp, Fish, Black beans
Argentinian: Tomatoes, Peppers, Squash, Lettuce, Grapes, Polenta, Potatoes, Whole wheat pasta, Lean beef, Lentils, Chicken, Eggs
Aymara and Quechua: Corn, Fava beans, Golden berries, Peppers, Squash, Quinoa, Chuño, Potatoes, Alpaca, Trout, Lupini beans, Queso fresco
Bolivian: Tomatoes, Peppers, Carrots, Corn, Peaches, Quinoa, Chuño, Potatoes, Lean beef, Chicken, Peanuts, Queso fresco
Brazilian: Kale, Hearts of palm, Oranges, Açaí, Papaya, Brown rice, Cassava, Polenta, Feijoada, Black beans, Chicken, Fish
Chilean: Tomatoes, Squash, Corn, Avocado, Grapes, Humitas, Potatoes, Whole grain bread, Mussels, Salmon, White beans, Chicken
Colombian: Avocado, Tomatoes, Cabbage, Guava, Passion fruit, Arepas, Rice, Plantain, Red beans, Lentils, Chicken, Trout
Ecuadorian: Tomatoes, Onions, Avocado, Papaya, Golden berries, Hominy, Potatoes, Plantain, Ceviche, Lentils, Chicken, Tuna
Guaraní and Paraguayan: Corn, Squash, Tomatoes, Mango, Oranges, Cassava, Cornbread, Hominy, White beans, Lean beef, Queso fresco, Chicken
Mapuche: Squash, Corn, Wild mushrooms, Strawberries, Cabbage, Potatoes, Quinoa, Whole grain bread, Peas, Lamb, Trout, Eggs
Peruvian: Corn, Tomatoes, Peppers, Golden berries, Avocado, Quinoa, Potatoes, Sweet potatoes, Ceviche, Anticuchos, Lima beans, Chicken
Uruguayan: Tomatoes, Lettuce, Squash, Spinach, Peaches, Polenta, Potatoes, Whole wheat pasta, Lean beef, Lentils, Hake, Eggs
Venezuelan: Avocado, Tomatoes, Peppers, Papaya, Mango, Arepas, Hallacas, Plantain, Black beans, Chicken, White cheese, Fish
# West Africa
Akan and Ashanti (Ghana): Taro leaves, Okra, Eggplant, Tomatoes, Papaya, Fufu, Kenkey, Kelewele, Groundnut stew, Tilapia, Black-eyed peas, Chicken
Bambara (Mali): Okra, Onions, Eggplant, Mango, Cabbage, Tô, Fonio, Millet, Mafé, Fish, Lamb, Cowpeas
Beninese and Togolese: Okra, Tomatoes, Spinach, Pineapple, Mango, Akple, Pounded yam, Cassava, Peanuts, Fish, Bean cakes, Chicken
Burkinabé: Okra, Sorrel leaves, Eggplant, Mango, Tomatoes, Tô, Millet, Brown rice, Peanuts, Guinea fowl, Cowpeas, Brochettes
Cape Verdean: Cabbage, Carrots, Squash, Papaya, Mango, Hominy, Couscous, Sweet potatoes, Tuna, Red beans, Lima beans, Chicken
Ewe: Okra, Molokhia, Tomatoes, Eggplant, Oranges, Akple, Banku, Cassava, Anchovies, Fish, Koose, Cowpeas
Fulani: Okra, Moringa leaves, Onions, Mango, Pumpkin leaves, Millet, Fonio, Couscous, Yogurt, Lamb, Peanuts, Lean beef
Gambian: Bitterleaf, Okra, Cabbage, Carrots, Mango, Jollof rice, Millet, Couscous, Mafé, Fish, Chicken yassa, Black-eyed peas
Hausa: Moringa leaves, Okra, Spinach, Onions, Watermelon, Tuwo, Tuwon dawa, Millet, Suya, Koose, Yogurt, Peanuts
Igbo: Bitterleaf, Okra, Pumpkin leaves, Oranges, Eggplant, Pounded yam, Fufu, Yam, Egusi, Stockfish, Goat, Moin moin
Ivorian: Eggplant, Okra, Tomatoes, Papaya, Cucumber, Attiéké, Fufu, Plantain, Tuna, Chicken, Peanuts, Fish
Liberian: Cassava leaves, Sweet potato leaves, Okra, Cabbage, Pineapple, Brown rice, Fufu, Cassava, Fish, Peanuts, Chicken, Butter beans
Mandinka and Guinean: Sweet potato leaves, Okra, Eggplant, Mango, Pineapple, Fonio, Brown rice, Cassava, Mafé, Fish, Black-eyed peas, Chicken
Sierra Leonean: Cassava leaves, Sweet potato leaves, Okra, Mango, Papaya, Red rice, Fufu, Cassava, Groundnut stew, Fish, Black-eyed peas, Chicken
Wolof (Senegal): Cabbage, Carrots, Eggplant, Okra, Mango, Thieboudienne rice, Millet, Couscous, Fish, Chicken yassa, Mafé, Black-eyed peas
Yoruba: Spinach, Okra, Tomatoes, Peppers, Oranges, Amala, Pounded yam, Jollof rice, Akara, Moin moin, Egusi, Fish
# East Africa
Amhara (Ethiopia): Gomen, Cabbage, Carrots, Beets, Green beans, Injera, Genfo, Barley bread, Misir wot, Shiro, Doro wat, Ayib
Burundian and Rwandan: Cassava leaves, Amaranth greens, Eggplant, Avocado, Passion fruit, Ubugari, Green bananas, Sweet potatoes, Red beans, Brochettes, Peas, Tilapia
Eritrean: Gomen, Tomatoes, Onions, Carrots, Green peppers, Injera, Genfo, Barley bread, Shiro, Lentils, Chickpeas, Lamb
Gurage: Gomen, Cabbage, Peppers, Onions, Carrots, Injera, Barley bread, Genfo, Ayib, Lean beef, Fava beans, Chickpeas
Kenyan (Kikuyu): Sukuma wiki, Kachumbari, Pumpkin leaves, Avocado, Mango, Ugali, Chapati, Sweet potatoes, Kidney beans, Nyama choma, Peas, Tilapia
Luo: Sukuma wiki, Amaranth greens, Kachumbari, Papaya, Cowpeas, Ugali, Sorghum, Sweet potatoes, Tilapia, Omena, Peanuts, Chicken
Maasai: Wild greens, Cabbage, Tomatoes, Bananas, Kachumbari, Ugali, Millet porridge, Rice, Mursik, Goat, Lean beef, Cowpeas
Malagasy: Cassava leaves, Watercress, Tomatoes, Lychee, Mango, Red rice, Cassava, Corn, Zebu beef, Fish, Bambara beans, Chicken, Sweet potatoes
Mauritian and Seychellois: Chayote, Eggplant, Watercress, Pineapple, Mango, Brown rice, Whole wheat roti, Breadfruit, Dhal, Octopus, Fish, Lima beans
Oromo: Gomen, Carrots, Onions, Tomatoes, Cabbage, Injera, Genfo, Barley bread, Ayib, Lean beef, Lentils, Fava beans
Somali: Spinach, Okra, Bananas, Carrots, Papaya, Canjeero, Basmati rice, Sorghum, Goat, Camel, Tuna, Adzuki beans
South Sudanese (Dinka, Nuer): Okra, Molokhia, Pumpkin leaves, Mango, Tomatoes, Kisra, Asida, Sorghum, Fish, Peanuts, Lean beef, Cowpeas
Sudanese: Okra, Eggplant, Arugula, Dates, Tomatoes, Kisra, Asida, Sorghum, Ful medames, Lamb, Peanuts, White cheese
Swahili Coast: Spinach, Kachumbari, Okra, Mango, Oranges, Coconut rice, Chapati, Mkate wa mchele, Pigeon peas, Fish, Octopus, Red beans
Tanzanian: Amaranth greens, Pumpkin leaves, Okra, Papaya, Kachumbari, Ugali, Coconut rice, Sweet potatoes, Red beans, Fish, Nyama choma, Peanuts
Tigrayan: Gomen, Tomatoes, Onions, Carrots, Beets, Injera, Barley bread, Genfo, Shiro, Lentils, Lamb, Fava beans
Ugandan (Baganda): Amaranth greens, Pumpkin, Eggplant, Jackfruit, Avocado, Matoke, Posho, Sweet potatoes, Groundnut stew, Red beans, Tilapia, Chicken
# Central and Southern Africa
Afrikaner: Pumpkin, Green beans, Cabbage, Guava, Peaches, Pap, Roosterkoek, Sweet potatoes, Biltong, Lamb, Chicken, Eggs
Angolan: Cassava leaves, Okra, Pumpkin leaves, Mango, Tomatoes, Funje, Rice, Sweet potatoes, Moambe, Fish, Red beans, Peanuts
Basotho: Spinach, Pumpkin, Swiss chard, Peaches, Wild greens, Papa, Sorghum, Whole grain bread, Mutton, Red beans, Chicken, Maas
Cameroonian: Bitterleaf, Okra, Taro leaves, Pineapple, Avocado, Fufu, Plantain, Taro, Peanuts, Poulet DG, Fish, Koose
Cape Malay: Green beans, Cabbage, Carrots, Apricots, Kachumber, Yellow rice, Whole wheat roti, Brown rice, Lentils, Lamb, Fish, Eggs
Chadian and Central African: Okra, Molokhia, Sorrel leaves, Mango, Tomatoes, Millet, Sorghum, Cassava, Peanuts, Smoked fish, Goat, Cowpeas
Congolese (Kongo, Luba): Cassava leaves, Amaranth greens, Eggplant, Mango, Pineapple, Fufu, Cassava bread, Plantain, Moambe, Fish, Red beans, Peanuts
Gabonese: Cassava leaves, Eggplant, Mango, Pineapple, Okra, Plantain, Cassava, Rice, Moambe, Smoked fish, Peanuts, Chicken
Malawian (Chewa): Pumpkin leaves, Mustard greens, Okra, Mango, Tomatoes, Nsima, Sweet potatoes, Brown rice, Tilapia, Cowpeas, Peanuts, Chicken
Mozambican: Cassava leaves, Pumpkin leaves, Mango, Papaya, Tomatoes, Xima, Coconut rice, Cassava, Peri-peri chicken, Prawns, Cowpeas, Peanuts
Namibian (Ovambo, Herero): Spinach, Pumpkin, Watermelon, Cabbage, Tomatoes, Oshifima, Pap, Sorghum, Maas, Chicken, Black-eyed peas, Goat
Ndebele: Pumpkin leaves, Okra, Tomatoes, Watermelon, Cabbage, Isitshwala, Sorghum, Sweet potatoes, Maas, Lean beef, Cowpeas, Peanuts
Shona (Zimbabwe): Collard greens, Pumpkin leaves, Okra, Tomatoes, Mango, Sadza, Millet, Sweet potatoes, Kapenta, Peanuts, Cowpeas, Chicken
Tswana (Botswana): Wild greens, Spinach, Pumpkin, Watermelon, Cabbage, Bogobe, Phaleche, Sorghum, Lean beef, Cowpeas, Bambara beans, Mongongo nuts
Xhosa: Wild greens, Pumpkin, Cabbage, Oranges, Corn, Hominy, Pap, Whole grain bread, Kidney beans, Maas, Lamb, Chicken
Zambian (Bemba, Tonga): Pumpkin leaves, Collard greens, Okra, Mango, Cabbage, Nshima, Sweet potatoes, Sorghum, Kapenta, Peanuts, Red beans, Chicken
Zulu: Wild greens, Chakalaka, Pumpkin, Cabbage, Mango, Pap, Hominy, Sorghum, Kidney beans, Maas, Lean beef, Chicken
# North Africa
Algerian: Zucchini, Carrots, Peppers, Dates, Oranges, Couscous, Kesra, Barley bread, Loubia, Chickpeas, Lamb, Sardines
Amazigh (Berber): Turnips, Carrots, Pumpkin, Olives, Figs, Couscous, Barley bread, Msemen, Chickpeas, Lamb, Almonds, Fava beans
Coptic: Molokhia, Okra, Cabbage, Eggplant, Dates, Whole grain bread, Rice, Pita, Ful medames, Ta’amiya, Lentils, Fish
Egyptian: Molokhia, Okra, Eggplant, Dates, Guava, Pita, Rice, Freekeh, Ful medames, Ta’amiya, Lentils, Fish
Libyan: Tomatoes, Pumpkin, Peppers, Dates, Olives, Couscous, Barley bread, Asida, Lamb, Chickpeas, Tuna, Eggs
Moroccan: Carrots, Zucchini, Eggplant, Olives, Oranges, Couscous, Khobz, Baghrir, Harira, Chickpeas, Chicken, Sardines
Nubian: Okra, Molokhia, Dates, Tomatoes, Onions, Kisra, Sorghum, Whole grain bread, Fish, Fava beans, Lentils, Lamb
Tunisian: Roasted peppers, Tomatoes, Artichokes, Olives, Dates, Couscous, Barley bread, Whole grain bread, Shakshuka, Tuna, Chickpeas, Lamb
# Middle East and the Caucasus
Armenian: Eggplant, Grape leaves, Apricots, Pomegranate, Fresh herbs, Lavash, Bulgur, Buckwheat, Khorovats, Lentils, Yogurt, Walnuts
Assyrian and Chaldean: Grape leaves, Okra, Cucumber, Dates, Pickled vegetables, Bulgur, Tandoor bread, Rice, Lamb, Chickpeas, Yogurt, Kibbeh
Azerbaijani: Grape leaves, Eggplant, Pomegranate, Fresh herbs, Tomatoes, Plov, Tandoor bread, Wheat noodles, Lamb, Kebab, Yogurt, Chestnuts
Bahraini and Kuwaiti: Cucumber, Tomatoes, Okra, Dates, Eggplant, Basmati rice, Khobz, Bulgur, Prawns, Fish, Chicken, Chickpeas
Druze: Tabbouleh, Olives, Grape leaves, Wild greens, Figs, Pita, Bulgur, Freekeh, Labneh, Lentils, Chickpeas, Lamb
Emirati: Dates, Cucumber, Okra, Tomatoes, Mango, Basmati rice, Khobz, Millet, Fish, Camel, Chicken, Lentils
Georgian: Eggplant, Beets, Pomegranate, Spinach, Plums, Shotis puri, Cornbread, Polenta, Khinkali, Kidney beans, Tabaka chicken, Walnuts
Iranian (Persian): Fresh herbs, Eggplant, Pomegranate, Shepherd salad, Cucumber, Saffron rice, Sangak, Reshteh, Kebab, Kuku sabzi, Lentils, Doogh
Iraqi: Okra, Eggplant, Dates, Turnips, Fresh herbs, Rice, Bulgur, Tandoor bread, Carp, Kebab, Chickpeas, Lentil soup
Israeli: Shepherd salad, Eggplant, Oranges, Olives, Dates, Pita, Couscous beads, Freekeh, Hummus, Falafel, Shakshuka, White cheese
Jewish, Ashkenazi: Beets, Cabbage, Carrots, Cucumber, Apples, Challah, Buckwheat, Rye bread, Chicken, Carp, Smoked salmon, Eggs
Jewish, Mizrahi: Okra, Eggplant, Fresh herbs, Dates, Pomegranate, Rice, Pita, Lahoh, Shakshuka, Chickpeas, Lamb, Tahini
Jewish, Sephardi: Eggplant, Zucchini, Spinach, Leeks, Oranges, Couscous, Rice, Challah, Fish, Chickpeas, Lamb, Eggs
Jordanian and Bedouin: Tomatoes, Cucumber, Okra, Dates, Olives, Rice, Flatbread, Freekeh, Lamb, Labneh, Chickpeas, Falafel
Kurdish: Grape leaves, Eggplant, Wild greens, Pomegranate, Cucumber, Bulgur, Tandoor bread, Rice, Yogurt, Lamb, Lentil soup, Chickpeas
Lebanese: Tabbouleh, Fattoush, Eggplant, Olives, Figs, Pita, Manakish, Bulgur, Hummus, Lentils, Kibbeh, Labneh
Omani: Dates, Bananas, Cucumber, Mango, Limes, Kabsa rice, Khobz, Wheat noodles, Fish, Lamb, Lentils, Chicken
Palestinian: Grape leaves, Olives, Eggplant, Shepherd salad, Figs, Freekeh, Khobz, Pita, Hummus, Falafel, Labneh, Chicken
Saudi: Dates, Cucumber, Tomatoes, Okra, Watermelon, Kabsa rice, Khobz, Bulgur, Chicken, Lamb, Ful medames, Camel
Syrian: Eggplant, Fattoush, Zucchini, Pomegranate, Apricots, Bulgur, Pita, Freekeh, Kibbeh, Lentils, Hummus, Yogurt
Turkish: Imam bayildi, Shepherd salad, Grape leaves, Peppers, Figs, Bulgur, Simit, Yufka, Lentil soup, Kebab, White beans, Ayran
Yazidi: Grape leaves, Okra, Tomatoes, Cucumber, Figs, Bulgur, Tandoor bread, Rice, Yogurt, Lentils, Lamb, Chickpeas
Yemeni: Fenugreek leaves, Tomatoes, Dates, Okra, Grapes, Lahoh, Rice, Sorghum, Lamb, Fava beans, Fish, Eggs
# South Asia
Assamese: Fern shoots, Bottle gourd, Mustard greens, Lemons, Pumpkin, Rice, Sticky rice, Poha, Fish, Dal, Duck, Mung beans
Balochi: Tomatoes, Onions, Dates, Pomegranate, Cucumber, Whole wheat roti, Rice, Millet, Lamb, Chicken, Lentils, Yogurt
Bengali and Bangladeshi: Shukto, Bottle gourd, Eggplant, Spinach, Mango, Rice, Whole wheat roti, Khichdi, Hilsa, Dal, Prawns, Eggs
Bhutanese: Green peppers, Radishes, Fern shoots, Mushrooms, Spinach, Red rice, Buckwheat pancakes, Barley, Yak, Chhurpi, Momo, Eggs
Bihari: Bitter melon, Okra, Pumpkin, Eggplant, Mango, Chapati, Rice, Poha, Chana, Dal, Curd, Fish
Goan: Okra, Cabbage, Pumpkin, Mango, Jackfruit, Red rice, Whole wheat roti, Idli, Fish, Prawns, Dal, Chickpeas
Gujarati: Undhiyu, Okra, Bottle gourd, Kachumber, Mango, Bajra rotla, Phulka, Khichdi, Dal, Kadhi, Dhokla, Mung beans
Hindi belt (Uttar Pradesh, Delhi): Okra, Cauliflower, Bottle gourd, Kachumber, Guava, Whole wheat roti, Basmati rice, Paratha, Chana, Rajma, Paneer, Dal
Kannadiga: Green beans, Pumpkin, Cucumber, Drumstick pods, Bananas, Ragi mudde, Jolada roti, Akki roti, Sambar, Curd, Eggs, Chana
Kashmiri: Collard greens, Lotus root, Turnips, Apples, Spinach, Rice, Whole wheat roti, Kulcha, Rajma, Lamb, Paneer, Trout
Malayali (Kerala): Thoran, Avial, Drumstick pods, Jackfruit, Bananas, Matta rice, Puttu, Idiyappam, Fish, Chana, Sambar, Eggs
Maldivian: Moringa leaves, Pumpkin, Papaya, Mango, Cucumber, Taro, Rice, Whole wheat roti, Tuna, Smoked fish, Eggs, Dhal
Marathi: Fenugreek leaves, Eggplant, Cabbage, Mango, Kachumber, Bajra rotla, Thalipeeth, Poha, Dal, Peanuts, Mung beans, Fish
Nepali: Gundruk, Mustard greens, Cauliflower, Radishes, Oranges, Rice, Buckwheat pancakes, Millet porridge, Dal, Momo, Chicken curry, Curd
Odia: Eggplant, Pumpkin, Spinach, Okra, Mango, Rice, Whole wheat roti, Poha, Dalma, Fish, Chhena, Prawns
Pakistani (Urdu-speaking): Okra, Spinach, Bitter melon, Kachumber, Mango, Whole wheat roti, Basmati rice, Biryani rice, Dal, Chicken curry, Chana, Raita
Parsi: Okra, Tomatoes, Spinach, Pumpkin, Apricots, Brown rice, Whole wheat roti, Saffron rice, Lentils, Eggs, Fish, Chicken
Pashtun: Spinach, Okra, Tomatoes, Grapes, Cucumber, Naan, Kabuli rice, Whole wheat roti, Chapli kebab, Lamb, Yogurt, Lentils
Punjabi: Saag, Okra, Cauliflower, Carrots, Mango, Makki roti, Whole wheat roti, Basmati rice, Dal, Rajma, Paneer, Tandoori chicken
Rajasthani: Drumstick pods, Fenugreek leaves, Kachumber, Okra, Guava, Bajra rotla, Whole wheat roti, Khichdi, Dal, Kadhi, Mung beans, Curd
Sindhi: Lotus root, Okra, Spinach, Dates, Mango, Whole wheat roti, Rice, Pilaf, Dal, Kadhi, Fish, Chana
Sinhalese (Sri Lanka): Mallung, Green beans, Pumpkin, Jackfruit, Papaya, Red rice, Kiribath, Hoppers, Dhal, Fish, Eggs, Mung beans
Tamil: Drumstick pods, Eggplant, Spinach, Bitter melon, Bananas, Idli, Dosa, Rice, Sambar, Vada, Fish, Curd
Tamil (Sri Lanka): Drumstick pods, Eggplant, Mallung, Mango, Pumpkin, Red rice, Idiyappam, Puttu, Dhal, Crab, Fish, Mung beans
Telugu: Sorrel leaves, Okra, Eggplant, Bottle gourd, Mango, Rice, Dosa, Jolada roti, Dal, Chicken curry, Prawns, Curd
Tulu and Konkani: Jackfruit, Cucumber, Long beans, Pineapple, Pumpkin, Neer dosa, Red rice, Idli, Fish, Dal, Prawns, Cashews
# Central Asia
Afghan (Tajik, Uzbek): Spinach, Eggplant, Pumpkin, Pomegranate, Grapes, Kabuli rice, Naan, Bolani, Lamb, Kebab, Yogurt, Lentils
Hazara: Carrots, Turnips, Leeks, Apricots, Fresh herbs, Naan, Rice, Bolani, Mantı, Lamb, Yogurt, Mung beans
Kazakh: Carrots, Onions, Apples, Cabbage, Melon, Beshbarmak noodles, Millet, Flatbread, Lamb, Kumis, Lean beef, Yogurt
Kyrgyz: Onions, Carrots, Apricots, Radishes, Peppers, Beshbarmak noodles, Tandoor bread, Barley, Lamb, Kumis, Yogurt, Walnuts
Mongolian: Cabbage, Carrots, Turnips, Sea buckthorn, Onions, Barley, Wheat noodles, Millet, Buuz, Mutton, Airag, Yak
Tajik: Carrots, Tomatoes, Grapes, Fresh herbs, Pumpkin, Plov, Naan, Wheat noodles, Lamb, Chickpeas, Yogurt, Mung beans
Tatar and Bashkir: Cabbage, Carrots, Beets, Black currants, Onions, Buckwheat, Egg noodles, Rye bread, Lamb, Goose, Kumis, Peas
Tibetan: Radishes, Spinach, Cabbage, Mushrooms, Apples, Tsampa, Tingmo, Wheat noodles, Momo, Yak, Chhurpi, Yogurt
Turkmen: Melon, Tomatoes, Pumpkin, Grapes, Onions, Tandoor bread, Plov, Wheat noodles, Lamb, Camel, Mung beans, Yogurt
Uyghur: Peppers, Tomatoes, Eggplant, Melon, Grapes, Laghman noodles, Naan, Plov, Lamb, Chicken, Yogurt, Walnuts
Uzbek: Carrots, Shepherd salad, Melon, Pomegranate, Turnips, Plov, Naan, Laghman noodles, Lamb, Chickpeas, Shashlik, Yogurt
# East Asia
Ainu: Wild greens, Leeks, Fern shoots, Mushrooms, Daikon, Millet, Potatoes, Buckwheat, Salmon, Venison, Kidney beans
Cantonese: Bok choy, Gai lan, Winter melon, Lychee, Snow peas, Brown rice, Congee, Rice noodles, Steamed egg, Fish, Tofu, Chicken
Fujianese and Teochew: Mustard greens, Daikon, Seaweed, Pomelo, Bamboo shoots, Congee, Rice noodles, Taro, Fish balls, Oysters, Tofu, Duck
Hakka: Mustard greens, Eggplant, Pickled vegetables, Bitter melon, Pomelo, Rice, Rice noodles, Taro, Hakka stuffed tofu, Chicken, Lean pork, Peanuts
Hong Kong: Gai lan, Bok choy, Water spinach, Mango, Snow peas, Rice, Egg noodles, Congee, Fish balls, Steamed egg, Chicken, Tofu
Hui (Chinese Muslim): Cabbage, Peppers, Daikon, Cucumber, Melon, Hand-pulled noodles, Bing, Millet, Lamb, Lean beef, Tofu, Eggs
Japanese: Daikon, Spinach, Seaweed, Eggplant, Persimmons, Brown rice, Soba, Onigiri, Miso soup, Mackerel, Tofu, Natto
Korean: Kimchi, Namul, Perilla leaves, Seaweed, Pears, Brown rice, Tteok, Glass noodles, Tofu, Doenjang, Bulgogi, Mackerel
Northern Chinese: Napa cabbage, Cucumber, Eggplant, Leeks, Persimmons, Mantou, Bing, Wheat noodles, Tofu, Lamb, Eggs, Peanuts
Okinawan: Bitter melon, Sea grapes, Luffa, Pineapple, Seaweed, Sweet potatoes, Wheat noodles, Rice, Tofu, Eggs, Lean pork, Fish
Shanghainese: Bok choy, Bamboo shoots, Lotus root, Snow peas, Peaches, Rice, Wheat noodles, Bao, Fish, Edamame, Tofu, Shrimp
Sichuanese: Green beans, Eggplant, Cabbage, Mushrooms, Oranges, Rice, Wheat noodles, Sweet potatoes, Tofu, Chicken, Fish, Peanuts
Taiwanese: Water spinach, Sweet potato leaves, Bamboo shoots, Pineapple, Guava, Brown rice, Rice noodles, Taro, Tofu, Eggs, Oysters, Chicken
Zhuang and southern peoples: Pumpkin leaves, Long beans, Bamboo shoots, Mango, Bitter melon, Sticky rice, Rice noodles, Zongzi, Fish, Duck, Tofu, Chicken
# Southeast Asia
Acehnese and Minangkabau: Cassava leaves, Eggplant, Long beans, Cucumber, Jackfruit, Rice, Ketupat, Rice noodles, Rendang, Fish, Eggs, Tempeh
Balinese: Long beans, Urap, Spinach, Mangosteen, Papaya, Red rice, Rice, Ketupat, Satay, Duck, Tempeh, Fish
Burmese (Bamar): Sorrel leaves, Pickled vegetables, Eggplant, Mango, Tomatoes, Rice, Mohinga noodles, Sticky rice, Catfish, Chickpeas, Prawns, Peanuts
Cambodian (Khmer): Water spinach, Eggplant, Banana blossom, Mango, Cucumber, Jasmine rice, Rice noodles, Sticky rice, Fish, Lean beef, Peanuts, Eggs
Cham: Okra, Eggplant, Long beans, Mango, Banana blossom, Rice, Rice noodles, Sticky rice, Fish, Goat curry, Chicken, Mung beans
Chinese Malaysian and Singaporean: Water spinach, Bok choy, Cucumber, Mango, Pineapple, Brown rice, Rice noodles, Egg noodles, Chicken, Tofu, Fish, Prawns
East Timorese: Pumpkin leaves, Papaya, Tomatoes, Mango, Cassava leaves, Corn soup, Rice, Cassava, Fish, Kidney beans, Chicken, Peanuts
Filipino: Pinakbet, Bitter melon, Water spinach, Mango, Calamansi, Brown rice, Pancit, Puto, Chicken adobo, Milkfish, Mung beans, Tofu
Hmong: Mustard greens, Cucumber, Squash, Fresh herbs, Green beans, Sticky rice, Rice, Rice noodles, Chicken, Lean pork, Fish, Tofu
Ilocano: Pinakbet, Bitter melon, Okra, Moringa leaves, Squash, Rice, Suman, Sweet potatoes, Mung beans, Fish, Shrimp, Peanuts
Javanese: Gado-gado, Water spinach, Urap, Papaya, Cucumber, Rice, Ketupat, Cassava, Tempeh, Tofu, Eggs, Satay
Karen: Bamboo shoots, Sorrel leaves, Pumpkin, Bananas, Cucumber, Rice, Sticky rice, Taro, Dried fish, Chicken, Fish, Peanuts
Lao and Isan: Som tam, Bamboo shoots, Fresh herbs, Eggplant, Mango, Sticky rice, Rice noodles, Rice, Fish, Chicken, Lean beef, Peanuts
Malay: Water spinach, Cucumber, Long beans, Mango, Papaya, Coconut rice, Ketupat, Rice noodles, Rendang, Anchovies, Satay, Tempeh
Montagnard and highland Vietnamese: Bamboo shoots, Pumpkin leaves, Eggplant, Bananas, Bitter melon, Sticky rice, Rice, Cassava, Chicken, Fish, Peanuts
Moro (Maguindanao, Maranao, Tausug): Jackfruit, Eggplant, Mango, Water spinach, Bananas, Yellow rice, Rice, Cassava, Tuna, Chicken curry, Rendang, Mung beans
Peranakan: Eggplant, Cucumber, Long beans, Pineapple, Mango, Coconut rice, Rice noodles, Brown rice, Prawns, Chicken curry, Fish, Tofu
Rohingya: Spinach, Bitter melon, Long beans, Mango, Pumpkin, Rice, Whole wheat roti, Rice noodles, Fish, Dal, Chicken curry, Dried fish
Shan: Mustard greens, Tomatoes, Bamboo shoots, Fresh herbs, Oranges, Rice noodles, Sticky rice, Rice, Tofu, Chicken, Fish, Peanuts
Sundanese: Fresh herbs, Lettuce, Cucumber, Long beans, Papaya, Rice, Ketupat, Cassava, Fish, Tempeh, Tofu, Chicken
Thai: Som tam, Eggplant, Water spinach, Mango, Pineapple, Jasmine rice, Rice noodles, Brown rice, Chicken curry, Fish, Tofu, Prawns
Vietnamese: Fresh herbs, Water spinach, Bitter melon, Cucumber, Pomelo, Rice noodles, Brown rice, Bánh chưng, Pho broth with beef, Tofu, Fish, Shrimp
Visayan: Moringa leaves, Eggplant, Squash, Mango, Jackfruit, Corn soup, Rice, Suman, Fish, Squid, Mung beans, Chicken
# Pacific Islands, Australia and New Zealand
Aboriginal Australian: Wild greens, Quandong, Limes, Passion fruit, Sweet potato leaves, Damper, Yam, Whole grain bread, Kangaroo, Barramundi, Emu, Macadamia nuts
Anglo-Australian and Pākehā: Beets, Pumpkin, Carrots, Feijoa, Avocado, Whole grain bread, Oats, Potatoes, Lamb, Fish, Eggs, Baked beans
CHamoru (Guam): Cucumber, Papaya, Eggplant, Mango, Spinach, Red rice, Breadfruit, Corn tortillas, Chicken, Fish, Shrimp, Mung beans
Cook Islands Māori and Tahitian: Taro leaves, Papaya, Mango, Pineapple, Cucumber, Taro, Breadfruit, Green bananas, Tuna, Oka iʻa, Chicken, Octopus
Fijian (iTaukei): Taro leaves, Fern shoots, Sea grapes, Papaya, Pineapple, Dalo, Cassava, Breadfruit, Kokoda, Fish, Crab, Chicken
Indo-Fijian: Okra, Eggplant, Pumpkin, Mango, Long beans, Whole wheat roti, Rice, Dalo, Dhal, Fish, Chicken curry, Chickpeas
Kiribati and Tuvaluan: Papaya, Pumpkin, Sweet potato leaves, Bananas, Figs, Taro, Breadfruit, Rice, Tuna, Flying fish, Crab, Clams
Māori: Watercress, Sorrel leaves, Pumpkin, Feijoa, Seaweed, Kūmara, Rēwena, Potatoes, Pāua, Mussels, Eel, Lamb
Marshallese, Chuukese and Pohnpeian: Papaya, Pumpkin, Bananas, Cucumber, Mango, Breadfruit, Taro, Rice, Tuna, Crab, Chicken, Fish
Native Hawaiian: Taro leaves, Seaweed, Papaya, Pineapple, Mango, Poi, Sweet potatoes, Breadfruit, Poke, Fish, Octopus, Macadamia nuts
Papua New Guinean: Fern shoots, Pumpkin leaves, Taro leaves, Pineapple, Papaya, Sweet potatoes, Sago, Taro, Fish, Chicken, Peanuts, Lean pork
Samoan: Taro leaves, Cucumber, Papaya, Mango, Bananas, Taro, Breadfruit, Green bananas, Oka iʻa, Chicken, Octopus, Fish
Solomon Islander and ni-Vanuatu: Taro leaves, Fern shoots, Papaya, Mango, Pumpkin leaves, Yam, Taro, Breadfruit, Fish, Chicken, Clams, Crab
Tongan: Taro leaves, Watermelon, Papaya, Pineapple, Tomatoes, Yam, Taro, Cassava, Fish, Chicken, Octopus, Lamb
Torres Strait Islander: Sweet potato leaves, Papaya, Pumpkin, Mango, Bananas, Yam, Taro, Damper, Crayfish, Mackerel, Crab, Chicken
# Northern Europe
Danish: Red cabbage, Cabbage, Carrots, Beets, Strawberries, Dark rye bread, New potatoes, Oats, Herring, Mackerel, Eggs, Lean pork
English: Carrots, Cabbage, Brussels sprouts, Apples, Watercress, Whole grain bread, Potatoes, Oats, Haddock, Baked beans, Lean beef, Eggs
Estonian: Sauerkraut, Beets, Cucumber, Lingonberries, Carrots, Dark rye bread, Barley, Potatoes, Herring, Peas, Kefir, Lean pork
Faroese: Rutabaga, Cabbage, Kale, Red currants, Carrots, Potatoes, Dark rye bread, Barley, Cod, Lamb, Haddock, Salmon
Finnish: Cabbage, Cucumber, Lingonberries, Bilberries, Wild mushrooms, Rye bread, Barley, New potatoes, Salmon, Pea soup, Herring, Quark
Greenlandic (Kalaallit): Crowberries, Bilberries, Sorrel leaves, Kelp, Cabbage, Potatoes, Barley, Seal, Halibut, Reindeer, Muskox
Icelandic: Rutabaga, Cabbage, Bilberries, Dulse, Carrots, Dark rye bread, Barley, Potatoes, Skyr, Cod, Lamb, Haddock
Irish: Cabbage, Carrots, Dulse, Leeks, Apples, Soda bread, Potatoes, Oats, Irish stew, Salmon, Eggs, Mussels
Latvian: Sauerkraut, Beets, Cucumber, Cranberries, Sorrel leaves, Rye bread, Potatoes, Barley, Peas, Herring, Quark, Lean pork
Lithuanian: Beets, Cabbage, Cucumber, Wild mushrooms, Cranberries, Rye bread, Potato dumplings, Buckwheat, Herring, Kefir, Lean pork, Eggs
Norwegian: Cabbage, Carrots, Cloudberries, Rutabaga, Bilberries, Lefse, Potatoes, Whole grain bread, Salmon, Fårikål, Cod, Eggs
Sámi: Cloudberries, Lingonberries, Sorrel leaves, Crowberries, Wild mushrooms, Flatbread, Potatoes, Barley, Reindeer, Arctic char, Whitefish, Elk
Scottish: Kale, Rutabaga, Raspberries, Leeks, Carrots, Oats, Potatoes, Oatcakes, Salmon, Haddock, Venison, Lentil soup
Swedish: Cucumber, Lingonberries, Cabbage, Carrots, Bilberries, Rye crispbread, New potatoes, Oats, Herring, Köttbullar, Salmon, Pea soup
Welsh: Leeks, Laverbread, Carrots, Cabbage, Apples, Potatoes, Whole grain bread, Oatcakes, Lamb, Clams, Cheese, Haddock
# Western and Southern Europe
Albanian: Peppers, Spinach, Eggplant, Olives, Figs, Cornbread, Whole grain bread, Pilaf, White beans, Lamb, Yogurt, Feta
Austrian: Cabbage, Red cabbage, Cucumber, Apricots, Pumpkin, Bread dumplings, Rye bread, Potatoes, Lean beef, Quark, Trout, Eggs
Basque: Peppers, Leeks, Green beans, Apples, Tomatoes, Crusty bread, Cornbread, Potatoes, Bacalao, Squid, Red beans, Tuna
Belgian (Flemish, Walloon): Brussels sprouts, Chicory, Leeks, Carrots, Pears, Potatoes, Whole grain bread, Buckwheat pancakes, Mussels, Rabbit, Chicken, Eggs
Breton: Artichokes, Cauliflower, Onions, Apples, Seaweed, Galettes, Potatoes, Whole grain bread, Oysters, Mackerel, Eggs, Mussels
Canary Islander: Tomatoes, Peppers, Bananas, Watercress, Papaya, Papas arrugadas, Corn soup, Barley, Fish, Chickpeas, Goat, White cheese
Catalan: Roasted peppers, Tomatoes, Eggplant, Spinach, Oranges, Crusty bread, Paella rice, Vermicelli, White beans, Bacalao, Hazelnuts, Squid
Corsican and Sardinian: Artichokes, Zucchini, Tomatoes, Figs, Wild greens, Flatbread, Polenta, Barley bread, Sardines, Chickpeas, Lamb, Chestnuts
Cypriot: Greek salad, Okra, Olives, Figs, Artichokes, Pita, Bulgur, Trahana, Halloumi, Lentils, Souvlaki, Octopus
Dutch and Frisian: Kale, Carrots, Cabbage, Pears, Chicory, Whole grain bread, Potatoes, Buckwheat pancakes, Herring, Pea soup, Cheese, Eggs
French: Ratatouille, Leeks, Green beans, Lettuce, Apples, Baguette, Buckwheat pancakes, Potatoes, Lentils, Chicken, White beans, Trout
Galician: Turnip greens, Green peppers, Cabbage, Mushrooms, Apples, Cornbread, Rye bread, Potatoes, Octopus, White beans, Hake, Mussels
German: Red cabbage, Sauerkraut, Asparagus, Cucumber, Cherries, Pumpernickel, Spaetzle, Potatoes, Lentil soup, Herring, Quark, Lean pork
Greek: Greek salad, Wild greens, Eggplant, Olives, Grapes, Barley rusks, Pita, Rice, Gigantes, Lentils, Souvlaki, Yogurt
Italian: Tomatoes, Broccoli, Zucchini, Arugula, Oranges, Whole wheat pasta, Polenta, Farro, Borlotti beans, Anchovies, Lentils, Chicken
Maltese: Tomatoes, Artichokes, Pumpkin, Olives, Oranges, Crusty bread, Whole wheat pasta, Barley, Rabbit, Fava beans, Tuna, White cheese
Portuguese and Azorean: Kale, Tomatoes, Turnip greens, Pineapple, Oranges, Broa, Potatoes, Rice, Bacalhau, Sardines, Chickpeas, Octopus
Romani: Cabbage, Peppers, Tomatoes, Onions, Wild greens, Flatbread, Polenta, Potatoes, Bean soup, Chicken, Rabbit, Eggs
Sicilian: Eggplant, Tomatoes, Olives, Oranges, Artichokes, Whole wheat pasta, Couscous, Focaccia, Sardines, Chickpeas, Almonds, Tuna
Spanish: Gazpacho, Peppers, Spinach, Oranges, Olives, Crusty bread, Paella rice, Potatoes, Chickpeas, Tortilla española, Sardines, Lentils
Swiss: Swiss chard, Leeks, Carrots, Apples, Cabbage, Potatoes, Rye bread, Oats, Cheese, Trout, Eggs, Hazelnuts
# Central and Eastern Europe
Belarusian: Beets, Cabbage, Wild mushrooms, Cucumber, Cranberries, Potato dumplings, Rye bread, Buckwheat, Tvorog, Lean pork, Pike, Kefir
Bosnian: Peppers, Cabbage, Spinach, Plums, Onions, Whole grain bread, Pita, Rice, Ćevapi, White beans, Yogurt, Lamb
Bulgarian: Shepherd salad, Roasted peppers, Eggplant, Grapes, Cabbage, Whole grain bread, Bulgur, Potatoes, Yogurt, Feta, Bean soup, Lentils
Crimean Tatar: Peppers, Eggplant, Tomatoes, Grapes, Onions, Pilaf, Tandoor bread, Wheat noodles, Lamb, Mantı, Yogurt, Chickpeas
Croatian: Swiss chard, Ajvar, Tomatoes, Figs, Cabbage, Polenta, Whole grain bread, Potatoes, Sardines, Octopus, Bean soup, Cottage cheese
Czech: Cabbage, Cucumber, Carrots, Plums, Wild mushrooms, Bread dumplings, Rye bread, Potatoes, Carp, Lentils, Lean beef, Eggs
Hungarian: Lecsó, Cabbage, Cucumber, Cherries, Peppers, Spaetzle, Whole grain bread, Potatoes, Goulash, Bean soup, Cottage cheese, Carp
Macedonian: Ajvar, Shepherd salad, Peppers, Cabbage, Watermelon, Whole grain bread, Pilaf, Cornbread, White beans, Yogurt, Lamb, Trout
Moldovan: Tomatoes, Eggplant, Grapes, Cabbage, Peppers, Mămăligă, Whole grain bread, Bulgur, White cheese, White beans, Chicken, Carp
Polish: Sauerkraut, Beets, Cucumber, Apples, Wild mushrooms, Rye bread, Buckwheat, Pierogi, Herring, Cottage cheese, Pea soup, Carp
Romanian: Eggplant, Cabbage, Peppers, Plums, Tomatoes, Mămăligă, Whole grain bread, Potatoes, White cheese, Bean soup, Trout, Chicken
Russian: Borscht, Cabbage, Cucumber, Wild mushrooms, Black currants, Buckwheat, Rye bread, Potatoes, Salmon, Tvorog, Kefir, Chicken
Rusyn and Carpathian: Sauerkraut, Wild mushrooms, Beets, Plums, Cabbage, Polenta, Potatoes, Rye bread, White cheese, Peas, Trout, Lean pork
Serbian and Montenegrin: Ajvar, Shepherd salad, Cabbage, Plums, Peppers, Whole grain bread, Cornbread, Potatoes, White beans, Ćevapi, Trout, Yogurt
Slovak: Sauerkraut, Cabbage, Carrots, Plums, Wild mushrooms, Potato dumplings, Rye bread, Potatoes, Lentils, White cheese, Trout, Lean pork
Slovenian: Sauerkraut, Dandelion greens, Turnips, Apples, Wild mushrooms, Buckwheat, Rye bread, Potatoes, Trout, White beans, Cottage cheese, Eggs
Ukrainian: Borscht, Cabbage, Cucumber, Cherries, Beets, Varenyky, Buckwheat, Rye bread, Tvorog, Peas, Carp, Chicken
# Food traditions of faith and choice
Buddhist vegetarian: Bok choy, Mushrooms, Lotus root, Carrots, Oranges, Brown rice, Rice noodles, Mantou, Tofu, Seitan, Peanuts, Edamame
Halal: Spinach, Tomatoes, Okra, Dates, Oranges, Brown rice, Whole wheat roti, Couscous, Lentils, Chickpeas, Fish, Yogurt
Hindu vegetarian: Okra, Cauliflower, Spinach, Pumpkin, Mango, Whole wheat roti, Basmati rice, Idli, Dal, Chana, Paneer, Curd
Ital (Rastafari): Callaloo, Pumpkin, Okra, Carrots, Mango, Yam, Brown rice, Breadfruit, Kidney beans, Pigeon peas, Peanuts
Jain: Okra, Cabbage, Bottle gourd, Green peppers, Mango, Whole wheat roti, Rice, Khichdi, Mung beans, Chana, Curd, Dal
Kosher: Cucumber, Carrots, Beets, Tomatoes, Apples, Whole grain bread, Buckwheat, Brown rice, Salmon, Lentils, Eggs, Chickpeas
Sikh langar: Cauliflower, Carrots, Spinach, Kachumber, Bananas, Whole wheat roti, Rice, Makki roti, Dal, Rajma, Paneer, Chana
Vegan: Broccoli, Kale, Tomatoes, Blueberries, Peppers, Quinoa, Oats, Whole grain bread, Tofu, Lentils, Chickpeas, Almonds
Vegetarian: Spinach, Broccoli, Carrots, Apples, Mushrooms, Brown rice, Whole wheat pasta, Whole grain bread, Eggs, Black beans, Yogurt, Tofu`;

  // One of each, from many places, before anyone picks a culture
  var MIX = 'Saag, Kimchi, Nopales, Callaloo, Fiddleheads, Mango, Blueberries, Okra, Injera, Wild rice, Corn tortillas, Jollof rice, Whole wheat roti, Breadfruit, Dal, Arctic char, Falafel, Tofu, Akara, Black beans';

  /* ---------- drawings: each shape is [svg, face x, face y, face size] in a 100 x 100 box ---------- */
  function mix(c, f) {
    var t = f > 0 ? 255 : 0, a = Math.abs(f);
    return '#' + [1, 3, 5].map(function (i) { var v = parseInt(c.slice(i, i + 2), 16); return ('0' + Math.round(v + (t - v) * a).toString(16)).slice(-2); }).join('');
  }
  function P(d, f, x) { return '<path d="' + d + '" fill="' + f + '"' + (x || '') + '/>'; }
  function L(d, s, w, o) { return '<path d="' + d + '" fill="none" stroke="' + s + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
  function C(x, y, r, f, o) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
  function E(x, y, a, b, f, t) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '"' + (t ? ' transform="rotate(' + t + ' ' + x + ' ' + y + ')"' : '') + '/>'; }
  function bowl(top, c) { // a painted bowl with something in it
    return top + P('M10 50H90Q90 88 62 92H38Q10 88 10 50Z', c) + P('M64 50H90Q90 88 62 92H52Q70 84 64 50Z', mix(c, -.16)) + L('M10 50H90', mix(c, .4), 5) + L('M36 94H64', mix(c, -.3), 5);
  }
  var GREEN = '#579062';
  var SHAPES = {
    leaf: function (c, d, l) { return [P('M50 94Q8 78 14 44Q20 24 34 30Q34 8 50 6Q66 8 66 30Q80 24 86 44Q92 78 50 94Z', c) + P('M50 94Q92 78 86 44Q82 28 70 29Q80 64 50 94Z', d) + L('M50 92V26M50 44L36 34M50 44L64 34M50 80L26 58M50 80L74 58', l, 3), 50, 60, 1]; },
    fern: function (c, d, l) { return [L('M50 96V80', d, 11) + C(50, 48, 36, c) + L('M50 84A36 36 0 1 1 84 44Q82 22 58 18', d, 8) + L('M24 30l-8-5M36 18l-3-9M52 12V3M16 48H6', l, 5), 48, 48, .95]; },
    kelp: function (c, d, l) { return [P('M34 96Q10 76 26 54T22 8Q52 14 44 42Q42 30 58 4Q82 24 68 50T72 96Z', c) + P('M58 4Q82 24 68 50T72 96H58Q62 70 56 50T58 4Z', d) + L('M36 24Q42 44 36 60', l, 4), 48, 66, .9]; },
    broccoli: function (c, d, l) { return [P('M38 60H62L58 92Q50 98 42 92Z', c === '#fcf2de' ? '#aeca8c' : '#acc98f') + C(26, 46, 20, d) + C(74, 46, 20, d) + C(38, 28, 21, c) + C(62, 27, 21, c) + C(50, 48, 26, c) + C(30, 24, 4, l) + C(58, 14, 4, l) + C(80, 40, 4, c) + C(20, 42, 4, c), 50, 47, .95]; },
    carrot: function (c, d, l) { return [L('M50 24Q42 8 30 8M50 24Q50 8 52 2M50 24Q58 8 72 10', '#5a9d68', 8) + P('M24 34Q26 20 50 20Q74 20 76 34Q74 66 50 98Q26 66 24 34Z', c) + P('M76 34Q74 66 50 98Q58 60 60 21Q74 22 76 34Z', d) + L('M30 60h8M58 72h7M40 80h6', d, 3.5) + L('M34 30q4-4 10-4', l, 4), 49, 42, .95]; },
    beet: function (c, d, l) { return [L('M50 32Q36 16 34 4M50 32V4M50 32Q64 16 68 6', '#5a9d68', 7) + P('M50 98Q52 90 46 84Q12 80 14 54Q18 28 50 28Q82 28 86 54Q88 80 56 84Q52 92 50 98Z', c) + P('M86 54Q88 80 56 84Q74 62 62 29Q84 32 86 54Z', d) + L('M24 50q3-10 13-13', l, 5), 50, 56, 1.05]; },
    tomato: function (c, d, l) { return [C(50, 54, 40, c) + P('M90 54A40 40 0 0 1 50 94Q80 72 66 17A40 40 0 0 1 90 54Z', d) + P('M50 24Q34 32 26 24Q36 18 42 16Q44 8 50 4Q54 10 58 16Q68 18 74 24Q64 32 50 24Z', GREEN) + L('M18 48q3-12 14-17', l, 6), 48, 56, 1.1]; },
    apple: function (c, d, l) { return [L('M50 26Q48 12 56 4', '#71533f', 5) + E(68, 14, 13, 6, GREEN, -22) + P('M50 26Q24 14 12 38Q6 74 34 94Q44 96 50 91Q56 96 66 94Q94 74 88 38Q76 14 50 26Z', c) + P('M88 38Q94 74 66 94Q60 96 54 93Q82 66 66 21Q82 22 88 38Z', d) + L('M20 48q2-13 12-17', l, 6), 48, 58, 1.1]; },
    citrus: function (c, d, l) { return [C(50, 52, 42, c) + C(50, 52, 34, '#fdf5e0') + C(50, 52, 30, mix(c, .22)) + L('M50 24V80M22 52H78M30 32L70 72M70 32L30 72', '#fdf5e0', 3.5) + E(74, 12, 13, 6, GREEN, -24), 50, 52, 1.1]; },
    berry: function (c, d, l) { return [E(38, 14, 13, 6, GREEN, 24) + E(62, 14, 13, 6, GREEN, -24) + C(28, 40, 19, d) + C(72, 40, 19, d) + C(30, 70, 19, d) + C(70, 70, 19, d) + C(50, 30, 18, c) + C(50, 82, 16, c) + C(50, 55, 25, c) + L('M22 34q2-6 7-8M44 20q3-4 8-4M66 32q3-4 7-4', l, 3.5), 50, 55, .95]; },
    eggplant: function (c, d, l) { return [P('M52 26Q26 30 18 58Q14 94 50 96Q86 94 82 58Q74 30 52 26Z', c) + P('M82 58Q86 94 50 96Q76 78 64 30Q78 40 82 58Z', d) + P('M30 34Q34 16 48 18L50 4L58 5L56 18Q70 18 74 36Q64 30 58 38Q50 28 44 38Q38 30 30 34Z', GREEN) + L('M26 62q2-14 10-19', l, 5.5), 48, 62, 1.05]; },
    okra: function (c, d, l) { return [P('M36 20H64L70 50Q70 80 50 98Q30 80 30 50Z', c) + P('M54 20H64L70 50Q70 80 50 98Q58 60 54 20Z', d) + P('M32 20Q34 10 44 10L46 2H54L56 10Q66 10 68 20Q50 28 32 20Z', GREEN) + L('M40 30L37 52Q38 72 47 86', l, 3.5), 50, 48, .85]; },
    pepper: function (c, d, l) { return [P('M50 24Q36 14 22 22Q8 34 16 62Q22 92 36 94Q44 94 50 88Q56 94 64 94Q78 92 84 62Q92 34 78 22Q64 14 50 24Z', c) + P('M78 22Q92 34 84 62Q78 92 64 94Q58 94 53 91Q74 70 66 18Q72 18 78 22Z', d) + L('M50 26Q48 12 58 6', GREEN, 8) + P('M36 22Q50 14 64 22Q58 32 50 26Q42 32 36 22Z', GREEN) + L('M24 40q1-8 8-10', l, 5.5), 48, 56, 1.05]; },
    corn: function (c, d, l) { return [P('M50 6Q74 14 74 50Q72 84 50 92Q28 84 26 50Q26 14 50 6Z', c) + '<g fill="' + d + '">' + [22, 34, 46, 58, 70].map(function (y) { return [34, 44, 56, 66].map(function (x) { return '<circle cx="' + x + '" cy="' + y + '" r="3"/>'; }).join(''); }).join('') + '</g>' + P('M50 98Q12 88 14 46Q34 58 42 90Z', '#85ae63') + P('M50 98Q88 88 86 46Q66 58 58 90Z', '#689656'), 50, 44, .95]; },
    squash: function (c, d, l) { return [L('M50 26Q48 14 58 6', '#67834e', 8) + E(24, 60, 20, 31, d) + E(76, 60, 20, 31, d) + E(36, 60, 20, 34, c) + E(64, 60, 20, 34, c) + E(50, 60, 19, 36, mix(c, .12)) + L('M24 40q4-8 10-9', l, 5), 50, 60, 1.05]; },
    cabbage: function (c, d, l) { return [C(50, 52, 42, c) + P('M50 94Q6 90 10 44Q20 66 40 70Q34 84 50 94Z', d) + P('M50 94Q94 90 90 44Q80 66 60 70Q66 84 50 94Z', d) + L('M50 14V32M50 24L38 14M50 24L62 14M24 30Q34 34 38 44M76 30Q66 34 62 44', l, 4), 50, 52, 1.05]; },
    cuke: function (c, d, l) { return [P('M20 80Q8 60 34 34T80 14Q96 26 70 58T34 92Q24 90 20 80Z', c) + P('M80 14Q96 26 70 58T34 92Q30 91 27 89Q56 74 70 46T80 14Z', d) + L('M26 60l4 3M42 38l4 4M66 22l3 4M36 84l3-3M64 60l3 3', l, 4), 46, 56, .95]; },
    avocado: function (c, d) { return [P('M50 4Q64 6 70 32Q92 52 82 76Q72 96 50 96Q28 96 18 76Q8 52 30 32Q36 6 50 4Z', '#496541') + P('M50 12Q60 14 64 36Q82 54 74 74Q66 88 50 88Q34 88 26 74Q18 54 36 36Q40 14 50 12Z', '#d8deab') + C(50, 64, 19, '#806148') + L('M40 58q3-6 9-7', '#b39072', 4), 50, 34, .7]; },
    mango: function (c, d, l) { return [E(66, 12, 14, 6, GREEN, -18) + L('M52 20Q50 12 56 6', '#71533f', 5) + P('M52 18Q90 20 90 56Q86 94 48 94Q12 92 10 62Q14 24 52 18Z', c) + P('M52 18Q90 20 90 56Q86 94 48 94Q88 74 52 18Z', '#e18e6b') + L('M20 58q4-18 20-24', l, 6), 46, 60, 1.05]; },
    banana: function (c, d, l) { return [P('M74 6L86 10Q92 52 66 80Q42 100 14 88Q8 82 14 76Q44 74 58 50Q70 30 74 6Z', c) + P('M86 10Q92 52 66 80Q42 100 14 88Q54 84 70 54Q82 30 80 8Z', d) + P('M74 6L86 10L85 18L73 16Z', '#715c3f') + L('M20 80Q42 78 54 62', l, 4), 54, 66, .85]; },
    papaya: function (c, d) { return [P('M50 4Q68 8 74 40Q86 96 50 97Q14 96 26 40Q32 8 50 4Z', '#91ad63') + P('M50 12Q62 16 67 42Q76 89 50 90Q24 89 33 42Q38 16 50 12Z', c) + E(50, 68, 12, 17, mix(c, -.22)) + [[46, 60], [54, 62], [47, 70], [54, 73], [49, 79]].map(function (p) { return C(p[0], p[1], 3, '#2e2528'); }).join(''), 50, 34, .8]; },
    pineapple: function (c, d) { return [P('M50 36L28 14L42 18L40 2L50 14L60 2L58 18L72 14Z', '#5a9d68') + E(50, 64, 30, 34, c) + L('M26 48L60 95M38 34L76 84M74 48L40 95M62 34L24 84', d, 3.5), 50, 62, 1]; },
    spiky: function (c, d, l) { var s = ''; for (var i = 0; i < 18; i++) { var a = i / 18 * 6.283; s += (i ? 'L' : 'M') + (50 + Math.cos(a) * (i % 2 ? 38 : 46)).toFixed(1) + ' ' + (54 + Math.sin(a) * (i % 2 ? 36 : 43)).toFixed(1); } return [L('M50 18V4', '#71533f', 7) + P(s + 'Z', c) + '<g fill="' + d + '">' + [[28, 34], [50, 26], [72, 34], [18, 54], [82, 54], [28, 78], [50, 86], [72, 78]].map(function (p) { return '<path d="M' + (p[0] - 4) + ' ' + (p[1] + 3) + 'l4-7l4 7z"/>'; }).join('') + '</g>', 50, 54, 1.05]; },
    onion: function (c, d, l) { return [P('M50 26Q46 12 38 6Q50 10 52 4Q56 12 64 8Q54 16 54 26Q92 34 90 62Q84 92 50 92Q16 92 10 62Q10 34 50 26Z', c) + P('M54 26Q92 34 90 62Q84 92 50 92Q80 64 54 26Z', d) + L('M46 32Q22 50 34 84M56 32Q70 44 72 58', l, 3) + L('M42 93v4M50 93v5M58 93v4', '#e3d6bc', 3), 48, 60, 1.05]; },
    leek: function (c, d, l) { return [P('M42 46L26 4L42 12L50 2L58 12L74 4L60 46Z', d) + P('M38 40H62V90Q50 98 38 90Z', '#fdfaec') + P('M38 40H62V54Q50 60 38 54Z', c) + L('M40 97l-3 3M50 97v3M60 95l3 4', '#d4cdb3', 3) + L('M44 60V84', '#dfe1c4', 3), 50, 72, .72]; },
    mushroom: function (c, d, l) { return [P('M36 52H64Q62 78 68 90Q50 98 32 90Q38 78 36 52Z', '#fef3e3') + P('M56 52H64Q62 78 68 90Q62 94 54 94Q58 76 56 52Z', '#e3d3bf') + P('M6 54Q8 10 50 8Q92 10 94 54Q72 64 50 60Q28 64 6 54Z', c) + P('M94 54Q92 10 60 9Q80 30 72 61Q86 60 94 54Z', d) + C(28, 32, 6, l) + C(58, 22, 5, l) + C(46, 42, 4, l), 50, 74, .68]; },
    beans: function (c, d, l) { return [L('M14 26Q50 18 86 34', d, 13) + L('M12 78Q50 86 88 70', d, 13) + P('M6 50Q10 34 50 34Q90 34 95 50Q90 68 50 68Q10 68 6 50Z', c) + L('M14 45Q24 40 34 39', l, 4) + L('M95 50l4-4', d, 4), 50, 51, .9]; },
    olive: function (c, d, l) { return [L('M50 30Q50 12 76 6', '#6b734a', 4) + E(74, 18, 15, 6, '#87a26d', 20) + E(30, 14, 15, 6, '#87a26d', -14) + L('M30 14Q44 14 50 26', '#6b734a', 4) + E(50, 62, 30, 35, c) + P('M80 62A30 35 0 0 1 50 97Q76 76 62 30A30 35 0 0 1 80 62Z', d) + C(50, 34, 5, '#cd7162') + L('M27 58q1-10 8-15', l, 5), 48, 64, 1]; },
    date: function (c, d, l) { return [E(28, 62, 18, 32, d, 18) + E(72, 62, 18, 32, d, -18) + E(50, 56, 25, 40, c) + L('M50 16V6', '#b9a073', 7) + L('M34 48q1-14 8-20M62 34q6 10 5 22M38 82q8 6 18 4', l, 3.5), 50, 56, .95]; },
    melon: function (c, d) { return [P('M4 36H96Q90 88 50 90Q10 88 4 36Z', '#5a9d68') + P('M11 36H89Q82 80 50 82Q18 80 11 36Z', '#eff8df') + P('M17 36H83Q76 74 50 75Q24 74 17 36Z', c) + [[28, 44], [72, 44], [36, 66], [64, 66]].map(function (p) { return E(p[0], p[1], 2.6, 4, '#2e2528'); }).join(''), 50, 50, .85]; },
    cactus: function (c, d, l) { return [E(26, 30, 15, 22, d, -24) + E(74, 28, 15, 22, d, 24) + E(50, 60, 32, 37, c) + '<g fill="' + l + '">' + [[32, 40], [68, 40], [24, 62], [76, 62], [36, 84], [64, 84], [50, 32], [24, 26], [76, 24]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.6"/>'; }).join('') + '</g>' + E(40, 20, 6, 5, '#dd6b4d'), 50, 60, 1]; },
    lotus: function (c, d) { return [C(50, 52, 43, d) + C(50, 50, 41, c) + [[50, 20], [76, 34], [76, 66], [50, 82], [24, 66], [24, 34]].map(function (p) { return E(p[0], p[1], 7.5, 6, mix(d, -.25)); }).join(''), 50, 50, .9]; },
    artichoke: function (c, d, l) { return [P('M42 82H58V98H42Z', d) + P('M50 4Q92 36 78 78Q50 96 22 78Q8 36 50 4Z', c) + P('M20 46Q30 48 34 62Q24 66 20 74Q12 60 20 46ZM80 46Q70 48 66 62Q76 66 80 74Q88 60 80 46ZM50 4Q62 14 60 28Q50 34 40 28Q38 14 50 4ZM28 28Q38 30 38 42Q28 44 22 50Q20 38 28 28ZM72 28Q62 30 62 42Q72 44 78 50Q80 38 72 28Z', d) + L('M50 12v10', l, 3), 50, 58, .9]; },
    salad: function (c, d, l) { return [bowl(E(28, 40, 18, 13, d, -20) + E(72, 40, 18, 13, d, 20) + E(50, 34, 20, 16, c) + C(34, 30, 8, '#cc5f6b') + C(66, 30, 8, '#e6b25a') + C(50, 22, 7, '#e08a5a') + E(48, 40, 9, 4, l, 12), '#8fb3b8'), 50, 68, 1]; },
    bowl: function (c, d, l) { return [bowl(E(50, 46, 38, 15, c) + E(34, 42, 9, 5, l) + E(62, 40, 10, 5, d) + E(50, 48, 7, 4, l) + E(74, 46, 6, 4, GREEN) + E(26, 48, 5, 3, GREEN), '#e08a5a'), 50, 68, 1]; },
    rice: function (c, d, l) { return [bowl(P('M14 50Q18 14 50 12Q82 14 86 50Z', c) + P('M86 50Q82 14 60 13Q76 30 70 50Z', d) + '<g fill="' + (c === '#4a3934' ? '#877268' : mix(c, -.22)) + '">' + [[30, 34, 20], [42, 22, -30], [56, 30, 40], [38, 42, -10], [66, 40, 10], [50, 40, 60], [72, 28, -40]].map(function (p) { return E(p[0], p[1], 4.6, 1.9, 'inherit', p[2]).replace(' fill="inherit"', ''); }).join('') + '</g>', '#8e7abf'), 50, 68, 1]; },
    flat: function (c, d, l) { return [E(50, 58, 45, 38, d) + E(50, 52, 45, 38, c) + '<g fill="' + mix(c, -.32) + '" opacity=".6">' + [[24, 40, 6], [72, 30, 5], [80, 58, 6], [32, 74, 5], [62, 80, 6], [46, 22, 5], [16, 60, 4]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="' + p[2] * .7 + '"/>'; }).join('') + '</g>' + L('M12 44Q18 26 36 20', l, 4), 50, 52, 1.1]; },
    holes: function (c, d) { return [E(50, 58, 45, 38, d) + E(50, 52, 45, 38, c) + '<g fill="' + d + '">' + [[20, 44], [30, 30], [44, 22], [58, 22], [72, 30], [82, 44], [18, 58], [82, 60], [28, 72], [42, 80], [58, 80], [72, 72], [36, 38], [64, 36], [50, 74]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3"/>'; }).join('') + '</g>', 50, 53, 1.05]; },
    loaf: function (c, d, l) { return [P('M8 58Q4 26 30 24Q50 10 70 24Q96 26 92 58V82Q92 90 82 90H18Q8 90 8 82Z', c) + P('M92 58V82Q92 90 82 90H66Q80 60 68 22Q96 26 92 58Z', d) + L('M30 26L38 38M48 20L56 32M66 24L74 36', l, 5), 48, 62, 1.1]; },
    ball: function (c, d, l) { return [E(50, 90, 44, 8, '#8fb3b8') + P('M10 70Q8 22 50 20Q92 22 90 70Q88 90 50 90Q12 90 10 70Z', c) + P('M90 70Q88 90 50 90Q86 70 62 21Q92 28 90 70Z', d) + L('M20 58q3-20 20-26', l, 6), 48, 60, 1.15]; },
    noodles: function (c, d) { return [bowl(P('M14 50Q16 18 50 16Q84 18 86 50Z', c) + L('M22 48Q24 30 42 28Q58 26 58 40Q56 50 44 46M34 50Q36 38 50 36M64 48Q80 40 70 28Q60 18 44 20', d, 3.5) + L('M70 30L94 4M78 34L99 12', '#9a7156', 4), '#dd6b4d'), 50, 68, 1]; },
    porridge: function (c, d, l) { return [bowl(E(50, 48, 39, 13, c) + L('M30 46q8-6 16 0t16 0', d, 3.5) + L('M34 28q-5-7 0-13M50 26q-5-7 0-13M66 28q-5-7 0-13', '#fff', 4, .6), '#8ba888'), 50, 68, 1]; },
    root: function (c, d, l) { return [P('M30 14Q48 0 64 14Q84 40 74 74Q66 98 50 98Q32 98 26 74Q16 40 30 14Z', c) + P('M64 14Q84 40 74 74Q66 98 50 98Q68 60 56 7Q61 9 64 14Z', d) + E(46, 11, 16, 8, '#fdf4e2', 8) + L('M28 34q8 4 14 0M60 84q-8 3-14 0M30 74q6 3 10 1', d, 3.5), 48, 52, 1]; },
    potato: function (c, d, l) { return [P('M12 60Q6 30 36 22Q70 8 88 38Q98 72 66 86Q22 98 12 60Z', c) + P('M88 38Q98 72 66 86Q50 90 38 88Q82 72 72 20Q82 26 88 38Z', d) + C(28, 74, 2.6, d) + C(54, 28, 2.6, d) + C(66, 74, 2.6, d) + L('M20 52q2-13 15-18', l, 5), 48, 56, 1.1]; },
    plantain: function (c, d, l) { return [P('M10 30Q8 18 20 20Q50 62 88 60Q98 64 92 74Q74 92 46 82Q16 68 10 30Z', c) + P('M92 74Q74 92 46 82Q30 76 21 62Q50 82 88 66Q93 67 92 74Z', d) + P('M10 30Q8 18 20 20L23 25L11 35Z', '#644f39') + L('M30 42Q46 58 62 62', l, 4), 50, 68, .8]; },
    wrap: function (c, d, l) { return [P('M16 30L50 8L84 30V76L50 96L16 76Z', c) + P('M50 8L84 30V76L50 96Z', d) + L('M24 36V72M36 28V84M64 28V84M76 36V72', l, 2.5, .5) + L('M16 34H84M16 74H84', '#f5e5be', 5) + L('M50 34l-9-10M50 34l9-10', '#f5e5be', 5), 50, 56, 1]; },
    bun: function (c, d, l) { return [P('M8 72Q6 28 50 24Q94 28 92 72Q92 86 78 86H22Q8 86 8 72Z', c) + P('M92 72Q92 86 78 86H60Q82 60 64 26Q94 34 92 72Z', mix(c, -.12)) + L('M50 26Q48 36 40 42M50 26Q54 36 62 40M50 26V38', mix(c, -.2), 3) + E(50, 90, 44, 5, GREEN), 48, 64, 1.05]; },
    fish: function (c, d, l) { return [P('M70 50L96 26Q90 50 96 76Z', d) + P('M46 22Q58 8 70 18L64 34Z', d) + P('M4 52Q18 20 48 20Q72 24 80 50Q70 78 46 80Q16 80 4 52Z', c) + P('M4 52Q14 74 46 80Q70 78 80 50Q66 66 40 64Q18 62 4 52Z', mix(c, .4)) + L('M58 38q6 5 0 10M66 46q5 4 0 9M56 56q6 4 0 8', d, 3.5) + L('M20 36Q28 27 40 26', l, 4), 32, 48, 1]; },
    shrimp: function (c, d, l) { return [L('M26 24Q10 14 6 4M30 22Q22 8 26 2', d, 3.5) + P('M22 42Q24 14 56 14Q92 18 92 56Q88 90 54 92L42 98L46 82Q70 76 68 56Q64 44 46 54Q24 58 22 42Z', c) + L('M72 20Q64 28 66 40M88 38Q78 40 70 48M90 66Q80 62 70 62M76 86Q70 78 64 74', d, 4) + P('M54 92L36 98L44 82Z', d) + L('M40 58l-4 10M50 58l-1 11M58 60l2 10', d, 3.5), 44, 34, .85]; },
    clam: function (c, d, l) { return [P('M8 62Q12 14 50 12Q88 14 92 62Q72 74 50 74Q28 74 8 62Z', c) + L('M50 72V16M50 72L26 24M50 72L74 24M50 72L12 44M50 72L88 44', d, 3.5) + P('M10 66Q28 80 50 80Q72 80 90 66Q84 94 50 94Q16 94 10 66Z', mix(c, .35)) + C(50, 80, 4, '#fff'), 50, 46, .95]; },
    crab: function (c, d, l) { return [L('M20 62L4 70M22 74L8 86M80 62L96 70M78 74L92 86M22 46Q8 40 12 26M78 46Q92 40 88 26', d, 6) + P('M12 30Q0 14 14 6L16 18L26 12Q28 28 12 30ZM88 30Q100 14 86 6L84 18L74 12Q72 28 88 30Z', c) + E(50, 60, 33, 26, c) + P('M83 60A33 26 0 0 1 50 86Q76 76 64 36A33 26 0 0 1 83 60Z', d) + L('M26 52q4-9 13-11', l, 4.5), 49, 58, 1]; },
    squid: function (c, d, l) { return [L('M28 62Q12 70 16 90M38 66Q32 82 24 96M50 68V98M62 66Q68 82 76 96M72 62Q88 70 84 90', d, 8) + P('M50 4Q82 18 80 56Q66 74 50 74Q34 74 20 56Q18 18 50 4Z', c) + P('M50 4Q82 18 80 56Q66 74 50 74Q72 46 50 4Z', d) + C(32, 34, 3, d) + C(42, 20, 3, d), 49, 48, 1]; },
    egg: function (c, d) { return [P('M12 58Q2 34 26 26Q36 8 56 16Q84 10 88 36Q100 58 80 74Q70 94 48 86Q18 92 12 58Z', '#fff') + P('M80 74Q70 94 48 86Q34 89 25 83Q66 78 88 36Q100 58 80 74Z', '#f1e9f0') + C(50, 50, 25, '#dcb059') + L('M34 44q3-9 11-11', '#eed9a2', 5), 50, 51, .9]; },
    leg: function (c, d, l) { return [L('M70 72L88 90', '#fbf3e6', 11) + C(92, 86, 7, '#fbf3e6') + C(86, 94, 7, '#fbf3e6') + P('M14 54Q4 22 36 12Q74 6 80 40Q82 68 72 78Q34 92 14 54Z', c) + P('M80 40Q82 68 72 78Q54 84 38 78Q74 64 62 12Q76 18 80 40Z', d) + L('M20 42q3-14 16-19', l, 5.5), 44, 46, 1.05]; },
    meat: function (c, d, l) { return [P('M10 56Q2 26 32 16Q58 2 80 20Q100 40 88 66Q76 92 46 88Q16 88 10 56Z', mix(c, -.28)) + P('M12 50Q6 24 34 14Q58 2 78 18Q96 36 84 60Q72 82 46 80Q18 80 12 50Z', c) + L('M22 34Q32 20 50 18M76 42Q80 56 66 68', '#f9dcd0', 5) + C(70, 28, 7, '#fbf3e6') + C(70, 28, 3, mix(c, -.28)), 45, 50, 1.05]; },
    skewer: function (c, d, l) { return [L('M6 94L94 6', '#dbc4a1', 5) + '<g transform="rotate(-45 50 50)"><rect x="6" y="34" width="20" height="32" rx="8" fill="' + c + '"/><rect x="25" y="36" width="8" height="28" rx="4" fill="#79a359"/><rect x="32" y="28" width="36" height="44" rx="13" fill="' + c + '"/><path d="M56 28Q68 28 68 41V59Q68 72 55 72Q62 50 56 28Z" fill="' + d + '"/><rect x="67" y="36" width="8" height="28" rx="4" fill="#cc5f6b"/><rect x="74" y="34" width="20" height="32" rx="8" fill="' + d + '"/></g>', 49, 49, .85]; },
    beanbowl: function (c, d, l) { return [bowl([[24, 44, 20], [40, 38, -20], [58, 38, 24], [76, 44, -18], [32, 30, 10], [50, 26, -8], [68, 31, 30], [48, 46, 6]].map(function (p, i) { return E(p[0], p[1], 11, 7.5, i % 2 ? c : d, p[2]) + E(p[0] - 3, p[1] - 2, 3, 1.6, l, p[2]); }).join(''), '#8ba888'), 50, 68, 1]; },
    soup: function (c, d, l) { return [bowl(E(50, 48, 39, 13, c) + E(36, 46, 8, 4, l) + E(62, 48, 10, 4, d) + E(52, 42, 6, 3, GREEN) + E(74, 44, 4, 2.5, GREEN) + L('M36 28q-5-7 0-13M52 26q-5-7 0-13M68 28q-5-7 0-13', '#fff', 4, .6), '#a34632'), 50, 68, 1]; },
    block: function (c, d, l) { return [P('M8 36L30 16H92L70 36Z', mix(c, .35)) + P('M70 36L92 16V66L70 88Z', mix(c, -.2)) + P('M8 36H70V88H8Z', c) + L('M16 80h8M54 44h8', mix(c, -.16), 4), 39, 60, 1.05]; },
    yogurt: function (c, d) { return [bowl(P('M14 50Q20 34 38 36Q44 16 58 22Q54 30 66 34Q84 34 86 50Z', '#fff') + P('M66 34Q84 34 86 50H60Q72 44 66 34Z', '#eae3ed') + C(34, 42, 4, '#a34632') + C(70, 42, 4, '#6a73b9'), '#8fb3b8'), 50, 68, 1]; },
    nut: function (c, d, l) { return [P('M30 12Q56 2 66 26Q70 40 78 52Q92 80 64 94Q36 102 28 74Q28 60 20 46Q8 22 30 12Z', c) + P('M66 26Q70 40 78 52Q92 80 64 94Q56 97 48 95Q74 78 60 52Q52 34 54 11Q62 15 66 26Z', d) + L('M28 24l5 5M26 38l7 3M36 78l7-4M44 88l5-6', d, 3.5) + L('M24 30q0-9 9-11', l, 4), 46, 50, .95]; },
    fritter: function (c, d, l) { return [C(24, 66, 19, d) + C(78, 66, 18, d) + P('M16 52Q16 16 50 14Q84 16 86 52Q84 88 50 88Q18 88 16 52Z', c) + P('M86 52Q84 88 50 88Q78 70 64 17Q84 24 86 52Z', d) + '<g fill="' + l + '">' + [[32, 28], [48, 21], [30, 76], [66, 30], [70, 74], [50, 80]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.4"/>'; }).join('') + '</g>', 49, 52, 1.05]; }
  };

  // Five silly faces, chosen by name so each food always has the same one
  function face(n, x, y, s) {
    var I = '#232438', o = '', k = 0, i; for (i = 0; i < n.length; i++) k = (k * 31 + n.charCodeAt(i)) >>> 0; k %= 5;
    var a = [[8, 9.5], [9, 9], [8.5, 8.5], [10, 8], [9, 9]][k];                                            // eye sizes
    var p = [[-2, 2, 2.5, -1], [3, 1, -3, 1], [0, 2, 0, 2], [1.5, -2, -1, 2.5], [-1, -3.5, 1, -3.5]][k];    // where they look
    o += E(-19, 9, 5.5, 3.4, '#d9583f" opacity=".45') + E(19, 9, 5.5, 3.4, '#d9583f" opacity=".45');
    o += '<g class="a-blink">' + E(-10.5, -4, a[0], a[0] * 1.12, '#fff') + E(10.5, -4, a[1], a[1] * 1.12, '#fff') + '<g class="pupil">' + C(-10.5 + p[0], -4 + p[1], 4.6, I) + C(10.5 + p[2], -4 + p[3], 4.6, I) + C(-12 + p[0], -5.8 + p[1], 1.6, '#fff') + C(9 + p[2], -5.8 + p[3], 1.6, '#fff') + '</g></g>';
    o += [ // mouths
      L('M-8 9Q0 17 8 9', I, 2.6) + P('M0 13Q8 12 8 10Q10 21 4.500 21Q0 21 0 13Z', '#dd6b4d'),
      P('M-6 9Q0 11 6 9Q6 19 0 19Q-6 19-6 9Z', I) + E(0, 16.500, 3.600, 2, '#dd6b4d'),
      P('M-19 -13H-2V-5H-19Z', 'none') + L('M-8 11q4 4 8 0t8 0', I, 2.6),
      L('M-7 9Q0 16 9 7', I, 2.6) + P('M-1 12.500h5v5q-2.500 1.500-5 0z', '#fff" stroke="#232438" stroke-width="1.200'),
      L('M-7 9q3.500 6 7 0q3.500 6 7 0', I, 2.6)][k];
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s * .98).toFixed(2) + ')">' + o + '</g>';
  }

  var foods = {}, regions = [];
  FOODS.trim().split('\n').forEach(function (line) {
    var m = /^(\w) (\w+) (#\w{6}): (.*)$/.exec(line);
    m[4].split(', ').forEach(function (n) { var t = n.split('~'); foods[t[0]] = { name: t[0], note: t[1] || '', part: 'VGP'.indexOf(m[1]), shape: m[2], color: m[3] }; });
  });
  CULTURES.trim().split('\n').forEach(function (line) {
    if (line[0] === '#') { regions.push({ name: line.slice(2), cultures: [] }); return; }
    var i = line.indexOf(': ');
    regions[regions.length - 1].cultures.push({ name: line.slice(0, i), foods: line.slice(i + 2).split(', ') });
  });
  function draw(f) { // the drawing without its <svg> tag, so it can also sit on the plate
    var s = SHAPES[f.shape](f.color, mix(f.color, -.17), mix(f.color, .45));
    return s[0] + face(f.name, s[1], s[2], s[3]);
  }
  var api = { foods: foods, regions: regions, mix: MIX.split(', '), draw: draw };
  if (typeof module !== 'undefined') module.exports = api; else root.ThriveFoods = api;
})(this);
