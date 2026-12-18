"use strict";
// Deceased-person-only dataset. Uncertain claims retain labels.
const sources={
 "kirby": {
  "title": "Kirby Kingsley — obituary",
  "type": "Published obituary",
  "url": "https://www.tributearchive.com/obituaries/733531/Dr-Kirby-Kingsley",
  "description": "Confirms his parents, wife, Navy service, dental career and interment in Sarcoxie.",
  "person": "kirby"
 },
 "betty": {
  "title": "Betty Jean Kingsley — obituary",
  "type": "Published obituary",
  "url": "https://stjosephpost.com/posts/bdbbc5b8-8980-42ab-9309-e1fe7fcbe8e4",
  "description": "Confirms her parents, marriage, dates of life and family and community activities.",
  "person": "betty"
 },
 "roy": {
  "title": "Roy C. Kingsley — death certificate",
  "type": "Original record · 1939",
  "url": "https://www.sos.mo.gov/images/archives/deathcerts/1939/1939_00011362.PDF",
  "description": "Born March 13, 1883 in Greeneville, Tennessee; died February 24, 1939 in Lawrence County, Missouri. His father is recorded as Worley Roswell Kingsley and mother as Lou Craig.",
  "person": "roy"
 },
 "rosa": {
  "title": "Rosa Nell Kingsley — death certificate",
  "type": "Original record · 1971",
  "url": "https://www.sos.mo.gov/images/archives/deathcerts/1971/1971_00036447.PDF",
  "description": "Born December 25, 1884 in Missouri; died September 10, 1971 in Jasper County. Her parents are recorded as C. C. Cantwell and Martha Smith.",
  "person": "rosa"
 },
 "worley": {
  "title": "Worley Roswell Kingsley — death certificate",
  "type": "Original record · 1932",
  "url": "https://www.sos.mo.gov/images/archives/deathcerts/1932/1932_00037058.PDF",
  "description": "Born March 9, 1862 in Greeneville, Tennessee; died November 17, 1932 in Lawrence County, Missouri. His parents are recorded as Roswell Kingsley and Nannie Worley. His wife is listed as Lou Kingsley.",
  "person": "worley"
 },
 "love": {
  "title": "A Civil War love letter",
  "type": "Tennessee State Library & Archives",
  "url": "https://tslablog.blogspot.com/2013/02/love-letters-from-tsla.html",
  "description": "The archive describes eight letters written by Roswell to Nannie and reproduces one. His pension file also contains marriage and military documents.",
  "person": "roswell"
 },
 "pension": {
  "title": "Nannie Kingsley — pension application no. 5576",
  "type": "Archival collection · 1914 application",
  "url": "https://www.familysearch.org/ark:/61903/3:1:33SQ-GGYD-9FHL?i=2427&cc=1874474",
  "description": "The file has been located and inspected. It contains the couple’s marriage certificate, several 1863 letters, Nannie’s 1914 account, a War Department service report and her son’s 1915 correspondence.",
  "person": "nannie"
 },
 "marriage": {
  "title": "Roswell and Nannie — marriage certificate",
  "type": "Certified copy · July 29, 1914",
  "url": "https://www.familysearch.org/ark:/61903/3:1:33SQ-GGYD-9X5N?i=2430&cc=1874474",
  "description": "Jefferson County, Tennessee marriage record, book 2, page 158: Roswell E. Kingsley and Nannie Worley were married October 24, 1857. This certified copy was submitted with the pension application.",
  "person": "nannie"
 },
 "war": {
  "title": "Roswell E. Kingsley — War Department response",
  "type": "Official service record · September 11, 1914",
  "url": "https://www.familysearch.org/ark:/61903/3:1:33S7-9GYD-9XB2?i=2446&cc=1874474",
  "description": "The Adjutant General’s Office identifies R. E. Kingsley as a captain in Company G, 12th Georgia Cavalry, also recorded as 4th Georgia Cavalry and Avery’s Georgia Cavalry Regiment, Confederate States Army. It notes his 1862 enlistment and later departure from the rolls.",
  "person": "roswell"
 },
 "nannieletter": {
  "title": "Nannie's letter to the pension board",
  "type": "Personal statement · September 1, 1914",
  "url": "https://www.familysearch.org/ark:/61903/3:1:33SQ-GGYD-9FHL?i=2427&cc=1874474",
  "description": "Nannie describes her family’s move from Greeneville in 1860, Roswell’s service, pneumonia and lingering illness, and her own poor health. Her account explains why she submitted his letters and requested assistance.",
  "person": "nannie"
 },
 "worleypension": {
  "title": "Rev. Worley R. Kingsley — letter defending his mother's claim",
  "type": "Personal correspondence · January 18, 1915",
  "url": "https://www.familysearch.org/ark:/61903/3:1:33S7-9GYD-9FQ8?i=2451&cc=1874474",
  "description": "Writing from Leesburg, Florida, Worley describes the difficulty of finding surviving witnesses to his father’s service and asks for prompt help for his elderly, infirm mother. The next page is signed Rev. W. R. Kingsley.",
  "person": "worley"
 },
 "ut": {
  "title": "Roswell Kingsley Collection — University of Tennessee",
  "type": "Archival finding aid · MS-0003",
  "url": "https://scout.lib.utk.edu/repositories/2/resources/150",
  "description": "25 letters, 1850–1885, in four folders. The biographical note names Chester and Emeline Kingsley as Roswell’s parents and gives birth and death dates; original manuscripts still to obtain.",
  "person": "roswell"
 },
 "blanton": {
  "title": "Blanton/Phipps family tree lead",
  "type": "Secondary genealogy · needs verification",
  "url": "https://ancestors.familysearch.org/en/K63Y-LCM",
  "description": "A shared genealogy profile identifies William Benjamin Blanton, Inness Phipps and Warnie Hager Blanton. Original records are needed to establish the connection.",
  "person": "warnie"
 },
 "phipps": {
  "title": "John M. Phipps of Magoffin County",
  "type": "Secondary research · record leads",
  "url": "https://phippsgenealogy.wordpress.com/2014/07/24/john-m-phipps-magoffin-co-kentucky/",
  "description": "Genealogical research points to census entries, Inness's death certificate and John's Civil War pension index. Verify the originals.",
  "person": "john"
 },
 "dawes": {
  "title": "Dawes enrollment card research lead",
  "type": "Unverified identity",
  "url": "https://www.okhistory.org/research/dawesresults.php?cardnum=3212&tribe=Cherokee&type=by%20Blood",
  "description": "Cherokee-by-blood card 3212 was suggested as a possible lead. The card holder's identity and connection to this family are not demonstrated.",
  "person": "amanda"
 },
 "roswellparents": {
  "title": "Roswell Kingsley — compiled biography",
  "url": "https://greenpickup.us/getperson.php?personID=I1142&tree=Pickel_Bartlett",
  "description": "Identifies Chester Kingsley and Frances Emeline Broyles as parents; cites an 1850 census household of Cain and Lucinda Broyles. The 1850 census does not state relationships.",
  "person": "roswell",
  "type": "Compiled genealogy · verify originals"
 },
 "chester": {
  "title": "Chester B. Kingsley — compiled profile",
  "url": "https://greenpickup.us/getperson.php?personID=I1141&tree=Pickel_Bartlett",
  "description": "Lists Wareham Kingsley and Urania Terrell as Chester’s parents; verify underlying sources.",
  "person": "chester",
  "type": "Compiled genealogy · verify originals"
 },
 "frances": {
  "title": "Frances Emeline Broyles — family records",
  "url": "https://greenpickup.us/getperson.php?personID=I1134&tree=Pickel_Bartlett",
  "description": "Identifies Cain Broyles and Lucinda Nash as her parents and Chester Kingsley as her husband.",
  "person": "emeline",
  "type": "Compiled genealogy · verify originals"
 },
 "cain": {
  "title": "Cain Broyles — Broyles/Briles genealogy",
  "url": "https://www.directlinesoftware.com/BroylesBriles/130.htm",
  "description": "Cites marriage notices, census records and published family histories; identifies Aaron Broyles and Frances Reed and their granddaughter Emeline Frances.",
  "person": "cain",
  "type": "Compiled genealogy · verify originals"
 },
 "aaron": {
  "title": "Aaron Broyles — census and estate record extracts",
  "url": "https://www.directlinesoftware.com/BroylesBriles/47.htm",
  "description": "Compiled research reports 3 enslaved people in 1800, 9 in 1810, 24 in 1820, 22 in 1830 and 33 in 1840; his December 1845 estate included about 36 enslaved people. Cites Anderson County estates and inventories. Original records should be examined.",
  "person": "aaron",
  "type": "Published research citing original records"
 },
 "adam": {
  "title": "Adam Broyles — wills, deeds and genealogy",
  "url": "https://www.directlinesoftware.com/BroylesBriles/16.htm",
  "description": "Identifies Hans Jacob Broyle and Maria Catharina Fleischmann; Aaron is named among Adam’s children. The wife Mary’s maiden surname is unresolved.",
  "person": "adam",
  "type": "Published research citing original records"
 },
 "adamwill": {
  "title": "Adam Broyles — 1782 will abstract",
  "url": "https://tngenweb.org/washington/records-data/index-to-wills-and-inventories/will-books-1-2/",
  "description": "Washington County will book 1, pp. 4–5; names sons Aron and Joshua.",
  "person": "adam",
  "type": "Abstract of original will"
 },
 "jacob": {
  "title": "Hans Jacob Broyle — German and Virginia records",
  "url": "https://www.directlinesoftware.com/BroylesBriles/3.htm",
  "description": "Cites German church registers and the 1763 Virginia will naming children, including Adam.",
  "person": "jacob",
  "type": "Published research citing original records"
 },
 "johannes": {
  "title": "Johannes Broyle — 1717 emigration",
  "url": "https://www.directlinesoftware.com/BroylesBriles/1.htm",
  "description": "Cites church records from Dußlingen and Ötisheim and Virginia land and probate records. Johannes and Ursula migrated to Virginia in 1717.",
  "person": "johannes",
  "type": "Published research citing original records"
 },
 "conrad": {
  "title": "Conrad Breyel — Dußlingen church registers",
  "url": "https://www.directlinesoftware.com/BroylesBriles/5529.htm",
  "description": "Names Martin Breyel and Anna Dürr as parents, Margaretha Schelling as wife, and Johannes as son.",
  "person": "conrad",
  "type": "Compiled transcription of parish registers"
 },
 "martin": {
  "title": "Martin Breyel — Dußlingen church registers",
  "url": "https://www.directlinesoftware.com/BroylesBriles/5542.htm",
  "description": "Gives Martin’s 1646 marriage to Anna Dürr and son Conrad’s 1652 birth; names Hans Breyel as father.",
  "person": "martin",
  "type": "Compiled transcription of parish registers"
 },
 "hans": {
  "title": "Hans Breyel — earliest family record",
  "url": "https://www.directlinesoftware.com/BroylesBriles/5551.htm",
  "description": "Marriage entries reportedly confirm Hans as father of Martin. His widow Anna may not have been Martin’s mother.",
  "person": "hans",
  "type": "Compiled transcription of parish registers"
 },
 "nash": {
  "title": "Lucinda Nash — compiled pedigree",
  "url": "https://gw.geneanet.org/tdowling?lang=en&n=nash&oc=1&p=lucinda",
  "description": "Proposes John Nash and Mary Harrison Long as parents. This is a contributed tree, not proof.",
  "person": "lucinda",
  "type": "Compiled genealogy · verify originals"
 },
 "census1940": {
  "title": "1940 federal census — Warnie H. Blanton household",
  "type": "Indexed census record",
  "url": "https://www.familysearch.org/ark:/61903/1:1:KWFM-GZM",
  "description": "Warnie, age 40, born Kentucky, lived in Fairfield Township, Highland County, Ohio, with his wife Bertha. Their Ohio-born daughter Betty Jean, age 10, is explicitly recorded. Prior residence in 1935: Mount Sterling, Kentucky.",
  "person": "warnie"
 },
 "williamtree": {
  "title": "William Benjamin Blanton — compiled profile",
  "url": "https://www.ancestry.com/genealogy/records/william-benjamin-blanton-24-1vqvtv",
  "description": "Names James H. Blanton and Lear Hensley as parents; gives conflicting birth year relative to other trees.",
  "person": "william",
  "type": "Compiled genealogy · verify originals"
 },
 "marthatree": {
  "title": "Martha A. Blanton — sibling profile",
  "url": "https://ancestors.familysearch.org/en/L1J2-XFL/martha-a.-blanton-1878-1927",
  "description": "Lists the same parents and brother William Benjamin Blanton; references 1880 and 1900 census records.",
  "person": "william",
  "type": "Compiled genealogy · verify originals"
 },
 "jamesbl": {
  "title": "James H. Blanton — compiled profile",
  "url": "https://www.ancestry.com/genealogy/records/james-h-blanton-24-hlzdt",
  "description": "Proposes John Newton Blanton and Sarah Sally Simpson as his parents.",
  "person": "jamesbl",
  "type": "Compiled genealogy · verify originals"
 },
 "newton": {
  "title": "John Newton Blanton — compiled profile",
  "url": "https://www.ancestry.com.au/genealogy/records/john-newton-blanton-24-8s8vh",
  "description": "Lists James D. Blanton and Margaret Trimm as parents; reports birth 1817 Tennessee.",
  "person": "newton",
  "type": "Compiled genealogy · verify originals"
 },
 "hensley": {
  "title": "Stephen Hensley — compiled profile",
  "url": "https://ancestors.familysearch.org/en/GMNJ-LNT/stephen-hensley-1826-1893",
  "description": "Lists Stephen and Mary Ann Howard’s daughter Lear, and Stephen’s parents Isaac Hensley and Rebecca Crum. References 1850 census and 1846 marriage.",
  "person": "stephen",
  "type": "Compiled genealogy · verify originals"
 },
 "phippsparents": {
  "title": "John and Cynthia Phipps — compiled family tree",
  "url": "https://www.wikitree.com/wiki/Phipps-365",
  "description": "Lists John and Cynthia Howard Phipps, married 1825, as parents of John Martin Phipps. The original records need verification.",
  "person": "johnsr",
  "type": "Compiled genealogy · verify originals"
 },
 "bourbon": {
  "title": "Albert Bacon Blanton — biographical research",
  "url": "https://sippinghistory.wordpress.com/2022/01/30/colonel-albert-bacon-blanton-biography/",
  "description": "Identifies Albert’s parents as Benjamin Harrison Blanton and Alice Elizabeth Bacon Blanton. No demonstrated link to Betty’s proposed line.",
  "person": "betty",
  "type": "Secondary biography"
 },
 "aaronhistory": {
  "title": "Horton family history — historical account",
  "url": "https://www.seekingmyroots.com/members/files/G003488.pdf#page=183",
  "description": "Describes Aaron Broyles as a planter and enslaver; independently corroborates the historical context, but is not itself a slave schedule.",
  "person": "aaron",
  "type": "Published family history"
 },
 "cainslave": {
  "title": "1850 Greene County, Tennessee — slave schedule",
  "url": "https://tngenweb.org/tncolor/1850-greene-county-slave-census/",
  "type": "Transcription of federal census",
  "description": "Page 877, right-hand lines 33–38, lists six enslaved Black people under Cain Broyles: a woman aged 50, men aged 23 and 22, a woman aged 21, and boys aged 3 and 1. Their names were not recorded in this schedule. The original image should be checked against the transcription.",
  "person": "cain"
 },
 "ut1": {
  "title": "UT Kingsley correspondence — 1850–1858",
  "url": "https://scout.lib.utk.edu/repositories/2/archival_objects/13629",
  "description": "Nine cataloged letters totaling 27 pages; courtship, marriage request, education and travel.",
  "person": "roswell",
  "type": "Finding aid · folder 1"
 },
 "ut2": {
  "title": "UT Kingsley correspondence — 1860–1868",
  "url": "https://scout.lib.utk.edu/repositories/2/archival_objects/13632",
  "description": "Twelve cataloged letters totaling 21 pages; Civil War, return of Union government, family and business.",
  "person": "roswell",
  "type": "Finding aid · folder 2"
 },
 "ut3": {
  "title": "UT Kingsley correspondence — 1871–1885",
  "url": "https://scout.lib.utk.edu/repositories/2/archival_objects/13636",
  "description": "Three cataloged letters totaling seven pages, including Nannie’s own 1871 letter.",
  "person": "nannie",
  "type": "Finding aid · folder 3"
 },
 "ut4": {
  "title": "UT Kingsley letters and envelopes",
  "url": "https://scout.lib.utk.edu/repositories/2/archival_objects/13639",
  "description": "A three-page letter from Nannie to Ellis and four envelopes.",
  "person": "nannie",
  "type": "Finding aid · folder 4"
 },
 "broylesapp": {
  "title": "Aaron Broyles estate appraisal · December 12, 1845",
  "url": "https://www.familysearch.org/ark:/61903/3:1:939L-FFSZ-ZR?view=fullText&lang=en",
  "description": "Original Anderson District probate ledger, volume 2, pp. 84–85, film image 77. It names enslaved people and assigns values to them. The DGS is 004752977.",
  "person": "aaron",
  "type": "Original court record · FamilySearch"
 },
 "broyles87": {
  "title": "Aaron Broyles sale bill · pp. 86–87",
  "url": "https://www.familysearch.org/ark:/61903/3:1:939L-FFSC-VB?view=fullText&lang=en",
  "description": "Appraisal of notes due and the first page of the December 17–19 sale. The sale lists Manuel and Eliza and an unnamed girl.",
  "person": "aaron",
  "type": "Original court record · FamilySearch"
 },
 "broyles89": {
  "title": "Aaron Broyles sale bill · pp. 88–89",
  "url": "https://www.familysearch.org/ark:/61903/3:1:939L-FFSZ-G2?view=fullText&lang=en",
  "description": "Original sale entries giving purchasers, names or family groups, and prices; includes Dr. James Broyles and Major J. T. Broyles.",
  "person": "aaron",
  "type": "Original court record · FamilySearch"
 },
 "broyles90": {
  "title": "Cain Broyles purchased Sam, his wife and child · p. 90",
  "url": "https://www.familysearch.org/ark:/61903/3:1:939L-FFSC-VY?view=fullText&lang=en",
  "description": "Cain Broyles’s sale entry prices Sam, wife and child at $500. The ledger certifies the three-day estate sale and reports $15,026.39 total receipts including other property.",
  "person": "cain",
  "type": "Original court record · FamilySearch"
 },
 "aaronequity": {
  "title": "Aaron Broyles estate equity accounts · 1854–1857",
  "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C34X-KS5D-B?view=fullText&lang=en",
  "description": "Additional estate account record includes distributions of real-estate proceeds to related heirs. The machine transcription needs review against the manuscript.",
  "person": "aaron",
  "type": "Original court record · research lead"
 },
 "emelinegrave": {
  "title": "Broyles and Kingsley family cemetery",
  "url": "https://greenpickup.us/showmap.php?cemeteryID=19",
  "description": "Shady Grove Baptist Church Cemetery includes graves associated with Cain, Aaron, Chester and Emeline; contributor’s relationship descriptions provide corroborating leads.",
  "person": "emeline",
  "type": "Cemetery record lead"
 },
 "chesterhistory": {
  "title": "Traditions and History of Anderson County · 1928",
  "url": "https://www.seekingmyroots.com/members/files/H010968.pdf#page=201",
  "description": "Local history describes Chester as a cabinetmaker who married a Broyles woman, and describes their family residence and reburial at Shady Grove.",
  "person": "chester",
  "type": "Published local history · secondary"
 },
 "warnie1910": {
  "title": "1910 federal census — Warnie Blanton",
  "type": "Indexed census record",
  "url": "https://www.familysearch.org/ark:/61903/1:1:M2DQ-69S",
  "description": "Warnie, 7, is in the household of William, 40, and Anice, 30, in Hunnewell, Greenup County, Kentucky. Birth year is inconsistent with his later reported birth in 1900.",
  "person": "warnie"
 },
 "warnie1920": {
  "title": "1920 federal census — Warnie Blanton",
  "type": "Indexed census record",
  "url": "https://www.familysearch.org/ark:/61903/1:1:MH21-MLZ",
  "description": "Warnie, 18, is recorded with W. B. Blanton, 47, and Ines, 38. Together with the 1910 household this strongly supports his proposed parents.",
  "person": "warnie"
 },
 "warnieobit": {
  "title": "Warnie H. Blanton — obituary index",
  "type": "Indexed obituary",
  "url": "https://www.familysearch.org/ark:/61903/1:1:7B5H-M3N2",
  "description": "Arizona obituary indexed June 30, 1966, age 66. The shared profile reports burial at Greenwood Memory Lawn Cemetery, Phoenix.",
  "person": "warnie"
 },
 "warnieprofile": {
  "title": "Warnie Hager Blanton — compiled profile",
  "type": "Contributed family tree",
  "url": "https://www.familysearch.org/en/tree/person/details/LRF7-4BB",
  "description": "Reports March 6, 1900 birth in Magoffin County, June 28, 1966 death and marriage to Bertha in 1924; exact dates require originals.",
  "person": "warnie"
 },
 "bertha1940": {
  "title": "1940 census — Bertha Blanton",
  "type": "Indexed census record",
  "url": "https://www.familysearch.org/ark:/61903/1:1:KWFM-5NL",
  "description": "Bertha, 36, born Kentucky, recorded as wife of Warnie in Fairfield Township, Highland County, Ohio.",
  "person": "bertha"
 },
 "berthabirth": {
  "title": "Kentucky birth register — maiden name Adkins",
  "type": "Indexed birth record",
  "url": "https://www.familysearch.org/ark:/61903/1:1:QKH5-R7DF",
  "description": "A child’s Kentucky birth registration in 1928 identifies the mother as Bertha Adkins, corroborating the maiden name reported in the shared tree.",
  "person": "bertha"
 },
 "berthaprofile": {
  "title": "Bertha M. Adkins — compiled profile",
  "type": "Contributed family tree",
  "url": "https://www.familysearch.org/en/tree/person/details/LRF7-46H",
  "description": "Reports birth August 5, 1905 in Kentucky, marriage May 29, 1924, death December 19, 1988 and burial in Phoenix. Parentage not established.",
  "person": "bertha"
 },
 "iness1880": {
  "title": "1880 census — Phipps household",
  "type": "Indexed census record",
  "url": "https://www.familysearch.org/ark:/61903/1:1:MCZ6-XBB",
  "description": "Inna Phipps, about seven months old, was recorded as daughter of John M. Phipps, 44, and Amanda, 29, in State Road Fork, Magoffin County, Kentucky.",
  "person": "iness"
 },
 "william1893": {
  "title": "1893 Blanton–Phipps marriage",
  "type": "Indexed marriage record",
  "url": "https://www.familysearch.org/ark:/61903/1:1:V65S-4QG",
  "description": "Willie Blanton and Innis Phipps married December 23, 1893 in Magoffin County, Kentucky.",
  "person": "iness"
 },
 "inessdeath": {
  "title": "Inness Blanton — Kentucky death index",
  "type": "Indexed death record",
  "url": "https://www.familysearch.org/ark:/61903/1:1:QKCM-3HVP",
  "description": "Death recorded in Boyd County, Kentucky in 1925, age 45. The complete certificate and maternal maiden name still need verification.",
  "person": "iness"
 },
 "inessprofile": {
  "title": "Inness Phipps — compiled profile",
  "type": "Contributed family tree",
  "url": "https://www.familysearch.org/en/tree/person/details/K4Y7-BV4",
  "description": "Reports birth November 8, 1879, death June 3, 1925 in Ashland, and burial at Argillite. Names John Martin Phipps and Amanda S. Jenkins as parents.",
  "person": "iness"
 },
 "claudecert": {
  "title": "William Claude Blanton — death certificate, 1961",
  "type": "Original state record (image inspected)",
  "url": "https://familysearch.org/ark:/61903/3:1:3QS7-89DL-4LFK?cc=1417491",
  "description": "Kentucky certificate names Willie Blanton as father and Ennis Phipps as mother; corroborates the couple. William Claude is a different person from his father. Original access may require a free account.",
  "person": "william"
 },
 "bradford": {
  "title": "David Craft, History of Bradford County (1878) — Kingsley family",
  "type": "Published county history",
  "url": "https://ldsgenealogy.com/PA/books/History-of-Bradford-County-Pennsylvania-with-Illustrations-and-biographical-sketches-part-112.htm",
  "description": "Names Nathan’s wife Roccelana, his son Wareham, Wareham’s wife Urania Turrell and six children including Chester B., who moved south. Especially useful because it predates modern family-tree submissions.",
  "person": "chester"
 },
 "nathanhistory": {
  "title": "History of Bradford County — early settlements and Nathan Kingsley",
  "type": "Published 1878 county history",
  "url": "https://joycetice.com/craft/c03.htm",
  "description": "Historical account of early settlements, land and Nathan’s public life; his resignation letter explains the difficulty of traveling to court while managing a farm.",
  "person": "nathan"
 },
 "nathanbench": {
  "title": "Families of the Wyoming Valley — Nathan Kingsley",
  "type": "Published 1884 biographical history",
  "url": "https://ldsgenealogy.com/PA/books/Families-of-the-Wyoming-Valley-biographical-genealogical-and-historical-Sketches-of-the-bench-and-bar-of-Luzerne-County-Pennsylvania-vol-III-part-2.htm",
  "description": "A biographical account of Nathan’s family, Revolutionary-era experience and appointment as a judge. Names his father Salmon.",
  "person": "nathan"
 },
 "warehamtree": {
  "title": "Wareham Kingsley — compiled genealogy",
  "type": "Compiled genealogy",
  "url": "https://greenpickup.us/getperson.php?personID=I9251&tree=Pickel_Bartlett",
  "description": "Reports birth in Connecticut, marriage to Urania, death at son Nathan’s home and interment in Upper Merryall. Verify exact dates against town and cemetery records.",
  "person": "wareham"
 },
 "uraniatree": {
  "title": "Urania Turrell — compiled genealogy",
  "type": "Compiled genealogy",
  "url": "https://greenpickup.us/getperson.php?personID=I9252&tree=Pickel_Bartlett",
  "description": "Compiled birth, marriage and death details for Urania.",
  "person": "urania"
 },
 "storeledger": {
  "title": "Hollenback’s store ledger, 1787–1788",
  "type": "Historical ledger transcription",
  "url": "https://joycetice.com/business/hollstor.htm",
  "description": "A published historical transcription lists Nathan and Wareham Kingsley in the Wyalusing area’s early commercial records.",
  "person": "wareham"
 },
 "kingsleygenealogy": {
  "title": "Kingsley Geneology — generations three through five",
  "type": "Published family genealogy citing town registers",
  "url": "https://www.seekingmyroots.com/members/files/G003830.pdf#page=13",
  "description": "Identifies Ezra as the son of John Kingsley and Sarah Sabin, Salmon as Ezra and Elizabeth’s son, and Nathan as Salmon and Lydia’s child. Some dates conflict with other compilations; examine original town registers.",
  "person": "salmon"
 },
 "panejoyce": {
  "title": "Pane-Joyce genealogy — John Kingsley and Sarah Sabin",
  "type": "Compiled genealogy citing vital records",
  "url": "https://www.mathcs.clarku.edu/~djoyce/gen/report/rr07/rr07_141.html",
  "description": "Identifies John as son of Eldad Kingsley and Mehitable Mowry; his wife Sarah as daughter of Samuel Sabin and Mary Billington. Lists their son Ezra.",
  "person": "johnk"
 },
 "salmonprofile": {
  "title": "Salmon Kingsley — genealogical profile",
  "type": "Contributed family tree",
  "url": "https://ancestors.familysearch.org/en/LHHB-GCS/minuteman-salmon-kingsley-1723-1813",
  "description": "Reports Windham birth and death in Urbana, New York; marriage to Lydia Burgess.",
  "person": "salmon"
 },
 "billington": {
  "title": "The Billington family — General Society of Mayflower Descendants",
  "type": "Official Mayflower Society genealogy",
  "url": "https://themayflowersociety.org/passenger-profile/passenger-profiles/the-billington-family/",
  "description": "Identifies John and Elinor Billington, son Francis, his wife Christian Penn, and their daughter Mary, who married Samuel Sabin and had a daughter Sarah. The historic passenger family is established; the full Kingsley descent is not yet certified.",
  "person": "francis"
 },
 "shadygrove": {
  "title": "Shady Grove Baptist Church Cemetery — family plot",
  "type": "Cemetery listing and coordinates",
  "url": "https://greenpickup.us/showmap.php?cemeteryID=19",
  "description": "Reports the Broyles–Horton–Kingsley family plot near Belton, South Carolina, including Aaron, Frances, Cain and Emeline. A cemetery is not proof of the plantation’s location.",
  "person": "aaron"
 },
 "shadytopo": {
  "title": "Shady Grove Cemetery — USGS-based topographic listing",
  "type": "Geographic reference",
  "url": "https://topoquest.com/place/south-carolina/cemetery/shady-grove-cemetery/1236884",
  "description": "Cemetery coordinates 34.537050, −82.437899; the adjacent church has separately mapped coordinates.",
  "person": "aaron"
 },
 "creekhistory": {
  "title": "Anderson Record — 1928 township history reprint",
  "type": "Historical society publication",
  "url": "https://www.andersoncounty.scgen.org/library/pdf-newsletters/2022/2022-07.pdf#page=6",
  "description": "Places the Chester Kingsley residence at the fork of Hencoop and Cherokee creeks, says his wife was from the Calhoun area, and reports their reburial at Shady Grove.",
  "person": "chester"
 },
 "creekgeog": {
  "title": "South Carolina waterbody classification — Cherokee Creek",
  "type": "Official geographic reference",
  "url": "https://des.sc.gov/sites/des/files/media/document/BOW_2022TriennialReviewSubmission.pdf#page=200",
  "description": "Identifies Anderson County’s Cherokee Creek as a tributary of Hencoop Creek; confirms the names in the historic account.",
  "person": "chester"
 },
 "cherokee": {
  "title": "Cherokee Creek topographic feature",
  "type": "Geographic reference",
  "url": "https://www.anyplaceamerica.com/directory/sc/anderson-county-45007/streams/cherokee-creek-1221536/",
  "description": "Mapped creek feature; the map point is a geographic clue, not a surveyed location of the house.",
  "person": "chester"
 },
 "aaronland": {
  "title": "Aaron Broyles — land, family and local history",
  "type": "Specialist genealogy citing historical accounts",
  "url": "https://www.directlinesoftware.com/BroylesBriles/47.htm",
  "description": "Reports birth June 7, 1767 in Culpeper, early life at Little Limestone Creek, Tennessee, settlement near old Calhoun, South Carolina, tobacco production and a reported 7,000 acres at death. The acreage and parcel boundaries require deeds/estate records.",
  "person": "aaron"
 },
 "germanna": {
  "title": "Historic Germanna — The Broyles Family, Germanna Record 22",
  "type": "Historical foundation publication notice",
  "url": "https://germanna.org/2022/02/08/new-germanna-record-22-published-the-broyles-family/",
  "description": "The specialist publication traces the Broyles family of the 1717 migration from Germany to Virginia and covers their early American generations.",
  "person": "johannes"
 },
 "dusslingen": {
  "title": "Dußlingen municipality — official website",
  "type": "Municipal website",
  "url": "https://www.dusslingen.de/Rathaus",
  "description": "Modern municipality near Tübingen in Baden-Württemberg, the place named in Breyel parish-register extracts.",
  "person": "conrad"
 },
 "worleyparent": {
  "title": "Amanda Jane Worley — family-tree profile",
  "type": "Contributed genealogy",
  "url": "https://ancestors.familysearch.org/en/K1DK-CXK/amanda-jane-worley-1830-1889",
  "description": "A proposed sibling’s contributed tree names Joseph Worley and Jane Kirkpatrick as parents. The UT correspondence supports the Worley family names but does not itself prove Jane’s maiden name or Nannie’s parentage.",
  "person": "nannie"
 }
};

const certificateImages={
 "worley": "assets/worley.jpg",
 "rosa": "assets/rosa.jpg"
};

const letters=[
 {
  "date": "January 22, 1863",
  "title": "At last, a letter from home",
  "summary": "Roswell says he has read Nannie’s letter so often he has nearly memorized it. Her encouragement comforts him amid camp life. He hopes they can live peacefully again in their Georgia home, asks her to kiss the children, and wants to know the baby’s name. He reports an irritating cough yet tries to reassure her. The reverse contains a postscript.",
  "pages": "2437–2438",
  "ark": "33SQ-GGYD-9F85",
  "i": 2436
 },
 {
  "date": "January 25, 1863",
  "title": "Thinking of their little boy",
  "summary": "Roswell describes feeling gloomy and looking at Nannie’s likeness for hours. His thoughts turn to their little boy and the family he misses. He longs for news from home. Part of the page is difficult to read.",
  "pages": "2439",
  "ark": "33S7-9GYD-9FH9",
  "i": 2438
 },
 {
  "date": "February 14–16, 1863",
  "title": "A letter across a weekend",
  "summary": "Through a rainy weekend, Roswell describes how much he misses his wife and children. He asks about their baby’s name, says he has read her letters repeatedly, and considers sending his diary pages home in installments.",
  "pages": "2440–2442",
  "ark": "33SQ-GGYD-9F4C",
  "i": 2439
 },
 {
  "date": "March 15, 1863 · damaged",
  "title": "Hoping the war will end",
  "summary": "The surviving portions of a torn letter describe the hardships of camp life. Roswell encourages Nannie to keep her courage and hopes he will be able to return home. The manuscript has a large gap, so complete transcription is impossible without another copy.",
  "pages": "2468–2469",
  "ark": "33S7-9GYD-9X1K",
  "i": 2467
 },
 {
  "date": "March 22, 1863",
  "title": "A Sunday far from home",
  "summary": "Roswell asks whether Nannie received the hundred-dollar Treasury note he sent. He describes his modest camp dinner, wishes he could eat with her, and expresses disappointment when no letter arrives. He recalls time they spent together just two weeks before.",
  "pages": "2456–2458",
  "ark": "33S7-9GYD-9FMG",
  "i": 2455
 },
 {
  "date": "June 26, 1863",
  "title": "After a difficult week",
  "summary": "Roswell describes the strain and danger of military service. He mentions rain-soaked blankets, little rest, and relief that he survived. He closes with an emotional appeal for Nannie to send news and with love for the family.",
  "pages": "2449–2451",
  "ark": "33S7-9GYD-9FWV",
  "i": 2448
 },
 {
  "date": "July 9, 1863",
  "title": "News after the retreat",
  "summary": "Roswell recounts exhaustion, the loss of his diary and trunk during the retreat, and his concerns about the Confederate outlook. He expresses gratitude that he survived and sends his love to the family.",
  "pages": "2432–2433",
  "ark": "33SQ-GGYD-9XR6",
  "i": 2431
 },
 {
  "date": "Undated surviving signed page",
  "title": "A dream of Nannie",
  "summary": "Roswell answers Nannie’s question about his feelings for her and describes a dream in which they are reunited. The experience ends when he awakens to the reality of the war. The surviving page has an affectionate closing and his signature; its date and association with other pages require verification.",
  "pages": "2448",
  "ark": "33S7-9GYD-9XBF",
  "i": 2447
 },
 {
  "date": "September 1, 1914",
  "title": "Nannie speaks for herself",
  "summary": "Fifty-one years after the wartime letters, Nannie writes that she moved with her family from Greeneville to Georgia in 1860. She recalls Roswell contracting pneumonia during the war, being nursed at Dalton, and never fully recovering. She explains that her own health is failing and that her schoolteacher daughter, her main support, is worn down from work. The original is signed Mrs. N. J. Kingsley.",
  "pages": "2428–2430",
  "ark": "33SQ-GGYD-9FHL",
  "i": 2427
 },
 {
  "date": "January 18, 1915",
  "title": "A son pleads for his mother",
  "summary": "Rev. Worley R. Kingsley writes from Leesburg, Florida, telling the pension examiner that he has searched newspapers and tried to find people who knew his father. He emphasizes his mother’s age and infirmity and urgently asks the board to help her while she is still alive.",
  "pages": "2452–2453",
  "ark": "33S7-9GYD-9FQ8",
  "i": 2451
 }
];

const people=[
 {
  "id": "kirby",
  "name": "Dr. Kirby Kingsley",
  "dates": "1925–2009",
  "branch": "k",
  "x": 480,
  "y": 690,
  "root": true,
  "status": "Documented",
  "parents": [
   "roy",
   "rosa"
  ],
  "spouse": "betty",
  "bio": "A St. Joseph, Missouri dentist who served as a dental technician in the U.S. Navy during the Second World War. He studied dentistry at UMKC and practiced for 33 years. His interests included gardening, fishing and family gatherings.",
  "facts": [
   [
    "Born",
    "April 2, 1925 · Bowers Mill, Missouri"
   ],
   [
    "Died",
    "May 26, 2009 · St. Joseph, Missouri"
   ],
   [
    "Burial",
    "Sarcoxie Cemetery, Missouri"
   ],
   [
    "Occupation",
    "Dentist · U.S. Navy veteran"
   ]
  ],
  "sources": [
   "kirby"
  ],
  "places": [
   "bowers-mill",
   "sarcoxie",
   "st-joseph",
   "umkc"
  ]
 },
 {
  "id": "betty",
  "name": "Betty Jean Blanton Kingsley",
  "short": "Betty Jean Kingsley",
  "dates": "1930–2025",
  "branch": "b",
  "x": 700,
  "y": 690,
  "root": true,
  "status": "Documented",
  "parents": [
   "warnie",
   "bertha"
  ],
  "spouse": "kirby",
  "bio": "Born in New Boston, Ohio, Betty was the daughter of Warnie and Bertha Blanton. Her faith, family and community service were central to her life. She served the dental auxiliary and school PTA, and performed with a lively local musical group.",
  "facts": [
   [
    "Born",
    "October 29, 1930 · New Boston, Ohio"
   ],
   [
    "Died",
    "November 16, 2025"
   ],
   [
    "Burial",
    "Sarcoxie Cemetery · November 24, 2025 (obituary announced interment)"
   ],
   [
    "Maiden name",
    "Blanton"
   ]
  ],
  "sources": [
   "betty",
   "kirby",
   "census1940"
  ],
  "stories": [
   {
    "title": "Community life in St. Joseph",
    "text": "Betty’s obituary remembers her as a leader in the dental auxiliary and Eugene Field school PTA. She sang with the Moila Moppettes kitchen band, performing as Minnie Pearl and playing a kazoo and washtub. She was active in Family Worship Center and Women’s Aglow.",
    "sources": [
     "betty"
    ]
   }
  ],
  "places": [
   "mount-sterling",
   "new-boston",
   "fairfield",
   "sarcoxie",
   "st-joseph"
  ]
 },
 {
  "id": "roy",
  "name": "Roy Craig Kingsley",
  "dates": "1883–1939",
  "branch": "k",
  "x": 210,
  "y": 510,
  "status": "Documented",
  "parents": [
   "worley",
   "lou"
  ],
  "spouse": "rosa",
  "bio": "Father of Kirby Kingsley. His Missouri death certificate names his parents as Worley Roswell Kingsley and Lou Craig, connecting this generation to the older Kingsley line.",
  "facts": [
   [
    "Home region",
    "Southwestern Missouri"
   ],
   [
    "Relationship",
    "Kirby's father"
   ]
  ],
  "sources": [
   "roy",
   "kirby"
  ],
  "stories": [
   {
    "title": "From Tennessee to southwestern Missouri",
    "text": "The Missouri death certificate reports he was born in Greeneville, Tennessee on March 13, 1883, and died in 1939. It records his work as a farmer. His parents’ names provide the crucial link to the Tennessee Kingsley family.",
    "sources": [
     "roy"
    ]
   }
  ],
  "places": [
   "greeneville"
  ]
 },
 {
  "id": "rosa",
  "name": "Rosa Nell Cantwell Kingsley",
  "short": "Rosa Nell Cantwell",
  "dates": "1884–1971",
  "branch": "k",
  "x": 450,
  "y": 510,
  "parents": [
   "cantwell",
   "marthasmith"
  ],
  "status": "Documented",
  "spouse": "roy",
  "bio": "Kirby’s mother. Her 1971 Missouri death certificate identifies her father as C. C. Cantwell and her mother as Martha Smith; they are included in the tree on the strength of that certificate.",
  "facts": [
   [
    "Relationship",
    "Kirby's mother"
   ],
   [
    "Maiden name",
    "Cantwell"
   ],
   [
    "Father",
    "C. C. Cantwell"
   ],
   [
    "Mother",
    "Martha Smith"
   ]
  ],
  "sources": [
   "rosa",
   "kirby"
  ]
 },
 {
  "id": "warnie",
  "name": "Warnie Hager Blanton",
  "dates": "c. 1900–1966",
  "branch": "b",
  "x": 730,
  "y": 510,
  "status": "Strongly supported",
  "parents": [
   "william",
   "iness"
  ],
  "parentLead": false,
  "spouse": "bertha",
  "bio": "Betty’s father. Three indexed censuses connect the family: in 1910 and 1920, Warnie lived with William and Inness in Kentucky; in 1940, he lived with wife Bertha and their daughter Betty Jean in Ohio. Birth estimates differ across sources, but the family relationships correspond closely.",
  "facts": [
   [
    "Relationship",
    "Betty’s father"
   ],
   [
    "Birth",
    "March 6, 1900 · Magoffin County, Kentucky (compiled; census birth estimates differ)"
   ],
   [
    "Death",
    "June 28, 1966 · Arizona (reported date; obituary indexed June 30)"
   ],
   [
    "Marriage",
    "May 29, 1924 (compiled profile)"
   ],
   [
    "Migration",
    "Kentucky → Ohio → Arizona; 1935 Mount Sterling, Kentucky"
   ]
  ],
  "sources": [
   "betty",
   "blanton",
   "census1940",
   "warnie1910",
   "warnie1920",
   "warnieobit",
   "warnieprofile"
  ],
  "places": [
   "magoffin",
   "hunnewell",
   "mount-sterling",
   "fairfield",
   "phoenix"
  ]
 },
 {
  "id": "bertha",
  "name": "Bertha M. Adkins Blanton",
  "dates": "1905–1988 (reported)",
  "branch": "b",
  "x": 970,
  "y": 510,
  "status": "Strongly supported",
  "spouse": "warnie",
  "bio": "Betty’s mother. The 1940 census identifies Bertha as Warnie’s wife; a 1928 Kentucky birth registration supports the maiden name Adkins. Her reported birth, marriage and death dates are from a shared family tree, not yet verified from original vital records.",
  "facts": [
   [
    "Birth",
    "August 5, 1905 · Kentucky (reported)"
   ],
   [
    "Marriage",
    "May 29, 1924 (reported)"
   ],
   [
    "Death",
    "December 19, 1988 (reported)"
   ],
   [
    "Burial",
    "Greenwood Memory Lawn Cemetery, Phoenix (reported)"
   ],
   [
    "Parents",
    "Not yet identified"
   ]
  ],
  "sources": [
   "betty",
   "bertha1940",
   "berthabirth",
   "berthaprofile",
   "census1940"
  ],
  "places": [
   "mount-sterling",
   "fairfield",
   "phoenix"
  ]
 },
 {
  "id": "worley",
  "name": "Worley Roswell Kingsley",
  "dates": "1862–1932",
  "branch": "k",
  "x": 210,
  "y": 330,
  "status": "Documented",
  "parents": [
   "roswell",
   "nannie"
  ],
  "spouse": "lou",
  "bio": "A retired merchant in southwestern Missouri. His original death certificate is a breakthrough: it identifies his father as Roswell Kingsley and his mother as Nannie Worley, providing a direct documentary link to the Civil War letters.",
  "facts": [
   [
    "Born",
    "March 9, 1862"
   ],
   [
    "Died",
    "November 17, 1932 · Lawrence County, Missouri"
   ],
   [
    "Relationship",
    "Kirby's paternal grandfather"
   ],
   [
    "Occupation",
    "Retired merchant"
   ]
  ],
  "sources": [
   "worley",
   "roy",
   "worleypension"
  ],
  "note": "The certificate gives his birthplace as Greenville, Tennessee; some genealogical accounts differ. The original parent names are clear."
 },
 {
  "id": "lou",
  "name": "Lou Craig Kingsley",
  "short": "Lou Craig",
  "dates": "1856–1952",
  "branch": "k",
  "x": 450,
  "y": 330,
  "status": "Documented",
  "spouse": "worley",
  "bio": "Wife of Worley Roswell Kingsley and mother of Roy Craig Kingsley. Her maiden name appears on Roy's death certificate. Her own family history remains to be explored.",
  "facts": [
   [
    "Relationship",
    "Kirby's paternal grandmother"
   ],
   [
    "Maiden name",
    "Craig"
   ]
  ],
  "sources": [
   "roy",
   "worley"
  ],
  "note": "Lifespan drawn from prior genealogy research; confirm her own vital records."
 },
 {
  "id": "william",
  "name": "William Benjamin Blanton",
  "dates": "Born c. 1870–1875 · death uncertain",
  "branch": "b",
  "x": 730,
  "y": 330,
  "parents": [
   "jamesbl",
   "lear"
  ],
  "parentLead": true,
  "status": "Strongly supported",
  "spouse": "iness",
  "bio": "The 1910 and 1920 census indexes identify William and Inness as Warnie’s parents. An 1893 marriage record names Willie Blanton and Innis Phipps; their other son William Claude’s 1961 certificate corroborates this couple. William Benjamin’s own death date remains unresolved: a 1922 certificate previously linked to the family names a child, not this father.",
  "facts": [
   [
    "Relationship",
    "Betty’s paternal grandfather (strongly supported)"
   ],
   [
    "Marriage",
    "December 23, 1893 · Magoffin County"
   ],
   [
    "Recorded home",
    "Hunnewell, Greenup County, Kentucky, 1910"
   ],
   [
    "Death date",
    "Unverified; do not confuse with another William Blanton"
   ]
  ],
  "sources": [
   "blanton",
   "phipps",
   "williamtree",
   "marthatree",
   "warnie1910",
   "warnie1920",
   "william1893",
   "claudecert"
  ],
  "note": "Compiled trees disagree on his birth year; original 1922 Kentucky death certificate and early censuses are the priority.",
  "places": [
   "magoffin",
   "hunnewell",
   "ashland"
  ]
 },
 {
  "id": "iness",
  "name": "Inness “Annie” Phipps",
  "dates": "1879–1925 (reported)",
  "branch": "b",
  "x": 970,
  "y": 330,
  "status": "Strongly supported",
  "parents": [
   "john",
   "amanda"
  ],
  "parentLead": true,
  "spouse": "william",
  "bio": "The 1880 census records an infant daughter Inna Phipps, age seven months, living with John M. and Amanda in Magoffin County. Innis married Willie Blanton in 1893. Census records in 1910 and 1920 connect Inness (also recorded as Anice and Ines) to Warnie. A 1925 Kentucky death index records Inness Blanton in Boyd County. Amanda’s maiden name and the Flying Feather tradition still need independent original-document verification.",
  "facts": [
   [
    "Birth",
    "November 8, 1879 · Magoffin County (reported)"
   ],
   [
    "Death",
    "June 3, 1925 · Ashland, Boyd County (reported; death index confirms 1925)"
   ],
   [
    "Marriage",
    "December 23, 1893 · Magoffin County"
   ],
   [
    "Burial",
    "Argillite, Greenup County (reported)"
   ],
   [
    "Parents",
    "John M. and Amanda Phipps in 1880; maiden name pending"
   ]
  ],
  "sources": [
   "phipps",
   "blanton",
   "iness1880",
   "william1893",
   "warnie1910",
   "warnie1920",
   "inessdeath",
   "inessprofile",
   "claudecert"
  ],
  "note": "The claimed link to Warnie as well as her documentation of parentage still needs primary evidence.",
  "places": [
   "magoffin",
   "hunnewell",
   "ashland",
   "argillite"
  ]
 },
 {
  "id": "roswell",
  "name": "Roswell Erasmus Kingsley",
  "dates": "1837–1876",
  "branch": "k",
  "x": 210,
  "y": 148,
  "parents": [
   "chester",
   "emeline"
  ],
  "parentLead": true,
  "status": "Strongly supported",
  "spouse": "nannie",
  "bio": "The father named in Worley's 1932 death certificate. Tennessee's archives identify Roswell E. Kingsley as a Confederate captain in Company G, 4th Georgia Cavalry, and preserve his letters to his wife during the Civil War. An original War Department report confirms his rank and regiment. A certified marriage record gives his wedding date as October 24, 1857. The University of Tennessee finding aid identifies Chester and Emeline Kingsley as Roswell’s parents and gives birth June 8, 1837, South Carolina, and death October 21, 1876.",
  "facts": [
   [
    "Relationship",
    "Kirby's paternal great-grandfather"
   ],
   [
    "Military service",
    "Confederate Army · Captain"
   ],
   [
    "Married",
    "October 24, 1857 · Jefferson County, Tennessee"
   ],
   [
    "Historical document",
    "Civil War correspondence, 1863"
   ]
  ],
  "sources": [
   "worley",
   "marriage",
   "war",
   "love",
   "pension",
   "ut",
   "ut1",
   "ut2",
   "roswellparents"
  ],
  "note": "UT’s archival biographical note corroborates Roswell’s proposed parents and exact lifespan; the parent-child link remains dashed until a primary record confirms it.",
  "stories": [
   {
    "title": "Courtship, travel and trade",
    "text": "The UT catalog contains his letter seeking permission to marry a Worley daughter in 1857, travel correspondence in 1858, Civil War letters and correspondence about his Dallas business in 1868. These offer a fuller picture than his military service alone; manuscripts still need to be obtained.",
    "sources": [
     "ut1",
     "ut2"
    ]
   }
  ],
  "places": [
   "creek-fork",
   "greeneville",
   "jefferson"
  ]
 },
 {
  "id": "nannie",
  "name": "Nancy Josephine “Nannie” Worley",
  "short": "Nannie Worley Kingsley",
  "dates": "1842–1916",
  "branch": "k",
  "x": 450,
  "y": 148,
  "status": "Strongly supported",
  "spouse": "roswell",
  "bio": "Nannie was the wife of Roswell Kingsley and the mother identified on Worley's death certificate. In 1914 she applied for a Confederate widow's pension in Greene County, Tennessee, providing her husband's wartime letters and other documents as evidence. UT’s separate family-letter collection includes her own correspondence and gives her birth as March 19, 1842, and death as June 14, 1916.",
  "facts": [
   [
    "Relationship",
    "Kirby's paternal great-grandmother"
   ],
   [
    "Married",
    "October 24, 1857 · Jefferson County, Tennessee"
   ],
   [
    "Pension application",
    "No. 5576 · Greene County, Tennessee · 1914"
   ]
  ],
  "sources": [
   "worley",
   "marriage",
   "nannieletter",
   "worleypension",
   "love",
   "pension",
   "ut",
   "ut3",
   "ut4",
   "ut1",
   "ut2",
   "worleyparent"
  ],
  "note": "UT’s biographical note corroborates her name and lifespan; original vital records should still be checked.",
  "stories": [
   {
    "title": "Family correspondence and widowhood",
    "text": "Her own surviving letters include a 1871 account of family responsibilities and church activities at Mars Hill. In 1914, decades after Roswell’s death, she assembled family letters and documents for a widow’s pension. Her persistence preserved the written voices of this family.",
    "sources": [
     "ut3",
     "pension"
    ]
   },
   {
    "title": "Possible parents",
    "text": "The UT collection includes letters associated with Joseph and Jane Worley and a letter addressed to Mr. and Mrs. Worley before Roswell’s marriage. A compiled profile for a proposed sister gives Joseph Worley and Jane Kirkpatrick as parents. This is a useful lead, not a verified parent-child connection.",
    "sources": [
     "ut1",
     "ut2",
     "worleyparent"
    ]
   }
  ],
  "places": [
   "greeneville",
   "jefferson"
  ]
 },
 {
  "id": "john",
  "name": "John Martin Phipps",
  "dates": "c. 1834–1907",
  "branch": "b",
  "x": 730,
  "y": 148,
  "parents": [
   "johnsr",
   "cynthia"
  ],
  "parentLead": true,
  "status": "Strongly supported · earlier ancestry lead",
  "spouse": "amanda",
  "bio": "The 1880 census records John M. Phipps, age 44, with wife Amanda and their infant daughter Inna in Magoffin County. Kentucky genealogical research identifies him as a Union veteran of Company D, 45th Kentucky Mounted Infantry; a pension application reportedly dates to September 1872. His marriage to Amanda is independently preserved in family knowledge. His earlier parents and the original pension file remain to be verified.",
  "facts": [
   [
    "Proposed relationship",
    "Betty's paternal great-grandfather"
   ],
   [
    "Military service",
    "Union Army · Company D, 45th Kentucky Mounted Infantry"
   ],
   [
    "Research lead",
    "Civil War pension application"
   ]
  ],
  "sources": [
   "phipps",
   "phippsparents",
   "iness1880"
  ],
  "note": "The 1880 household supports the relationship to Inness; the full pension file may settle dates, previous marriages, children, and Amanda’s maiden name.",
  "places": [
   "magoffin"
  ]
 },
 {
  "id": "amanda",
  "name": "Amanda “Mandy” Jenkins",
  "dates": "Born c. 1851",
  "branch": "b",
  "x": 970,
  "y": 148,
  "status": "Family tradition · research lead",
  "spouse": "john",
  "bio": "The 1880 census identifies Amanda as 29 years old, wife of John M. Phipps and mother of infant Inna. Family tradition, preserved across several siblings’ childhoods, remembers Amanda Jenkins as “Flying Feather” and describes Native American ancestry. The census supports the household relationship but not that nickname, Cherokee identity, or the particular Dawes card. These claims are not represented as established.",
  "facts": [
   [
    "Birth",
    "c. 1851 (1880 census age)"
   ],
   [
    "Spouse",
    "John Martin Phipps"
   ],
   [
    "Daughter",
    "Inna Phipps, recorded age seven months in 1880"
   ],
   [
    "Maiden name",
    "Jenkins (family knowledge and compiled records; original needed)"
   ],
   [
    "Oral history",
    "“Flying Feather” — not yet independently verified"
   ]
  ],
  "sources": [
   "phipps",
   "dawes",
   "iness1880",
   "inessprofile"
  ],
  "note": "Neither Cherokee enrollment, the nickname's historical origin, nor a connection to Dawes card 3212 has been proven. Do not treat this as a verified tribal affiliation or citizenship.",
  "places": [
   "magoffin"
  ]
 },
 {
  "id": "cantwell",
  "name": "C. C. Cantwell",
  "dates": "Dates unknown",
  "branch": "k",
  "status": "Documented",
  "bio": "Rosa Nell Cantwell’s father, as named on her Missouri death certificate. His full given names and lifespan are not yet verified.",
  "facts": [
   [
    "Evidence",
    "Named in daughter’s death certificate"
   ]
  ],
  "sources": [
   "rosa"
  ],
  "spouse": "marthasmith"
 },
 {
  "id": "marthasmith",
  "name": "Martha Smith",
  "dates": "Dates unknown",
  "branch": "k",
  "status": "Documented",
  "bio": "Rosa Nell Cantwell’s mother, as named on her death certificate. Further work is needed to identify her family.",
  "facts": [
   [
    "Evidence",
    "Named in daughter’s death certificate"
   ]
  ],
  "sources": [
   "rosa"
  ],
  "spouse": "cantwell"
 },
 {
  "id": "chester",
  "name": "Chester B. Kingsley",
  "dates": "1798–1846",
  "branch": "k",
  "status": "Strongly supported",
  "bio": "The 1878 Bradford County history identifies Wareham and Urania’s son Chester B. Kingsley, who moved south. That independently corroborates the compiled pedigree. The 1928 Anderson County history remembers him as a cabinetmaker from the Northeast, married to a Broyles woman, who built a house at the fork of Hencoop and Cherokee creeks. UT’s finding aid names Chester and Emeline as Roswell’s parents. The original birth and marriage records are still sought.",
  "facts": [
   [
    "Occupation",
    "Cabinetmaker"
   ],
   [
    "Home",
    "Fork of Hencoop and Cherokee creeks, Anderson County, South Carolina (1928 account)"
   ],
   [
    "Burial",
    "Moved from the old Gurley burial ground to Shady Grove Cemetery, according to local history"
   ],
   [
    "Parents",
    "Wareham Kingsley and Urania Turrell (1878 county history; strongly supported)"
   ]
  ],
  "sources": [
   "ut",
   "roswellparents",
   "chester",
   "chesterhistory",
   "emelinegrave",
   "bradford",
   "creekhistory",
   "creekgeog",
   "cherokee",
   "shadygrove"
  ],
  "spouse": "emeline",
  "parents": [
   "wareham",
   "urania"
  ],
  "parentLead": false,
  "places": [
   "shady-grove",
   "creek-fork"
  ]
 },
 {
  "id": "emeline",
  "name": "Frances Emeline Broyles",
  "dates": "1812–1845",
  "branch": "k",
  "status": "Strongly supported",
  "bio": "UT’s finding aid names Emeline Kingsley as Roswell’s mother. Compiled records identify her as Frances Emeline Broyles, daughter of Cain Broyles and Lucinda Nash. The Shady Grove cemetery record and 1928 local history corroborate the Kingsley–Broyles marriage. The direct primary link to Cain has not yet been established.",
  "facts": [
   [
    "Evidence",
    "UT archival biography, cemetery and local history; Cain parentage pending"
   ]
  ],
  "sources": [
   "ut",
   "frances",
   "cain",
   "emelinegrave",
   "chesterhistory"
  ],
  "spouse": "chester",
  "parents": [
   "cain",
   "lucinda"
  ],
  "parentLead": true,
  "places": [
   "shady-grove",
   "calhoun",
   "creek-fork"
  ]
 },
 {
  "id": "wareham",
  "name": "Wareham Kingsley",
  "dates": "1766–1845",
  "branch": "k",
  "status": "Strongly supported",
  "bio": "A 19th-century county history names Wareham as the surviving son of Nathan and Roccelana, identifies his wife Urania Turrell, and lists six children including Chester B. The historical accounts describe a difficult childhood during the Revolutionary era, including captivity and eventual reunion with family. An early store ledger places Wareham and Nathan in the Wyalusing area. Date specifics remain secondary.",
  "facts": [
   [
    "Birth",
    "May 7, 1766 · Connecticut (reported)"
   ],
   [
    "Marriage",
    "February 7, 1789 · reported"
   ],
   [
    "Death",
    "December 31, 1845 · at son Nathan’s home (reported)"
   ],
   [
    "Children",
    "Lydia, Roswell, Nathan, Chester B., Abigail, Roccelana (1878 history)"
   ]
  ],
  "sources": [
   "chester",
   "bradford",
   "warehamtree",
   "storeledger"
  ],
  "spouse": "urania",
  "parents": [
   "nathan",
   "roccelana"
  ],
  "parentLead": false,
  "places": [
   "wyalusing",
   "merryall"
  ]
 },
 {
  "id": "urania",
  "name": "Urania Turrell (Terrell)",
  "dates": "1769–1839",
  "branch": "k",
  "status": "Strongly supported",
  "bio": "Named as Wareham Kingsley’s wife in the 1878 Bradford County history. They had three sons and three daughters, including Chester B. Her own parents have not yet been established by primary records.",
  "facts": [
   [
    "Birth",
    "1769 (reported)"
   ],
   [
    "Marriage",
    "February 7, 1789 (reported)"
   ],
   [
    "Death",
    "1839 (reported)"
   ],
   [
    "Surname variants",
    "Turrell, Terrell"
   ]
  ],
  "sources": [
   "chester",
   "bradford",
   "uraniatree"
  ],
  "spouse": "wareham",
  "places": [
   "wyalusing"
  ]
 },
 {
  "id": "cain",
  "name": "Major Cain Broyles",
  "dates": "1788–1864",
  "branch": "k",
  "status": "Research lead",
  "bio": "Proposed grandfather of Roswell. The original 1845 estate-sale ledger of Aaron Broyles explicitly lists Cain Broyles as the purchaser of Sam, his wife and their child for $500, as well as household items. A transcription of the 1850 federal slave schedule in Greene County, Tennessee lists six enslaved Black people under Cain: a woman of 50, two men aged 23 and 22, a woman of 21, and boys aged 3 and 1. The contemporary population census places young Erasmus Kingsley in Cain’s household. The identities of those six people and fate of Sam’s family remain unverified.",
  "facts": [
   [
    "Evidence of enslaving",
    "Original probate sale bill, p. 90, December 1845; $500 for Sam, wife and child"
   ],
   [
    "1850 slave schedule",
    "Six people recorded, unnamed"
   ],
   [
    "Kinship",
    "Proposed grandfather of Roswell; verify Emeline’s parentage"
   ]
  ],
  "sources": [
   "cain",
   "frances",
   "aaron",
   "broyles90",
   "broylesapp",
   "cainslave",
   "emelinegrave",
   "shadygrove"
  ],
  "spouse": "lucinda",
  "parents": [
   "aaron",
   "fanny"
  ],
  "parentLead": true,
  "note": "The purchase is documented by an original record. The identification of Cain as Roswell’s maternal grandfather remains a research lead; no link between the three people purchased in 1845 and the six people listed in 1850 has been established.",
  "stories": [
   {
    "title": "The Tennessee household and South Carolina family ties",
    "text": "Cain appears in Greene County, Tennessee records, including the 1850 population and slave schedules, yet the family burial plot is in South Carolina. His documented purchase of Sam and Sam’s family in 1845 connects the two locations. The identities and subsequent lives of the people he enslaved need further research.",
    "sources": [
     "cainslave",
     "broyles90",
     "shadygrove"
    ]
   }
  ],
  "places": [
   "shady-grove",
   "greeneville"
  ]
 },
 {
  "id": "lucinda",
  "name": "Lucinda Nash",
  "dates": "1790–1868",
  "branch": "k",
  "status": "Research lead",
  "bio": "Proposed grandmother of Roswell. A later census places a young Erasmus Kingsley in her household with Cain; relationship is not stated in that census.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "cain",
   "nash"
  ],
  "spouse": "cain",
  "parents": [
   "johnnash",
   "marylong"
  ],
  "parentLead": true,
  "places": [
   "greeneville"
  ]
 },
 {
  "id": "johnnash",
  "name": "John Nash",
  "dates": "1747–1794 (lead)",
  "branch": "k",
  "status": "Research lead",
  "bio": "A contributed pedigree proposes John as Lucinda’s father; original records are needed.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "nash"
  ],
  "spouse": "marylong"
 },
 {
  "id": "marylong",
  "name": "Mary Harrison Long",
  "dates": "1753–1821 (lead)",
  "branch": "k",
  "status": "Research lead",
  "bio": "A contributed pedigree proposes Mary as Lucinda’s mother; original records are needed.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "nash"
  ],
  "spouse": "johnnash"
 },
 {
  "id": "aaron",
  "name": "Major Aaron Broyles",
  "dates": "1767–1845",
  "branch": "k",
  "status": "Research lead",
  "bio": "Proposed ancestor on the Kingsley maternal line and documented South Carolina enslaver. Original county probate records contain his December 12, 1845 appraisal and the December 17–19 sale of personal property and people. A working reading counts 34 people in groups and individually. The sale bill includes names such as Sam, Ezekiel, Polly, Emeline, Martha, Manuel, Eliza, Violet, Baylis and Abram. The full working index is in the Archive. Earlier compiled census evidence lists 3 enslaved people in 1800, 9 in 1810, 24 in 1820, 22 in 1830 and 33 in 1840.",
  "facts": [
   [
    "Original document",
    "Anderson District, Appraisements and Sales, vol. 2, pp. 84–90"
   ],
   [
    "Appraisal",
    "Dec. 12, 1845; 34 counted, $10,650 assigned to enslaved people (working reading)"
   ],
   [
    "Sale",
    "Dec. 17–19, 1845; $15,026.39 total, including other property"
   ]
  ],
  "sources": [
   "broylesapp",
   "broyles87",
   "broyles89",
   "broyles90",
   "aaron",
   "aaronhistory",
   "aaronequity",
   "adamwill",
   "emelinegrave",
   "aaronland"
  ],
  "spouse": "fanny",
  "parents": [
   "adam",
   "maryunknown"
  ],
  "parentLead": true,
  "note": "The probate images document enslavement and sale. The reader’s count and some spellings are provisional; an earlier abstract reports approximately 36. Aaron’s relationship to Roswell depends on establishing the Broyles family links.",
  "stories": [
   {
    "title": "Where was his plantation?",
    "text": "Historical accounts place his early home near the old Calhoun section of present-day Anderson County. He produced tobacco, and a compiled history reports substantial landholdings (about 7,000 acres at his death). This agricultural wealth was built in part on the labor of enslaved people, directly documented in his probate records. Neither a verified plantation name nor surveyed boundaries have been recovered.",
    "sources": [
     "aaronland",
     "broylesapp",
     "aaronequity"
    ]
   }
  ],
  "places": [
   "shady-grove",
   "calhoun",
   "culpeper",
   "limestone"
  ]
 },
 {
  "id": "fanny",
  "name": "Frances “Fanny” Reed",
  "dates": "1769–1841",
  "branch": "k",
  "status": "Research lead",
  "bio": "Proposed wife of Aaron and mother of Cain. Lived in the household recorded as enslaving people; separate ownership or actions are not established.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "aaron",
   "cain"
  ],
  "spouse": "aaron",
  "places": [
   "shady-grove",
   "calhoun"
  ]
 },
 {
  "id": "adam",
  "name": "Adam Broyles",
  "dates": "c. 1728–1782",
  "branch": "k",
  "status": "Research lead",
  "bio": "The 1782 will abstract names Aaron and Joshua. Adam moved from Virginia to what became Tennessee.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "adam",
   "adamwill"
  ],
  "spouse": "maryunknown",
  "parents": [
   "jacob",
   "catharina"
  ],
  "parentLead": true,
  "places": [
   "culpeper",
   "limestone"
  ]
 },
 {
  "id": "maryunknown",
  "name": "Mary (surname unknown)",
  "dates": "18th century",
  "branch": "k",
  "status": "Research lead",
  "bio": "Wife of Adam and proposed mother of Aaron. A once-popular identification as Mary Wilhoit is disputed by the specialist genealogy; no maiden name is assigned.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "adam"
  ],
  "spouse": "adam",
  "places": [
   "limestone"
  ]
 },
 {
  "id": "jacob",
  "name": "Hans Jacob Broyle",
  "dates": "1705–1763",
  "branch": "k",
  "status": "Research lead",
  "bio": "Born in Ötisheim in present-day Germany. Reportedly emigrated as a child in 1717. His Virginia will lists his sons including Adam.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "jacob"
  ],
  "spouse": "catharina",
  "parents": [
   "johannes",
   "ursula"
  ],
  "parentLead": true,
  "places": [
   "oetisheim",
   "germanna",
   "culpeper"
  ]
 },
 {
  "id": "catharina",
  "name": "Maria Catharina Fleischmann",
  "dates": "1704–after 1776",
  "branch": "k",
  "status": "Research lead",
  "bio": "Born in Neuenbürg, Germany; identified in parish and Virginia land records as Jacob’s wife.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "jacob"
  ],
  "spouse": "jacob",
  "places": [
   "neuenburg",
   "germanna",
   "culpeper"
  ]
 },
 {
  "id": "johannes",
  "name": "Johannes Broyle (Breyel)",
  "dates": "1679–1733",
  "branch": "k",
  "status": "Research lead",
  "bio": "A weaver from Württemberg who emigrated to Virginia in 1717 with his family. The specialist compilation cites German parish registers and Virginia importation and probate records.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "johannes",
   "germanna"
  ],
  "spouse": "ursula",
  "parents": [
   "conrad",
   "margaretha"
  ],
  "parentLead": true,
  "stories": [
   {
    "title": "From Württemberg to colonial Virginia",
    "text": "In 1717 the family joined the second Germanna migration. Historic Germanna has published a dedicated study of the Broyles family, and modern readers can visit its historic sites and research library. The German baptismal and marriage registers and colonial land documents are the critical evidence for this proposed line.",
    "sources": [
     "germanna",
     "johannes"
    ]
   }
  ],
  "places": [
   "dusslingen",
   "oetisheim",
   "germanna"
  ]
 },
 {
  "id": "ursula",
  "name": "Ursula Ruop",
  "dates": "c. 1680–c. 1744",
  "branch": "k",
  "status": "Research lead",
  "bio": "Married Johannes in Ötisheim in 1703; traveled with the family to Virginia in 1717.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "johannes"
  ],
  "spouse": "johannes",
  "places": [
   "oetisheim",
   "germanna"
  ]
 },
 {
  "id": "conrad",
  "name": "Conrad Breyel",
  "dates": "1652–1703",
  "branch": "k",
  "status": "Research lead",
  "bio": "A Dußlingen farmer. The specialist genealogy transcribes his death register and identifies him as the father of Johannes.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "conrad"
  ],
  "spouse": "margaretha",
  "parents": [
   "martin",
   "annadurr"
  ],
  "parentLead": true,
  "places": [
   "dusslingen"
  ]
 },
 {
  "id": "margaretha",
  "name": "Margaretha Schelling",
  "dates": "1658–unknown",
  "branch": "k",
  "status": "Research lead",
  "bio": "Married Conrad in 1678 in Dußlingen; proposed mother of Johannes.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "conrad"
  ],
  "spouse": "conrad",
  "places": [
   "dusslingen"
  ]
 },
 {
  "id": "martin",
  "name": "Martin Breyel",
  "dates": "1622–1691",
  "branch": "k",
  "status": "Research lead",
  "bio": "A miller in Dußlingen, Württemberg, whose marriage and death are reported in parish records. The earliest proposed ancestral connection is his father Hans.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "martin",
   "hans"
  ],
  "spouse": "annadurr",
  "parents": [
   "hans"
  ],
  "parentLead": true,
  "places": [
   "dusslingen"
  ]
 },
 {
  "id": "annadurr",
  "name": "Anna Dürr",
  "dates": "1617–1682",
  "branch": "k",
  "status": "Research lead",
  "bio": "Married Martin in 1646; mother of Conrad according to parish register extracts.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "martin"
  ],
  "spouse": "martin",
  "places": [
   "dusslingen"
  ]
 },
 {
  "id": "hans",
  "name": "Hans Breyel",
  "dates": "Died c. 1635",
  "branch": "k",
  "status": "Research lead",
  "bio": "The oldest identified member of this proposed line. His children’s marriage records reportedly name him. His own birth date and the identity of Martin’s mother are not established.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "hans"
  ],
  "places": [
   "dusslingen"
  ]
 },
 {
  "id": "jamesbl",
  "name": "James H. Blanton",
  "dates": "Born c. 1844–1846 · died 1919",
  "branch": "b",
  "status": "Research lead",
  "bio": "Proposed father of William Benjamin. Compiled trees give differing birth years.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "williamtree",
   "marthatree",
   "jamesbl"
  ],
  "spouse": "lear",
  "parents": [
   "newton",
   "sarahsimpson"
  ],
  "parentLead": true
 },
 {
  "id": "lear",
  "name": "Lear Anna Hensley",
  "dates": "1846–1907",
  "branch": "b",
  "status": "Research lead",
  "bio": "Also called Farlina or Lear in compiled family trees; proposed mother of William Benjamin.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "marthatree",
   "hensley"
  ],
  "spouse": "jamesbl",
  "parents": [
   "stephen",
   "maryhoward"
  ],
  "parentLead": true
 },
 {
  "id": "newton",
  "name": "John Newton Blanton",
  "dates": "1817–1900 (lead)",
  "branch": "b",
  "status": "Research lead",
  "bio": "Proposed father of James H. Kentucky and Tennessee records require checking; distinguish other men of the same name.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "jamesbl",
   "newton"
  ],
  "spouse": "sarahsimpson",
  "parents": [
   "jamesd",
   "margarettrimm"
  ],
  "parentLead": true
 },
 {
  "id": "sarahsimpson",
  "name": "Sarah “Sally” Simpson",
  "dates": "Born c. 1827",
  "branch": "b",
  "status": "Research lead",
  "bio": "Proposed mother of James H. Blanton.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "jamesbl",
   "newton"
  ],
  "spouse": "newton"
 },
 {
  "id": "jamesd",
  "name": "James D. Blanton",
  "dates": "Early 1800s",
  "branch": "b",
  "status": "Research lead",
  "bio": "Proposed father of John Newton Blanton, based on a contributed tree. No established link to the bourbon family.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "newton"
  ],
  "spouse": "margarettrimm"
 },
 {
  "id": "margarettrimm",
  "name": "Margaret Trimm",
  "dates": "Early 1800s",
  "branch": "b",
  "status": "Research lead",
  "bio": "Proposed mother of John Newton Blanton. Surname variants and original records need review.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "newton"
  ],
  "spouse": "jamesd"
 },
 {
  "id": "stephen",
  "name": "Stephen Hensley",
  "dates": "1826–1893",
  "branch": "b",
  "status": "Research lead",
  "bio": "Proposed father of Lear Anna Hensley. A compiled profile cites the 1850 census and 1846 Morgan County marriage.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "hensley"
  ],
  "spouse": "maryhoward",
  "parents": [
   "isaac",
   "rebecca"
  ],
  "parentLead": true
 },
 {
  "id": "maryhoward",
  "name": "Mary Ann Howard",
  "dates": "1829–1870",
  "branch": "b",
  "status": "Research lead",
  "bio": "Proposed mother of Lear, married Stephen Hensley in 1846 according to the indexed record.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "hensley"
  ],
  "spouse": "stephen"
 },
 {
  "id": "isaac",
  "name": "Isaac Hensley",
  "dates": "Born c. 1795",
  "branch": "b",
  "status": "Research lead",
  "bio": "Proposed father of Stephen according to a contributed genealogy.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "hensley"
  ],
  "spouse": "rebecca"
 },
 {
  "id": "rebecca",
  "name": "Rebecca Crum",
  "dates": "Born c. 1801",
  "branch": "b",
  "status": "Research lead",
  "bio": "Proposed mother of Stephen according to a contributed genealogy.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "hensley"
  ],
  "spouse": "isaac"
 },
 {
  "id": "johnsr",
  "name": "John Phipps",
  "dates": "Born c. 1802",
  "branch": "b",
  "status": "Research lead",
  "bio": "Proposed father of John Martin Phipps. Reportedly married Cynthia Howard in Morgan County on January 24, 1825; check original marriage and census records.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "phippsparents",
   "phipps"
  ],
  "spouse": "cynthia"
 },
 {
  "id": "cynthia",
  "name": "Cynthia Howard",
  "dates": "19th century",
  "branch": "b",
  "status": "Research lead",
  "bio": "Proposed mother of John Martin Phipps. The earlier lineage must be verified through primary sources.",
  "facts": [
   [
    "Evidence",
    "Original records cited but not yet independently verified"
   ]
  ],
  "sources": [
   "phippsparents",
   "phipps"
  ],
  "spouse": "johnsr"
 },
 {
  "id": "nathan",
  "name": "Nathan Kingsley",
  "dates": "c. 1743–1822",
  "branch": "k",
  "status": "Strongly supported",
  "bio": "A Connecticut-born settler of Wyalusing, Pennsylvania, and Revolutionary-era militia lieutenant. Historical accounts describe wartime family displacement and captivity; he eventually returned to his property. In 1787 he became one of Luzerne County’s early judges. His 1790 resignation explained the travel hardships, insufficient compensation and need to care for his farm.",
  "facts": [
   [
    "Birth",
    "January 23, c. 1743–45 · Windham, Connecticut"
   ],
   [
    "Public service",
    "Luzerne County judge, commissioned 1787; resigned 1790"
   ],
   [
    "Residence",
    "Wyalusing, Pennsylvania; later Ohio"
   ],
   [
    "Death",
    "1822 (reported)"
   ]
  ],
  "sources": [
   "bradford",
   "nathanhistory",
   "nathanbench",
   "kingsleygenealogy"
  ],
  "parents": [
   "salmon",
   "lydiaburgess"
  ],
  "parentLead": true,
  "spouse": "roccelana",
  "stories": [
   {
    "title": "Farm, land and public service",
    "text": "County histories describe Nathan’s early property in the Susquehanna valley and his postwar return to Wyalusing, where he held town lots 34 and 35 and operated a distillery. The account mentions a historic house that survived into 1878. The precise modern parcel and present-day condition are unresolved.",
    "sources": [
     "bradford",
     "nathanhistory",
     "nathanbench"
    ]
   }
  ],
  "places": [
   "wyalusing",
   "windham"
  ]
 },
 {
  "id": "roccelana",
  "name": "Roccelana Wareham Kingsley",
  "dates": "18th century",
  "branch": "k",
  "status": "Strongly supported",
  "bio": "Nathan Kingsley’s wife and Wareham’s mother, named in the county history. The Revolutionary period separated and displaced members of her family. She ultimately returned to Wyalusing, where the county history says she died; the date was already unknown in 1878.",
  "facts": [
   [
    "Spouse",
    "Nathan Kingsley"
   ],
   [
    "Home",
    "Wyalusing, Bradford County, Pennsylvania"
   ],
   [
    "Death",
    "Date unknown"
   ]
  ],
  "sources": [
   "bradford",
   "nathanhistory"
  ],
  "spouse": "nathan",
  "places": [
   "wyalusing"
  ]
 },
 {
  "id": "salmon",
  "name": "Salmon Kingsley",
  "dates": "1723–1813 (reported)",
  "branch": "k",
  "status": "Research lead",
  "bio": "The town-record-based Kingsley genealogy names Salmon as the child of Ezra and Elizabeth and identifies Nathan among his children with Lydia. An 1884 biography separately names Salmon as Nathan’s father. His exact birth, death and any military service still need original documentation.",
  "facts": [
   [
    "Birth",
    "September 27, 1723 · Windham, Connecticut"
   ],
   [
    "Marriage",
    "January 24, 1743 · Lydia Burgess (reported)"
   ],
   [
    "Death",
    "February 17, 1813 · Urbana, New York (reported)"
   ]
  ],
  "sources": [
   "kingsleygenealogy",
   "nathanbench",
   "salmonprofile"
  ],
  "parents": [
   "ezra",
   "elizabethwright"
  ],
  "parentLead": true,
  "spouse": "lydiaburgess",
  "places": [
   "windham"
  ]
 },
 {
  "id": "lydiaburgess",
  "name": "Lydia Burgess Kingsley",
  "dates": "c. 1724–1811 (reported)",
  "branch": "k",
  "status": "Research lead",
  "bio": "A Connecticut woman named in the town-record-based Kingsley genealogy as Salmon’s wife and Nathan’s mother. Her surname appears in varying forms, including Burg and Burgess.",
  "facts": [
   [
    "Marriage",
    "January 24, 1743 (reported)"
   ],
   [
    "Children",
    "Nathan and other children listed in the compiled Windham records"
   ]
  ],
  "sources": [
   "kingsleygenealogy",
   "salmonprofile"
  ],
  "spouse": "salmon",
  "places": [
   "windham"
  ]
 },
 {
  "id": "ezra",
  "name": "Ezra Kingsley",
  "dates": "1698–death uncertain",
  "branch": "k",
  "status": "Research lead",
  "bio": "The published Kingsley genealogy identifies Ezra as son of John Kingsley and Sarah Sabin, born December 10, 1698, and father of Salmon. Compilations disagree on his birthplace and whether he died in 1733 or 1759; these differences must be resolved from original records.",
  "facts": [
   [
    "Birth",
    "December 10, 1698 · Rehoboth, Massachusetts or Windham, Connecticut"
   ],
   [
    "Marriage",
    "December 31, 1719"
   ],
   [
    "Death",
    "Conflicting accounts; unverified"
   ]
  ],
  "sources": [
   "kingsleygenealogy",
   "panejoyce"
  ],
  "parents": [
   "johnk",
   "sarahsabin"
  ],
  "parentLead": true,
  "spouse": "elizabethwright",
  "places": [
   "windham",
   "rehoboth"
  ]
 },
 {
  "id": "elizabethwright",
  "name": "Elizabeth Wight / Wright Kingsley",
  "dates": "c. 1700–1735 (reported)",
  "branch": "k",
  "status": "Research lead",
  "bio": "The genealogy naming Salmon’s parents calls Ezra’s wife Elizabeth Wright; variants Wight and White are found in other compilations. Avoid assigning her parents until the original marriage record is located.",
  "facts": [
   [
    "Marriage",
    "December 31, 1719 (reported)"
   ],
   [
    "Death",
    "March 19, 1735 · Windham (reported)"
   ]
  ],
  "sources": [
   "kingsleygenealogy"
  ],
  "spouse": "ezra",
  "places": [
   "windham"
  ]
 },
 {
  "id": "johnk",
  "name": "John Kingsley",
  "dates": "1665–1732/33",
  "branch": "k",
  "status": "Research lead",
  "bio": "The compiled genealogy identifies John as son of Eldad and Mehitable. He married Sarah Sabin in Rehoboth and their son Ezra is named in two compilations. This marriage is the proposed connection from the Kingsley family to early Plymouth Colony and the Mayflower passengers.",
  "facts": [
   [
    "Birth",
    "May 6, 1665 · Rehoboth, Massachusetts"
   ],
   [
    "Marriage",
    "July 1, 1686 · Sarah Sabin"
   ],
   [
    "Death",
    "Windham, Connecticut · date varies in compilations"
   ]
  ],
  "sources": [
   "panejoyce",
   "kingsleygenealogy"
  ],
  "parents": [
   "eldad",
   "mehitable"
  ],
  "parentLead": true,
  "spouse": "sarahsabin",
  "places": [
   "windham",
   "rehoboth"
  ]
 },
 {
  "id": "sarahsabin",
  "name": "Sarah Sabin Kingsley",
  "dates": "1667–1708/09 (reported)",
  "branch": "k",
  "status": "Research lead",
  "bio": "The Pane-Joyce compilation identifies Sarah as daughter of Samuel Sabin and Mary Billington. The Mayflower Society’s official passenger genealogy independently names Sarah among Mary and Samuel’s children. She reportedly married John Kingsley at Rehoboth in 1686; the proposed connection to Ezra and subsequent Kingsley generations is not certified.",
  "facts": [
   [
    "Birth",
    "August 10, 1667 · Rehoboth"
   ],
   [
    "Marriage",
    "July 1, 1686"
   ],
   [
    "Death",
    "March 9, 1708/09 · Windham (reported)"
   ]
  ],
  "sources": [
   "panejoyce",
   "kingsleygenealogy",
   "billington"
  ],
  "parents": [
   "samuelsabin",
   "marybillington"
  ],
  "parentLead": true,
  "spouse": "johnk",
  "places": [
   "windham",
   "rehoboth"
  ]
 },
 {
  "id": "eldad",
  "name": "Eldad Kingsley",
  "dates": "c. 1638–1679",
  "branch": "k",
  "status": "Research lead",
  "bio": "Compiled records identify Eldad and Mehitable Mowry as John Kingsley’s parents. This extends the proposed paternal line into seventeenth-century New England; his own parentage is not asserted here.",
  "facts": [
   [
    "Home",
    "Rehoboth, Massachusetts (compiled records)"
   ]
  ],
  "sources": [
   "panejoyce"
  ],
  "spouse": "mehitable",
  "places": [
   "rehoboth"
  ]
 },
 {
  "id": "mehitable",
  "name": "Mehitable Mowry Kingsley",
  "dates": "17th century",
  "branch": "k",
  "status": "Research lead",
  "bio": "Proposed mother of John Kingsley and wife of Eldad, according to the Pane-Joyce compilation. Exact lifespan and parents require original records.",
  "facts": [
   [
    "Home region",
    "New England"
   ]
  ],
  "sources": [
   "panejoyce"
  ],
  "spouse": "eldad",
  "places": [
   "rehoboth"
  ]
 },
 {
  "id": "samuelsabin",
  "name": "Samuel Sabin",
  "dates": "c. 1640–1699",
  "branch": "k",
  "status": "Research lead",
  "bio": "Married Mary Billington in Rehoboth in January 1663/64. The Mayflower Society names their six children, including Sarah. The connection through Sarah to John and Ezra Kingsley comes from compiled genealogies.",
  "facts": [
   [
    "Marriage",
    "January 20, 1663/64 · Rehoboth"
   ],
   [
    "Death",
    "September 23, 1699 (compiled)"
   ]
  ],
  "sources": [
   "billington",
   "panejoyce"
  ],
  "spouse": "marybillington",
  "places": [
   "rehoboth"
  ]
 },
 {
  "id": "marybillington",
  "name": "Mary Billington Sabin",
  "dates": "c. 1640–after 1717",
  "branch": "k",
  "status": "Research lead",
  "bio": "A second-generation resident of Plymouth Colony, and daughter of Mayflower passenger Francis Billington and Christian Penn. Her marriage to Samuel Sabin and their daughter Sarah are included in the Mayflower Society’s passenger genealogy.",
  "facts": [
   [
    "Birth",
    "Probably Plymouth, c. 1640"
   ],
   [
    "Marriage",
    "January 20, 1663/64 · Rehoboth"
   ],
   [
    "Death",
    "After June 28, 1717"
   ]
  ],
  "sources": [
   "billington",
   "panejoyce"
  ],
  "parents": [
   "francis",
   "christianpenn"
  ],
  "parentLead": false,
  "spouse": "samuelsabin",
  "places": [
   "rehoboth",
   "plymouth"
  ]
 },
 {
  "id": "francis",
  "name": "Francis Billington",
  "dates": "c. 1606–1684",
  "branch": "k",
  "status": "Research lead",
  "bio": "Francis traveled as a teenager with his parents and brother aboard the Mayflower in 1620. He settled in Plymouth Colony and married Christian Penn, widow of another passenger. A local body of water, Billington Sea, preserves his family’s name. His place in the official passenger genealogy is established; the proposed Kingsley descent is still being verified.",
  "facts": [
   [
    "Birth",
    "c. 1606–1609 · England"
   ],
   [
    "Voyage",
    "Mayflower, 1620"
   ],
   [
    "Marriage",
    "June 1634 · Plymouth"
   ],
   [
    "Death",
    "December 3, 1684 · Middleborough, Massachusetts"
   ]
  ],
  "sources": [
   "billington"
  ],
  "parents": [
   "johnbillington",
   "elinor"
  ],
  "parentLead": false,
  "spouse": "christianpenn",
  "places": [
   "plymouth",
   "billington-sea",
   "middleboro"
  ]
 },
 {
  "id": "christianpenn",
  "name": "Christian Penn Eaton Billington",
  "dates": "17th century",
  "branch": "k",
  "status": "Research lead",
  "bio": "Christian married Francis Billington in 1634 after the death of her first husband Francis Eaton, a Mayflower passenger. The Mayflower Society names Mary as a child of this marriage.",
  "facts": [
   [
    "Marriage",
    "June 1634 · Plymouth"
   ],
   [
    "Daughter",
    "Mary Billington Sabin"
   ]
  ],
  "sources": [
   "billington"
  ],
  "spouse": "francis",
  "places": [
   "plymouth"
  ]
 },
 {
  "id": "johnbillington",
  "name": "John Billington",
  "dates": "c. 1580–1630",
  "branch": "k",
  "status": "Research lead",
  "bio": "A Mayflower passenger and signer of the Mayflower Compact. His family’s English origins have not been proven. In 1630 he was convicted of murder and executed in Plymouth Colony. This is part of the documented passenger history, not evidence by itself of Kingsley descent.",
  "facts": [
   [
    "Voyage",
    "Mayflower, 1620"
   ],
   [
    "Spouse",
    "Elinor / Ellen"
   ],
   [
    "Death",
    "1630 · Plymouth Colony"
   ]
  ],
  "sources": [
   "billington"
  ],
  "spouse": "elinor",
  "places": [
   "plymouth"
  ]
 },
 {
  "id": "elinor",
  "name": "Elinor (Ellen) Billington",
  "dates": "died after 1642/43",
  "branch": "k",
  "status": "Research lead",
  "bio": "Elinor sailed on the Mayflower with her husband John and their sons John and Francis. She later remarried Gregory Armstrong. Her birthplace and maiden name remain unknown; a Plymouth deed records her in 1642/43.",
  "facts": [
   [
    "Voyage",
    "Mayflower, 1620"
   ],
   [
    "Known residence",
    "Plymouth Colony"
   ],
   [
    "Maiden name",
    "Unknown"
   ]
  ],
  "sources": [
   "billington"
  ],
  "spouse": "johnbillington",
  "places": [
   "plymouth"
  ]
 }
];

const journal=[
 {
  "title": "Eight wartime letters",
  "text": "Nannie Kingsley's 1914 widow's pension application contains eight letters by Roswell. The digitized pension packet has now been located. Seventeen manuscript images have been located in eight candidate letter groups, including a damaged March letter and an undated signed page. Summaries are available in the Archive; working transcriptions remain in private research.",
  "next": "Compare all page groupings against the archival originals, review uncertain handwriting, and establish reproduction terms before public posting.",
  "link": "https://www.familysearch.org/ark:/61903/3:1:33SQ-GGYD-9FHL?i=2427&cc=1874474",
  "label": "Browse pension records"
 },
 {
  "title": "The Flying Feather tradition",
  "text": "The 1880 census records John M. and Amanda Phipps with an infant daughter Inna. The 1893 marriage and later census records connect Inness to the Blanton family. Oral history remembers Amanda as Flying Feather; no original evidence yet verifies that nickname, Cherokee ancestry or the Dawes card identification.",
  "next": "Obtain Inness’s original death certificate and John and Amanda’s original marriage and military pension records; compare Dawes application, card and known household facts without assuming a match.",
  "link": "https://www.okhistory.org/research/dawesresults.php?cardnum=3212&tribe=Cherokee&type=by%20Blood",
  "label": "View the Dawes research lead"
 },
 {
  "title": "The Blanton bourbon question",
  "text": "A proposed line through James H. Blanton and John Newton Blanton reaches Kentucky and Tennessee in the early 1800s. Albert Bacon Blanton’s reported father was Benjamin Harrison Blanton. No documented common ancestor has been found.",
  "next": "Warnie’s parentage is now strongly supported by the 1910 and 1920 census records. Verify William Benjamin’s parents and trace Albert Bacon Blanton’s line independently.",
  "link": "https://ancestors.familysearch.org/en/K63Y-LCM",
  "label": "Review the Blanton tree lead"
 },
 {
  "title": "Additional family branches",
  "text": "Rosa Nell’s death certificate names C. C. Cantwell and Martha Smith, giving us the first lead on her parents. The Cantwell and Craig branches have not yet been fully traced. The proposed Kingsley–Broyles line now reaches early seventeenth-century Württemberg in a specialist genealogy citing parish registers and wills. UT’s archival biography now corroborates Roswell’s parents; Emeline’s parentage and earlier connections still require primary proof.",
  "next": "Search census schedules, marriage registers, vital certificates, land records, and cemetery registers. Add people only when their identity is supported.",
  "link": "https://www.sos.mo.gov/images/archives/deathcerts/1939/1939_00011362.PDF",
  "label": "Start with Roy's death certificate"
 },
 {
  "title": "Slavery and family history",
  "text": "Original Anderson District probate records prove the 1845 appraisal and sale of enslaved people from Aaron Broyles’s estate. Our working reading counts 34 people and names many, including children. Page 90 explicitly records Cain’s purchase of Sam, his wife and child for $500. The 1850 Greene County slave schedule lists six unnamed enslaved people under Cain. There is no verified record of Roswell personally owning enslaved people. The Broyles connection remains a genealogical lead.",
  "next": "Review ambiguous names with another reader; search Cain’s probate, tax and slave schedules, postwar records and Freedmen’s Bureau records for Sam and his family. Preserve and share the names responsibly; do not assume identities or fate.",
  "link": "https://www.familysearch.org/ark:/61903/3:1:939L-FFSC-VY?view=fullText&lang=en",
  "label": "Review original Cain purchase and certification"
 },
 {
  "title": "25 Kingsley letters at the University of Tennessee",
  "text": "The MS-0003 finding aid inventories all 25 letters across four folders, from 1850 to 1885. It names Roswell’s parents as Chester and Emeline. The originals are stored offsite; full manuscript services resume January 19, 2027. The catalog includes prewar, wartime and postwar family correspondence, including his marriage request.",
  "next": "Request existing digital copies or permission and pricing for scans; compare all dates with the pension letter grouping; transcribe original scans when obtained.",
  "link": "https://scout.lib.utk.edu/repositories/2/resources/150",
  "label": "Official collection finding aid"
 },
 {
  "title": "Potential Mayflower descent",
  "text": "An 1878 county history names Chester B. as the son of Wareham and Urania. Two historical genealogies then point through Nathan, Salmon, Ezra, John Kingsley and Sarah Sabin to Mayflower passenger Francis Billington. The Mayflower Society confirms the Billington–Sabin family, but the intervening Kingsley links and conflicting dates must be verified before a claim of certified descent.",
  "next": "Examine birth, marriage, church, probate and town records for each parent-child link, particularly Chester’s birthplace and the Kingsley–Sabin link.",
  "link": "https://themayflowersociety.org/passenger-profile/passenger-profiles/the-billington-family/",
  "label": "Mayflower Society passenger genealogy"
 },
 {
  "title": "Historic geography and property",
  "text": "Shady Grove cemetery is mapped; the historic Chester Kingsley house is described at the fork of Hencoop and Cherokee creeks. Aaron Broyles lived near old Calhoun. The exact plantation name, boundaries and current ownership are not yet verified.",
  "next": "Locate Anderson District real-estate equity file, deeds, plats and township maps. Correlate metes-and-bounds descriptions with historic stream names before identifying a parcel.",
  "link": "https://www.andersoncounty.scgen.org/library/pdf-newsletters/2022/2022-07.pdf#page=6",
  "label": "1928 township history reprint"
 },
 {
  "title": "Betty’s maternal Adkins branch",
  "text": "The 1940 census names Bertha as Warnie’s wife, and a Kentucky birth index supports her maiden name Adkins. Her reported dates and Phoenix burial need corroboration; her parents are not yet identified.",
  "next": "Find the 1924 marriage certificate, earlier Kentucky households, death record and burial register.",
  "link": "https://www.familysearch.org/ark:/61903/1:1:QKH5-R7DF",
  "label": "Kentucky birth record index"
 }
];

const places=[
 {
  "id": "shady-grove",
  "label": "Shady Grove Cemetery and family plot",
  "region": "Anderson County, South Carolina",
  "precision": "Mapped cemetery",
  "query": "34.537050,-82.437899",
  "note": "The Broyles–Horton–Kingsley family plot sits east of Belton, near Shady Grove Baptist Church. The topographic cemetery point is distinct from the adjacent church. It is a burial site, not the plantation.",
  "persons": [
   "aaron",
   "fanny",
   "cain",
   "chester",
   "emeline"
  ],
  "sources": [
   "shadygrove",
   "shadytopo",
   "creekhistory"
  ]
 },
 {
  "id": "calhoun",
  "label": "Aaron Broyles land near old Calhoun",
  "region": "Anderson County, South Carolina",
  "precision": "Approximate historical area",
  "query": "Anderson County, South Carolina",
  "note": "A historical account places Aaron and Frances’s early residence near old Calhoun; a compiled account reports 7,000 acres at his death. County-wide map only: exact tract, plantation name and boundaries have not yet been established.",
  "persons": [
   "aaron",
   "fanny",
   "emeline"
  ],
  "sources": [
   "aaronland",
   "aaronequity"
  ]
 },
 {
  "id": "creek-fork",
  "label": "Chester Kingsley’s residence — Hencoop and Cherokee creeks",
  "region": "Anderson County, South Carolina",
  "precision": "Historical site; precise parcel unverified",
  "query": "34.4537206,-82.4976279",
  "note": "In 1928 a local history described an old house built by Chester at the fork of Hencoop and Cherokee creeks. Cherokee Creek is officially listed as a tributary of Hencoop. Map opens a mapped creek feature, NOT a verified residence or parcel. The house’s modern status is unknown.",
  "persons": [
   "chester",
   "emeline",
   "roswell"
  ],
  "sources": [
   "creekhistory",
   "creekgeog",
   "cherokee"
  ]
 },
 {
  "id": "dusslingen",
  "label": "Dußlingen, Württemberg",
  "region": "Baden-Württemberg, Germany",
  "precision": "Mapped town",
  "query": "Dußlingen, Baden-Württemberg, Germany",
  "note": "Historic Württemberg parish locality, today near Tübingen. Breyel family parish extracts identify Conrad as a farmer and Martin as a miller. The exact homes and mill are not yet identified.",
  "persons": [
   "conrad",
   "margaretha",
   "martin",
   "annadurr",
   "hans",
   "johannes"
  ],
  "sources": [
   "dusslingen",
   "conrad",
   "martin",
   "hans"
  ]
 },
 {
  "id": "oetisheim",
  "label": "Ötisheim, Württemberg",
  "region": "Baden-Württemberg, Germany",
  "precision": "Mapped town",
  "query": "Ötisheim, Baden-Württemberg, Germany",
  "note": "Reported site of Johannes and Ursula’s marriage in 1703 and Jacob’s birth in 1705. The original parish registers remain a research target.",
  "persons": [
   "johannes",
   "ursula",
   "jacob"
  ],
  "sources": [
   "johannes",
   "jacob",
   "germanna"
  ]
 },
 {
  "id": "neuenburg",
  "label": "Neuenbürg, Württemberg",
  "region": "Baden-Württemberg, Germany",
  "precision": "Mapped town",
  "query": "Neuenbürg, Baden-Württemberg, Germany",
  "note": "Reported birthplace of Maria Catharina Fleischmann in 1704.",
  "persons": [
   "catharina"
  ],
  "sources": [
   "jacob"
  ]
 },
 {
  "id": "germanna",
  "label": "Historic Germanna Visitor Center",
  "region": "Locust Grove, Virginia",
  "precision": "Public historic site",
  "query": "Historic Germanna Visitor Center, Locust Grove, Virginia",
  "note": "A research and visitor destination for the 1717 German immigrant community; this is not claimed as the exact Broyles homestead.",
  "persons": [
   "johannes",
   "ursula",
   "jacob",
   "catharina"
  ],
  "sources": [
   "germanna"
  ]
 },
 {
  "id": "culpeper",
  "label": "Culpeper County",
  "region": "Virginia",
  "precision": "County",
  "query": "Culpeper County, Virginia",
  "note": "The compiled Broyles genealogy places Aaron’s 1767 birth here and traces earlier Virginia records. Historic county boundaries changed.",
  "persons": [
   "aaron",
   "adam",
   "jacob",
   "catharina"
  ],
  "sources": [
   "aaronland",
   "adam",
   "jacob"
  ]
 },
 {
  "id": "limestone",
  "label": "Little Limestone Creek",
  "region": "Washington County, Tennessee",
  "precision": "Mapped stream/area",
  "query": "Little Limestone Creek, Washington County, Tennessee",
  "note": "Reported location of Adam’s Tennessee home and the land inherited by Aaron and Joshua in 1782. No modern tract has been identified.",
  "persons": [
   "adam",
   "maryunknown",
   "aaron"
  ],
  "sources": [
   "aaronland",
   "adamwill"
  ]
 },
 {
  "id": "greeneville",
  "label": "Greeneville and Greene County",
  "region": "Tennessee",
  "precision": "Town / county",
  "query": "Greeneville, Tennessee",
  "note": "Kingsley household and letters, Cain Broyles’s 1850 records, Roswell’s widow’s pension, and Roy’s recorded birthplace. The map is the town, not an individual home.",
  "persons": [
   "roy",
   "roswell",
   "nannie",
   "cain",
   "lucinda"
  ],
  "sources": [
   "roy",
   "ut",
   "cainslave",
   "pension"
  ]
 },
 {
  "id": "jefferson",
  "label": "Jefferson County",
  "region": "Tennessee",
  "precision": "County",
  "query": "Jefferson County, Tennessee",
  "note": "Marriage of Roswell and Nannie on October 24, 1857. The certificate confirms the county; no wedding building is identified.",
  "persons": [
   "roswell",
   "nannie"
  ],
  "sources": [
   "marriage"
  ]
 },
 {
  "id": "wyalusing",
  "label": "Wyalusing and the Susquehanna Valley",
  "region": "Bradford County, Pennsylvania",
  "precision": "Mapped town / historic area",
  "query": "Wyalusing, Pennsylvania",
  "note": "18th-century settlement of Nathan, Roccelana and Wareham. County history reports Nathan’s postwar lots 34 and 35, but their exact modern boundaries and surviving house location are still to be traced.",
  "persons": [
   "nathan",
   "roccelana",
   "wareham",
   "urania"
  ],
  "sources": [
   "bradford",
   "nathanhistory",
   "storeledger"
  ]
 },
 {
  "id": "windham",
  "label": "Windham and Scotland",
  "region": "Connecticut",
  "precision": "Mapped town",
  "query": "Windham, Connecticut",
  "note": "Town register-based histories identify several Kingsley generations here; Scotland was historically associated with Windham. Consult original vital and cemetery records.",
  "persons": [
   "nathan",
   "salmon",
   "lydiaburgess",
   "ezra",
   "elizabethwright",
   "johnk",
   "sarahsabin"
  ],
  "sources": [
   "kingsleygenealogy",
   "panejoyce"
  ]
 },
 {
  "id": "merryall",
  "label": "Upper Merryall Cemetery",
  "region": "New Milford, Connecticut",
  "precision": "Reported burial site",
  "query": "Upper Merryall Cemetery, New Milford, Connecticut",
  "note": "Wareham’s compiled profile reports burial here following his death at his son’s home. Verify the gravestone and interment register.",
  "persons": [
   "wareham"
  ],
  "sources": [
   "warehamtree"
  ]
 },
 {
  "id": "rehoboth",
  "label": "Rehoboth",
  "region": "Massachusetts",
  "precision": "Mapped town",
  "query": "Rehoboth, Massachusetts",
  "note": "Birth and marriage records in the proposed Kingsley–Sabin–Billington lineage reference this town. The Mayflower Society documents Mary and Samuel’s marriage here.",
  "persons": [
   "johnk",
   "sarahsabin",
   "eldad",
   "mehitable",
   "samuelsabin",
   "marybillington",
   "ezra"
  ],
  "sources": [
   "billington",
   "panejoyce",
   "kingsleygenealogy"
  ]
 },
 {
  "id": "plymouth",
  "label": "Plymouth and Plymouth Colony",
  "region": "Massachusetts",
  "precision": "Mapped historic town",
  "query": "Plymouth, Massachusetts",
  "note": "The 1620 Mayflower landing and early settlement of the Billingtons. Their documented historical family is distinct from the proposed, not-yet-certified Kingsley lineage.",
  "persons": [
   "johnbillington",
   "elinor",
   "francis",
   "christianpenn",
   "marybillington"
  ],
  "sources": [
   "billington"
  ]
 },
 {
  "id": "billington-sea",
  "label": "Billington Sea",
  "region": "Plymouth, Massachusetts",
  "precision": "Mapped lake",
  "query": "Billington Sea, Plymouth, Massachusetts",
  "note": "The Mayflower Society describes Francis’s early exploration of the ponds now known as Billington Sea. A present-day geographic landmark tied to the passenger.",
  "persons": [
   "francis"
  ],
  "sources": [
   "billington"
  ]
 },
 {
  "id": "middleboro",
  "label": "Middleborough",
  "region": "Massachusetts",
  "precision": "Mapped town",
  "query": "Middleborough, Massachusetts",
  "note": "Francis Billington’s documented death in 1684.",
  "persons": [
   "francis"
  ],
  "sources": [
   "billington"
  ]
 },
 {
  "id": "magoffin",
  "label": "Magoffin County and State Road Fork",
  "region": "Kentucky",
  "precision": "County / historical district",
  "query": "Magoffin County, Kentucky",
  "note": "The 1880 Phipps household, 1893 Blanton–Phipps marriage and compiled Warnie birthplace; the county pin is not an exact homestead.",
  "persons": [
   "john",
   "amanda",
   "iness",
   "william",
   "warnie"
  ],
  "sources": [
   "iness1880",
   "william1893",
   "warnieprofile"
  ]
 },
 {
  "id": "hunnewell",
  "label": "Hunnewell",
  "region": "Greenup County, Kentucky",
  "precision": "Mapped community",
  "query": "Hunnewell, Greenup County, Kentucky",
  "note": "The 1910 household of William, Anice and Warnie.",
  "persons": [
   "william",
   "iness",
   "warnie"
  ],
  "sources": [
   "warnie1910"
  ]
 },
 {
  "id": "ashland",
  "label": "Ashland",
  "region": "Boyd County, Kentucky",
  "precision": "Mapped city",
  "query": "Ashland, Kentucky",
  "note": "Inness’s reported 1925 death location and a later original death certificate of another son of Willie and Ennis.",
  "persons": [
   "iness",
   "william"
  ],
  "sources": [
   "inessdeath",
   "inessprofile",
   "claudecert"
  ]
 },
 {
  "id": "argillite",
  "label": "Argillite",
  "region": "Greenup County, Kentucky",
  "precision": "Reported burial area",
  "query": "Argillite, Kentucky",
  "note": "Inness’s compiled profile reports burial here; exact cemetery unverified.",
  "persons": [
   "iness"
  ],
  "sources": [
   "inessprofile"
  ]
 },
 {
  "id": "mount-sterling",
  "label": "Mount Sterling",
  "region": "Montgomery County, Kentucky",
  "precision": "Mapped town",
  "query": "Mount Sterling, Kentucky",
  "note": "1935 residence of the Blanton household, recorded in the 1940 census.",
  "persons": [
   "warnie",
   "bertha",
   "betty"
  ],
  "sources": [
   "census1940"
  ]
 },
 {
  "id": "new-boston",
  "label": "New Boston",
  "region": "Scioto County, Ohio",
  "precision": "Mapped town",
  "query": "New Boston, Ohio",
  "note": "Betty’s birth in October 1930, as given in her obituary.",
  "persons": [
   "betty"
  ],
  "sources": [
   "betty"
  ]
 },
 {
  "id": "fairfield",
  "label": "Fairfield Township",
  "region": "Highland County, Ohio",
  "precision": "Township",
  "query": "Fairfield Township, Highland County, Ohio",
  "note": "1940 census household of Warnie, Bertha and Betty Jean.",
  "persons": [
   "warnie",
   "bertha",
   "betty"
  ],
  "sources": [
   "census1940"
  ]
 },
 {
  "id": "phoenix",
  "label": "Greenwood Memory Lawn Cemetery",
  "region": "Phoenix, Arizona",
  "precision": "Reported cemetery",
  "query": "Greenwood Memory Lawn Cemetery, Phoenix, Arizona",
  "note": "Reported burial site of Warnie and Bertha; cemetery register and individual graves remain to be checked.",
  "persons": [
   "warnie",
   "bertha"
  ],
  "sources": [
   "warnieprofile",
   "berthaprofile",
   "warnieobit"
  ]
 },
 {
  "id": "bowers-mill",
  "label": "Bowers Mill",
  "region": "Lawrence County, Missouri",
  "precision": "Mapped community",
  "query": "Bowers Mill, Missouri",
  "note": "Kirby’s birthplace, named in his obituary.",
  "persons": [
   "kirby"
  ],
  "sources": [
   "kirby"
  ]
 },
 {
  "id": "sarcoxie",
  "label": "Sarcoxie Cemetery",
  "region": "Sarcoxie, Missouri",
  "precision": "Reported cemetery",
  "query": "Sarcoxie Cemetery, Sarcoxie, Missouri",
  "note": "Both obituaries identify Sarcoxie Cemetery; Betty’s obituary announced interment there November 24, 2025. The funeral was held near St. Joseph.",
  "persons": [
   "kirby",
   "betty"
  ],
  "sources": [
   "kirby",
   "betty"
  ]
 },
 {
  "id": "st-joseph",
  "label": "St. Joseph",
  "region": "Missouri",
  "precision": "Mapped city",
  "query": "St. Joseph, Missouri",
  "note": "Kirby’s dental practice and decades of Betty’s community involvement. No private addresses are mapped.",
  "persons": [
   "kirby",
   "betty"
  ],
  "sources": [
   "kirby",
   "betty"
  ]
 },
 {
  "id": "umkc",
  "label": "UMKC School of Dentistry",
  "region": "Kansas City, Missouri",
  "precision": "Public institution",
  "query": "UMKC School of Dentistry, Kansas City, Missouri",
  "note": "Kirby’s dental education; marker identifies the modern school rather than his historic classroom.",
  "persons": [
   "kirby"
  ],
  "sources": [
   "kirby"
  ]
 }
];
