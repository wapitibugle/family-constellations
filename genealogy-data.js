"use strict";
// Deceased-person-only dataset. Uncertain claims retain labels.
const sources={
  "embreeadmission1820": {
    "title": "Embree’s public admission of slave ownership — August 31, 1820, p. 80",
    "type": "Primary newspaper text · inspected facsimile and image-checked transcription",
    "url": "emancipator.html#issue-5-page-16",
    "description": "Responding to a Nashville-area correspondent, Embree openly admitted owning enslaved people, marrying an enslaver, buying a family, transferring family members to pay debts, and later allowing people to go free. He acknowledged that legal emancipation was still prevented. His account is his own self-report, not independent proof of treatment or freedom. Read the complete page and corresponding facsimile.",
    "person": "nancyhendry"
  },
  "embreefull": {
    "title": "The Emancipator — all seven issues, 1820",
    "type": "Newspaper facsimiles · searchable OCR · 111 scanned pages",
    "url": "emancipator.html",
    "description": "Dedicated reader with all seven issues, page-aligned OCR of every available UTK scan, full-text search and individual source links. Printed page 48 (June issue) is absent from the university’s digital edition and explicitly marked missing. OCR is first-pass machine transcription, not a verified diplomatic edition. UT Libraries Special Collections, E446 .E48, 1932 facsimile; No Copyright – United States.",
    "person": "nancyhendry"
  },
  "worley1793tax": {
    "title": "John Worley — 1793 tax list",
    "type": "Washington County Archives · county tax-list transcription",
    "url": "https://wctnarchives.org/wp-content/uploads/2025/10/1793-maxwell-tax-list-transcription.pdf#page=1",
    "description": "The county archives’ transcription names John Worley with 100 acres and one white taxable poll; the column for Black taxable polls is blank. This is an earlier regional clue, not proof of his identity, children, or whether he enslaved anyone at other dates.",
    "person": "johnjosephworley"
  },
  "embree1820cases": {
    "title": "Embree estate and debt litigation, 1820–1827",
    "type": "Washington County Archives · original court-record index",
    "url": "https://wctnarchives.org/wp-content/uploads/2024/01/j1820-1829.pdf",
    "description": "The index lists James P. Carter v. Elihu Embree and Jonathan Collins v. Elihu Embree in 1820 (box 68; Collins case noted as debt); a 1827 suit names Elijah Embree as Elihu’s executor (box 91, Thomas Embree for the use of Thomas Vincent v. Elijah Embree). These records may illuminate his finances and disposition of Nancy’s family. Case documents themselves are not yet examined.",
    "person": "nancyhendry"
  },
  "carriger1844lead": {
    "title": "Carriger estate dispute, 1844 — prospective court file",
    "type": "Compiled family history citing a Tennessee Supreme Court case · lead only",
    "url": "https://www.anamericanfamilyhistory.com/Virginia%20Early%20Families/Carriger%20Family.html",
    "description": "Reports John Cariger et al. v. Christian Cariger, executor of Godfrey Carriger’s estate, with additional Humphreys plaintiffs. The original case could identify heirs, spouses and estate distributions. It has not been obtained; the reference and overlapping surnames prove neither Elizabeth or Joseph’s parentage nor Nancy’s emancipation.",
    "person": "nancyhendry"
  },
  "carriger1932hathi": {
    "title": "The Emancipator (complete) — alternate facsimile",
    "type": "HathiTrust catalog · 1932 complete reprint",
    "url": "https://catalog.hathitrust.org/Record/000527203",
    "description": "Bibliographic listing located via University of Pennsylvania’s Online Books Page. Alternate source for printed p. 48; the page itself could not yet be retrieved from HathiTrust.",
    "person": "nancyhendry"
  },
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
    "title": "Dawes card 3212 — different Amanda Jenkins",
    "type": "Official enrollment index · identity excluded",
    "url": "https://www.okhistory.org/research/dawesresults?cardgroup=by+Blood&cardnum=3212&tribe=Cherokee",
    "description": "This Cherokee-by-blood household lists Amanda Jenkins, age 30 around the time of the Dawes enrollment, alongside David E. Jenkins and children. Our Kentucky Amanda was already 29 in 1880, married to John M. Phipps. Dates and household do not match. The card does not support a Cherokee connection for this family.",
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
    "description": "Amanda’s contributed profile names Joseph and Jane Kirkpatrick; her sister Nannie’s 1916 death record now independently confirms those same parents for Nannie.",
    "person": "nannie"
  },
  "sabin1882": {
    "title": "The Sabin Family of America — Samuel and Mary’s daughter Sarah",
    "type": "Published genealogy · 1882",
    "url": "https://upload.wikimedia.org/wikipedia/commons/3/3d/The_Sabin_family_of_America_-_the_four_earliest_generations_%28IA_sabinfamilyofame00titurich%29.pdf#page=10",
    "description": "Names Sarah, born August 10, 1667, as a daughter of Samuel Sabin and Mary Billington, and gives her July 1, 1686 marriage to John Kingsly. Lists a different Sarah in the family of William Sabin.",
    "person": "sarahsabin"
  },
  "sarah1686": {
    "title": "Rehoboth marriage register — John Kingsley and Sarah Saben",
    "type": "Town vital record index · 1686",
    "url": "https://www.familysearch.org/ark:/61903/1:1:QG1V-RMTX",
    "description": "The index records their July 1, 1686 marriage in Rehoboth, Massachusetts. The register image is accessible via the index.",
    "person": "sarahsabin"
  },
  "ezra1698": {
    "title": "Ezra Kingsley — Rehoboth birth register",
    "type": "Town vital record index · 1698",
    "url": "https://www.familysearch.org/ark:/61903/1:1:FC7V-5BW",
    "description": "Born December 10, 1698 in Rehoboth, Massachusetts, to John Kingsley and Sarah. This establishes the parent-child link.",
    "person": "ezra"
  },
  "salmon1723": {
    "title": "Salmon Kingsley — Windham birth register",
    "type": "Connecticut town vital record index · 1723",
    "url": "https://www.familysearch.org/ark:/61903/1:1:QP7Z-LQM1",
    "description": "Records Salmon’s September 27, 1723 birth, father Ezra and mother Elizabeth.",
    "person": "salmon"
  },
  "salmon1743": {
    "title": "Salmon Kingsley and Lydia Burgee — Windham marriage",
    "type": "Connecticut town vital record index · 1743",
    "url": "https://www.familysearch.org/ark:/61903/1:1:QP7Z-LQ9S",
    "description": "The indexed marriage is dated January 24, 1743. Lydia’s surname appears as Burgee in the index; Burgess in other sources.",
    "person": "salmon"
  },
  "nathan1744": {
    "title": "Nathan Kingsley — Windham birth register",
    "type": "Connecticut town vital record index · 1744/45",
    "url": "https://www.familysearch.org/ark:/61903/1:1:QPSF-7TL4",
    "description": "Records Nathan’s January 23 birth, naming Salmon and Lydia. Old Style double-year dating accounts for 1744/45; county histories differ slightly.",
    "person": "nathan"
  },
  "heverly1913": {
    "title": "Pioneer and Patriot Families of Bradford County — Kingsleys",
    "type": "County history · 1913",
    "url": "https://www.seekingmyroots.com/members/files/H010539.pdf#page=108",
    "description": "Clement F. Heverly identifies Wareham as Nathan’s son, names Urania Turrell as his wife, lists Chester B. among their children and notes that Chester moved south. This supports the 1878 account, but may draw on it.",
    "person": "wareham"
  },
  "billingtonmuseum": {
    "title": "John Billington — Pilgrim Hall Museum biography",
    "type": "Museum biography",
    "url": "https://www.pilgrimhall.org/john-and-eleanor-billington/",
    "description": "The family sailed in 1620. John was not a member of the Leiden Separatist community; describes his disputes with colonial leaders, the 1630 murder trial and hanging.",
    "person": "johnbillington"
  },
  "billingtonrecords": {
    "title": "Billingtons in seventeenth-century documents — Pilgrim Hall Museum",
    "type": "Historical source excerpts",
    "url": "https://www.pilgrimhall.org/jeb-in-17th-century-documents/",
    "description": "Includes Bradford’s account of Billington’s murder trial and the opposing account by Thomas Morton, plus land, cattle and other early records.",
    "person": "johnbillington"
  },
  "billingtonamerican": {
    "title": "John Billington — The Pilgrim Migration",
    "type": "Expert genealogical biography",
    "url": "https://mayflower.americanancestors.org/john-billington-biography",
    "description": "New England Historic Genealogical Society biography, with references to Plymouth records, Bradford, and a 1650 Lincolnshire lease survey identifying Francis as John’s son.",
    "person": "johnbillington"
  },
  "broylespartition": {
    "title": "Aaron Broyles estate — petition for division of real estate",
    "type": "Original equity petition · Anderson District, 1847–48, image 403",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C34X-J9HV-5?view=fullText&lang=en",
    "description": "O. R. and John T. Broyles petition for division of Aaron’s land. The case names Cain in Tennessee as a child of Aaron and describes three tracts totaling 1,080 acres: Home 493, Gambrell/Calhoun 175, Campbell 412.",
    "person": "aaron"
  },
  "broyleshomeplat": {
    "title": "Aaron Broyles residence — 493-acre survey",
    "type": "Original survey plat · February 12, 1846, image 420",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C34X-J94Q-T?view=fullText&lang=en",
    "description": "Deputy surveyor Joseph Cox mapped the residence tract. Landmarks include the Hamburg road, Baptist meeting house, academy, streams and neighboring land. The survey provides historic boundary courses but no modern parcel identification.",
    "person": "aaron"
  },
  "broylescalhounplat": {
    "title": "Gambrell or Calhoun tract — 175-acre survey",
    "type": "Original survey plat · February 1846, image 418",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C34X-J9CY-4?view=fullText&lang=en",
    "description": "Maps the adjacent 175-acre tract with roads, neighbors and buildings, including store and dwelling labels. Identifies it as the Calhoun tract.",
    "person": "aaron"
  },
  "broylesdivision": {
    "title": "Aaron Broyles estate — allocation of land",
    "type": "Original equity order · Anderson District, image 416",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C34X-J942-V?view=fullText&lang=en",
    "description": "The home tract was valued at $2,200 and Gambrell/Calhoun tract at $650; the two were allocated to O. R. Broyles. The order discusses payments due January 1852.",
    "person": "aaron"
  },
  "broylesgambrellbond": {
    "title": "Home Place sale bond — James Madison Gambrell",
    "type": "Original bond · January 8, 1850, image 422",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C34X-J9WC-6?view=fullText&lang=en",
    "description": "O. R. Broyles, administrator, agrees to convey the late Major Aaron’s home place of about 490 acres after James Madison Gambrell pays $2,500. The bond cites Joseph Cox’s survey; final deed is still sought.",
    "person": "aaron"
  },
  "calhounroad": {
    "title": "Belton street names — historic town of Calhoun",
    "type": "Anderson County Genealogical Society local history",
    "url": "https://www.andersoncounty.scgen.org/street_names_project/municipalities/Belton%20Streets.pdf#page=1",
    "description": "Identifies Calhoun Road as the route to the former town of Calhoun, now the Shady Grove area.",
    "person": "aaron"
  },
  "shadychurch": {
    "title": "Shady Grove Baptist Church — present location",
    "type": "Saluda Baptist Association church directory",
    "url": "https://www.saludabaptist.net/church/ShadyGrove",
    "description": "The present church is at 1201 Shady Grove Road, Belton, South Carolina. It is a geographic anchor, not a proved plantation boundary.",
    "person": "aaron"
  },
  "shady1833": {
    "title": "Shady Grove Baptist (1833) — cemetery directory",
    "type": "Anderson County Genealogical Society cemetery index",
    "url": "https://www.andersoncounty.scgen.org/library/holdings.html",
    "description": "Lists Shady Grove Baptist, founded in 1833, about four miles east of Belton. Consistent with the 1846 survey’s Baptist meeting house; identity not conclusively proved.",
    "person": "aaron"
  },
  "reedcalhoun": {
    "title": "Reed family papers — Calhoun and the Broadmouth Creek settlement",
    "type": "Historical family narrative · Anderson County Genealogical Society",
    "url": "https://www.andersoncounty.scgen.org/library/family%20collections/fc-004.pdf#page=11",
    "description": "Places Jacob Pinckney Reed’s home Red Hill on Broadmouth Creek near old Shady Grove Church and describes historic Calhoun as a trading settlement. Red Hill was Reed’s home, not established as Aaron’s house.",
    "person": "aaron"
  },
  "william1880": {
    "title": "William A. Blanton in James H. and Lear’s household",
    "type": "Federal census · 1880, Magoffin County",
    "url": "https://www.familysearch.org/ark:/61903/1:1:MCZ6-JKP",
    "description": "Age nine, born in Kentucky, recorded as son of James H. and Lear with siblings. The index gives middle initial A, not B, so confirmation of his identity as William Benjamin remains needed.",
    "person": "william"
  },
  "jamescert": {
    "title": "James H. Blanton — death certificate no. 26136",
    "type": "Original Kentucky death certificate · 1919",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C9TF-LSTH-8?view=index&lang=en",
    "description": "Image 3044 identifies a widowed farmer who died September 4, 1919 in Magoffin County; father John Blanton and mother Sally Simpson. Birth given as December 25, 1844; age calculation slightly inconsistent.",
    "person": "jamesbl"
  },
  "james1850": {
    "title": "James Blanton in John N. and Sarah’s household",
    "type": "Federal census index · 1850",
    "url": "https://www.familysearch.org/ark:/61903/1:1:M658-M3Y",
    "description": "James is five, Kentucky-born; John N. Blanton is 29, Tennessee-born; Sarah is 26, Kentucky-born. Their matching ages and names corroborate James’s death certificate.",
    "person": "jamesbl"
  },
  "james1860": {
    "title": "James Blanton in John N. Blanton’s household",
    "type": "Federal census index · 1860",
    "url": "https://www.familysearch.org/ark:/61903/1:1:MZ19-6HS",
    "description": "James is fifteen, Kentucky-born; John N. is 40, Tennessee-born. A woman named Patsey is in the household instead of Sarah. The reason needs documentation.",
    "person": "jamesbl"
  },
  "williamgrave": {
    "title": "William Benjamin Blanton — cemetery index",
    "type": "Find a Grave index · 1922",
    "url": "https://www.familysearch.org/ark:/61903/1:1:QVLN-XCTT",
    "description": "An indexed memorial for William Benjamin “Willie” Blanton gives 1870–1922; full original adult death certificate still sought.",
    "person": "william"
  },
  "chesterheirs": {
    "title": "Chester Kingsley — 1846 equity conveyances naming his minor heirs",
    "type": "Original deed · November 5, 1846; recorded December 1849, pp. 48–49, image 36",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSKW-V3Z7-J?view=fullText&lang=en",
    "description": "The estate conveyances refer to a partition suit filed on behalf of Erasmus R. Kingsley, Eugene Kingsley and Frances E. Kingsley, named minor heirs at law of deceased Chester Kingsley. A 32-acre Trussell tract was partly Chester’s; George Mattison bought it. The second conveyance concerns Burrell Magee. This independently verifies Roswell Erasmus’s paternal relationship when read with the archival biography and later records.",
    "person": "roswell"
  },
  "chesterbrock": {
    "title": "Chester Kingsley estate — Brock tract conveyance",
    "type": "Original deed · November 4, 1846; recorded December 1849, pp. 46–47, image 35",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSKW-V3ZW-M?view=fullText&lang=en",
    "description": "Joshua S. Acker purchased the 281-acre Brock tract for $662, on the waters of Cherokee Creek, a tributary of the Rocky River. Names the same three minor heirs and their representative Dr. O. R. Broyles.",
    "person": "chester"
  },
  "chesterpayments": {
    "title": "Estate of Chester Kingsley — guardianship payments",
    "type": "Original equity accounts · 1848–1851, image 58",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C34X-KSRY-R?view=fullText&lang=en",
    "description": "Signed receipts by O. R. Broyles on behalf of his wards E. R., E. T. and F. E. Kingsley from the real estate of their deceased father Chester. The accounts carry a cumulative sum of $5,079.04.",
    "person": "roswell"
  },
  "chesterpayments2": {
    "title": "Estate of Chester Kingsley — guardianship payments continued",
    "type": "Original equity accounts · 1852–1855, image 129",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C34X-KS24-8?view=fullText&lang=en",
    "description": "Continuation of receipts from the real estate of Chester, father of the same three wards. The ledger closes with a cumulative total of $7,613.71. Final receipt appears dated April 20, 1855.",
    "person": "chester"
  },
  "mowry1900": {
    "title": "Supplement to the Descendants of Nathaniel Mowry (1900), pp. 4–6",
    "type": "Published historical genealogy · cites Salem church and Essex court records",
    "url": "https://www.seekingmyroots.com/members/files/G004703.pdf#page=6",
    "description": "Church baptisms name Roger and Mary Mowry; a 1700 deposition recalls Roger’s former land near Salem, identified by the author as in what is now Danvers. The author notes conflicting evidence for the exact date the family moved away; Roger died in Providence in January 1666/67.",
    "person": "rogermowry"
  },
  "mowry1685": {
    "title": "Mehitable Mowry’s 1685 land conveyance",
    "type": "Genealogical compilation citing Providence Early Records, vol. XIV, pp. 129–131 and 188",
    "url": "https://www.math.clarku.edu/~djoyce/gen/report/rr03/rr03_442.html",
    "description": "The cited June 3, 1685 deed names Roger Mowry as Mehitable’s father and identifies her previous husband Eldad Kingsley. Original deed image not yet inspected.",
    "person": "mehitable"
  },
  "mowrymigration": {
    "title": "Roger Mowry — biographical sketch",
    "type": "Historical society compilation · cites Robert Charles Anderson, The Great Migration Begins, vol. 2",
    "url": "https://flagonandtrencher.org/wp-content/uploads/2025/11/mowry-roger.pdf",
    "description": "Identifies his wife Mary Johnson and daughter Mehitable, her marriage to Eldad Kingsley, and their relatives; includes depiction of his Providence house.",
    "person": "rogermowry"
  },
  "john1665": {
    "title": "John Kingsley, born 6 May 1665 — Rehoboth vital record citation",
    "type": "Compiled genealogy citing published town record",
    "url": "https://www.werelate.org/wiki/Person:John_Kingsley_(5)",
    "description": "Cites the Rehoboth vital record of John’s birth to Eldad and Mehittabell Kingsley. Original image still sought; corroborates the published Kingsley genealogy.",
    "person": "johnk"
  },
  "mayflowerpatriots": {
    "title": "Mayflower Society — Patriots to Passengers, 2025, printed p. 255",
    "type": "Expert lineage compilation · Billington Silver Book 21:2:401 and Hopkins 6:143",
    "url": "https://themayflowersociety.org/wp-content/uploads/2025/10/Patriots-to-Passengerst-9-Oct.-2025-26-sept.pdf#page=255",
    "description": "Identifies Nathan Kingsley (DAR A065077), son of Salmon Kingsley and Lydia Burgess, with two distinct ancestral routes to John Billington and Stephen Hopkins. The pedigree is supported through Nathan; later family links still require documentation. The listed 1772 second marriage to Mary Thacher is inconsistent with local histories placing Roccelana with Nathan after the Revolution and may refer to a different Nathan; not asserted here.",
    "person": "nathan"
  },
  "sarnathan": {
    "title": "SAR Patriot Database — Nathan Kingsley P-330991",
    "type": "Lineage society research index",
    "url": "https://sarpatriots.sar.org/patriot/display/330991",
    "description": "Names Roccelana Wareham as wife and Wareham as child; records a 2010 approved lineage through Wareham. The underlying SAR application and proof documents have not been purchased or inspected. Identifies militia service and biography; the database itself is a research aid, not primary proof.",
    "person": "nathan"
  },
  "warehampension": {
    "title": "Wareham Kingsley’s sworn declaration, 3 July 1835",
    "type": "Original federal pension file R5971 · image 77 of 86",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3QHK-87MP-8B4J?view=fullText&lang=en",
    "description": "New Milford, Litchfield County, Connecticut. Wareham, aged 69 on May 7, 1835, swore that his father Nathan Kingsley was a lieutenant in the military company in which Wareham served as his attendant. Direct firsthand evidence of paternity.",
    "person": "wareham"
  },
  "warehampension2": {
    "title": "Wareham’s declaration continued",
    "type": "Original federal pension file R5971 · image 78 of 86",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3QHK-C7MP-8S4S-4?view=fullText&lang=en",
    "description": "States he was born at East Windsor, Connecticut, later moved to the Wyoming region of Pennsylvania, then to Oblong, New York, and subsequently to New Milford, Connecticut. This correlates the Pennsylvania resident with his Connecticut death and burial.",
    "person": "wareham"
  },
  "warehamwitness": {
    "title": "Affidavits of William Huyck and H. Brown, 1835",
    "type": "Original federal pension file R5971 · image 79 of 86",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3QHK-D7MP-DZSK?view=fullText&lang=en",
    "description": "Two witnesses attest that Wareham attended his father Nathan, a lieutenant serving under Captain Simon Spalding, during the Revolution; they corroborate the July 3 declaration. Some date details in automated transcription are corrupt.",
    "person": "wareham"
  },
  "warehamreview": {
    "title": "Federal pension administrator’s retrospective case summary",
    "type": "Federal pension file R5971 · later administrative correspondence",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3QHK-D7MP-DZSJ?view=fullText&lang=en",
    "description": "Summarizes Wareham’s Revolutionary service as his father’s attendant, his moves and his War of 1812 military service. Pension eligibility was refused under the 1832 law for the attendant service; he also filed a disability claim for an injury to his left hand and wrist in the later war.",
    "person": "wareham"
  },
  "warehambil": {
    "title": "Proposed compensation for Wareham Kingsley, 1842",
    "type": "27th Congress, 3rd session, Senate bill 53 · image 27",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3QHK-D7MP-DZ9T?view=fullText&lang=en",
    "description": "Senate bill reported December 28, 1842 proposing a $4 monthly pension, effective March 4, 1842. The page establishes that the legislation was proposed, not that it was finally enacted or paid.",
    "person": "wareham"
  },
  "warehamgrave1882": {
    "title": "New Milford and Bridgewater town history (1882), p. 357",
    "type": "Printed cemetery inscription",
    "url": "https://www.cga.ct.gov/hco/books/History_of_the_Towns_of_New_Milford.pdf#page=371",
    "description": "Upper Merryall burial-ground inscription places Wareham’s death on December 31, 1845, aged 80, near the graves of Nathan and Aurilla Kingsley. The age on the inscription differs slightly from his 1835 sworn birth age.",
    "person": "wareham"
  },
  "hopkins": {
    "title": "Mayflower Society — The Hopkins Family",
    "type": "Official society passenger profile",
    "url": "https://themayflowersociety.org/passenger-profile/passenger-profiles/the-hopkins-family/",
    "description": "Identifies Stephen Hopkins, daughter Constance, their 1620 voyage, his earlier Bermuda shipwreck and Virginia experience, Constance’s marriage to Nicholas Snow and their son Mark. Stephen’s baptism in Upper Clatford and Constance’s baptism in Hursley are recorded.",
    "person": "stephenhopkins"
  },
  "hopkins3": {
    "title": "Pilgrim Hopkins Heritage Society — generation 3",
    "type": "Expert family genealogy",
    "url": "https://pilgrimhopkins.com/heritage-lineage-descendants-third-generation/",
    "description": "Mark Snow, son of Constance Hopkins, born 1628, married Jane Prence, daughter of Thomas Prence and Mary Collier. Lists their child Nicholas Snow.",
    "person": "marksnow"
  },
  "hopkins4": {
    "title": "Pilgrim Hopkins Heritage Society — generation 4",
    "type": "Expert family genealogy",
    "url": "https://pilgrimhopkins.com/heritage-lineage-descendants-fourth-generation/",
    "description": "Nicholas Snow, born 6 December 1663 at Eastham, married Lydia Shaw on 4 April 1689; daughter Thankful belongs to this family.",
    "person": "nicholassnowjr"
  },
  "hopkins5": {
    "title": "Pilgrim Hopkins Heritage Society — generation 5",
    "type": "Expert family genealogy",
    "url": "https://pilgrimhopkins.com/heritage-lineage-descendants-fifth-generation-01/",
    "description": "Thankful Snow, daughter of Nicholas and Lydia, married Joseph Burgess in 1723. Their children include Lydia Burges, wife of Salmon Kingsley.",
    "person": "thankfulsnow"
  },
  "folgerhopkins": {
    "title": "Folger Shakespeare Library — Stephen Hopkins and Stephano",
    "type": "Historical discussion · qualified literary hypothesis",
    "url": "https://www.folger.edu/podcasts/shakespeare-unlimited/stephen-hopkins-stephano-buckley/",
    "description": "Discusses the theory that Hopkins and the Sea Venture wreck influenced Shakespeare’s The Tempest. It is a scholarly hypothesis rather than a proven identification.",
    "person": "stephenhopkins"
  },
  "blanton1922": {
    "title": "Big Sandy News, December 15, 1922 — Paul Herron case",
    "type": "Historical local newspaper transcription",
    "url": "https://lckghs.com/index.php/en/obituaries/2-uncategorised/371-obit-1922",
    "description": "Reports William Blanton’s July death, Paul Herron’s acquittal, Harrison Blanton’s killing of Herron on December 9, and arrests of brothers Warnie and Erna on accessory allegations. It does not establish their convictions. Names, familial relationships, and locations correlate with the Blanton family.",
    "person": "warnie"
  },
  "blanton1922scan": {
    "title": "Yorkville Enquirer, December 12, 1922, p. 4",
    "type": "Original digitized historical newspaper",
    "url": "https://historicnewspapers.sc.edu/lccn/sn84026925/1922-12-12/ed-1/seq-4/",
    "description": "Reports the Grayson killing and July 15 death of William Blanton at Wilson Creek; spells deputy Warnie’s name as Warner. The accounts disagree on some details but agree about the verdict and subsequent death.",
    "person": "william"
  },
  "blanton1960": {
    "title": "State v. Blanton, 111 Ohio App. 111 (1960), 170 N.E.2d 754",
    "type": "Published judicial opinion · identity very strongly supported",
    "url": "https://openjurist.org/111/ohioapp/111/state-v-blanton",
    "description": "Ohio appellate opinion affirms a first-degree manslaughter conviction in the 1958 death of William Kenneth Hall. The defendant was Warnie Blanton, age 59, formerly an Ashland police officer, living in Phoenix and father of eight. These details match the family and 1966 Arizona Republic death-notice index. The actual time served and prison records remain unknown.",
    "person": "warnie"
  },
  "utclosure": {
    "title": "UT Special Collections research services — access schedule",
    "type": "Official archival access notice",
    "url": "https://lib.utk.edu/services/special-collections-research-services",
    "description": "Due to collection relocation, most reference and copying services are unavailable through 2026. Full manuscript access is scheduled for January 19, 2027. Requests require a research account.",
    "person": "roswell"
  },
  "utcopy": {
    "title": "UT Special Collections reproduction services",
    "type": "Official archive reproduction terms and pricing",
    "url": "https://lib.utk.edu/services/reproduction-services",
    "description": "Lists $10 processing plus $3 per page for low-resolution scans or $10 per page for high-resolution scans; quote and availability must be confirmed. Archive asks users to determine copyright and credit the collection.",
    "person": "roswell"
  },
  "tslaorder": {
    "title": "Tennessee State Library & Archives — military record request form SS-2236",
    "type": "Official order form",
    "url": "https://sos-prod.tnsosgovfiles.com/s3fs-public/document/ss-2236.pdf",
    "description": "Lists Confederate widow pension copies at $10 for non-Tennessee residents; applicant name and pension number required. Request a separate confirmation on transcription and image publication.",
    "person": "nannie"
  },
  "amanda1880": {
    "title": "1880 census — Amanda Phipps",
    "type": "Original census image; indexed fields",
    "url": "https://www.familysearch.org/ark:/61903/3:1:33SQ-GYBM-9BCT?view=index&personArk=%2Fark%3A%2F61903%2F1%3A1%3AMCZ6-XBP&action=view&cc=1417683&lang=en",
    "description": "Amanda Phipps, 29, wife of John, has a recorded birthplace of Kentucky, father born Virginia, mother born Kentucky. Recorded as white. The couple’s infant Inna appears in the same household. Census racial classifications are not proof of the absence of distant Native ancestry.",
    "person": "amanda"
  },
  "amanda1860": {
    "title": "1860 census — Samuel and America Jenkins household",
    "type": "Original census image · Morgan County",
    "url": "https://www.familysearch.org/ark:/61903/3:1:33SQ-GB9J-9VH7?view=index&personArk=%2Fark%3A%2F61903%2F1%3A1%3AMZBX-BYP&action=view&cc=1473181&lang=en",
    "description": "July 23, 1860, District 1, West Liberty post office, p. 89: Samuel Jenkins, 37, farmer born Virginia; America Jenkins, 33, born Kentucky; Amanda S. Jenkins, 7, born Kentucky; Maranda S., Benjamin F., William and Pietta Whitt also in household. The 1860 census does not specify family relationships. Amanda’s name, middle initial, age and parental birthplaces are consistent with John Phipps’s later wife.",
    "person": "amanda"
  },
  "amanda1874": {
    "title": "1874 birth record — Phipps daughter",
    "type": "Indexed historical birth registration",
    "url": "https://www.familysearch.org/ark:/61903/1:1:FWKV-JX6",
    "description": "January 1, 1874, Elliott County, Kentucky: indexed birth entry for Lillian Phipps identifies father John M. Phipps and mother Amanda S. Jenkins. The index also gives a January 1874 death; the original register must be checked to resolve that and spelling differences.",
    "person": "amanda"
  },
  "amanda1875": {
    "title": "1875 birth record — Mollie Phipps",
    "type": "Indexed historical birth registration",
    "url": "https://www.familysearch.org/ark:/61903/1:1:FWNZ-2FN",
    "description": "June 5, 1875, Elliott County, Kentucky: Mollie Phipps’s indexed birth names John M. Phipps and Amanda S. Jenkins as parents. Independently corroborates the maternal maiden name and middle initial.",
    "person": "amanda"
  },
  "maretta1915": {
    "title": "1915 death certificate — Loretta (Maretta) Tackett",
    "type": "Original Kentucky death certificate · no. 27831",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C9TF-GS7K-V?view=index&personArk=%2Fark%3A%2F61903%2F1%3A1%3ANSSL-WRQ&action=view&cc=1417491&lang=en",
    "description": "The original certificate names John M. Phipps and Amanda Jenkins as parents, both recorded as born Kentucky. Loretta Tackett, apparently the Maretta in the 1880 family, was born January 16, 1876 and died November 1, 1915 in Magoffin County. Cause recorded as childbirth; occupation housewife.",
    "person": "amanda"
  },
  "deewhite1948": {
    "title": "1948 death index — Dee White Phipps",
    "type": "Indexed Ohio death record",
    "url": "https://www.familysearch.org/ark:/61903/1:1:X6K6-NB2",
    "description": "This son’s Ohio death index records birth in Morgan County, Kentucky and mother Amanda Jenkins. Original image still to be checked.",
    "person": "john"
  },
  "amandatree": {
    "title": "Amanda Jenkins — proposed parents",
    "type": "Contributed family tree · research lead",
    "url": "https://www.familysearch.org/en/tree/person/details/GNT9-MVQ",
    "description": "Shared genealogy proposes Samuel Henry Jenkins and America V. Adkins and reports Amanda died in 1886. Their 1848 original marriage and the three census household records independently substantiate their names, but Amanda’s reported death year needs an original. The May 31 marriage date previously shown in the tree conflicts with the original certification of August 31.",
    "person": "amanda"
  },
  "guionmiller": {
    "title": "Guion Miller Eastern Cherokee applications",
    "type": "National Archives · research pathway",
    "url": "https://www.archives.gov/research/native-americans/rolls/guion-miller-rolls",
    "description": "Digitized applications, including unsuccessful claims, can document family histories and sometimes Indigenous names. These are distinct from Dawes enrollment. Search the children and relatives of Amanda as well as Jenkins, Adkins, Phipps and Blanton. No matching application established yet.",
    "person": "amanda"
  },
  "johnva": {
    "title": "John M. Phipps — Veterans Administration master index card",
    "type": "Original federal military/pension index card",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C3MS-43QF-5?view=index&personArk=%2Fark%3A%2F61903%2F1%3A1%3A7BLH-ZRZM&action=view&cc=2968245&lang=en",
    "description": "Private, Co. D, 45th Kentucky Infantry; McCombs, Kentucky; birth January 15, 1835, died April 7, 1907; enrollment September 2, 1863, discharge December 24, 1864. Pension identifiers XC 2678543 and WC 646831 appear on the card. These identifiers may help NARA locate the consolidated file.",
    "person": "john"
  },
  "john1890": {
    "title": "1890 veterans census — John M. Phipps",
    "type": "Historical veterans schedule",
    "url": "https://www.familysearch.org/ark:/61903/3:1:939V-55Z4-F?view=index&personArk=%2Fark%3A%2F61903%2F1%3A1%3AK8S6-H3H&action=view&cc=1877095&lang=en",
    "description": "Elk Fork, Morgan County: Private John M. Phipps, Company D, 45th Kentucky Infantry. Corroborates the Union service of the Kentucky ancestor.",
    "person": "john"
  },
  "williamjr1922": {
    "title": "1922 death certificate — William Blanton, age 15",
    "type": "Original Kentucky death certificate · no. 21433",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C9TF-V9RJ-P?cc=1417491&lang=en",
    "description": "Grayson, Carter County: a 15-year-old William Blanton died October 9, 1922 of typhoid fever. Parents recorded as William Blanton and Ennis Phiffs. Informant Warnie Blanton; burial listed as Hunnewell. This is the younger William, not the adult father who died in July.",
    "person": "warnie"
  },
  "ctprobateindex": {
    "title": "Connecticut probate index — Kingsley surname cards",
    "type": "Original archival index · negative search",
    "url": "https://www.familysearch.org/en/records/images/search-results?imageGroupNumbers=7626847",
    "description": "Statewide probate index film 007626847 (3,855 images) has alphabetized Kingsley cards. Manual inspection of the sequence at images 1958–1963 showed Thomas J., Timothy, Walter G., Willet W., and William L.; no Wareham card occurs between Walter and Willet. Exact-name full-text searches yielded no result. It does not prove there was no estate or other record; variant names, other jurisdictions and unindexed records remain possible.",
    "person": "wareham"
  },
  "ctprobatemilford": {
    "title": "New Milford probate files — Kingsley surname range",
    "type": "Archival collection · research pathway",
    "url": "https://www.familysearch.org/en/records/images/search-results?imageGroupNumbers=7628919",
    "description": "New Milford probate file series, DGS 007628919, surnames Keeler through Loveridge, 1787–1880. Next search includes probate packets and local land or church records, as well as deeds in Pennsylvania where Wareham lived in the 1790s. No direct Chester relationship has been located here.",
    "person": "chester"
  },
  "jenkinsmarriage1848": {
    "title": "1848 marriage register — Samuel H. Jenkins and America Adkins",
    "type": "Original Morgan County marriage register · p. 92, image 80",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C91S-FQVF-B?view=index&personArk=%2Fark%3A%2F61903%2F1%3A1%3AQ2D4-262C&action=view&cc=1804888&lang=en",
    "description": "The handwritten register names Samuel H. Jenkins and America Adkins. The officiant certifies the marriage on August 31, 1848. The left-hand column appears to record an August 5 license or fee entry. This explains the competing August 5 index; May 31 in the contributed tree is not supported by this original.",
    "person": "samueljenkins"
  },
  "jenkins1850": {
    "title": "1850 census — Jenkins and Adkins neighbors",
    "type": "Original census · Morgan County, p. 275, image 316",
    "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-68DS-STG?view=index&personArk=%2Fark%3A%2F61903%2F1%3A1%3AM65F-1F6&action=view&lang=en",
    "description": "September 8, 1850: Samuel H. Jenkins, 23, farmer with real estate valued at $300, and America, 21, are household 696. Household 697, immediately following, is John M. Adkins, 44, Virginia-born farmer with $1,500 real estate, and Sarah, 43, Kentucky-born, with younger household members. Samuel is oddly recorded as Kentucky-born here, unlike later censuses. Neighboring Adkins households and an older woman Olivia (name reading approximate), 70, suggest further research. The enumeration does not explicitly state kinship.",
    "person": "americajenkins"
  },
  "jenkins1870": {
    "title": "1870 census — Amanda Jenkins at age 19",
    "type": "Original census · Elliott County, p. 28, image 38",
    "url": "https://www.familysearch.org/ark:/61903/3:1:S3HY-6953-3QC?view=index&personArk=%2Fark%3A%2F61903%2F1%3A1%3AMX7B-1Y1&action=view&cc=1438024&lang=en",
    "description": "Samuel Jenkins, 47, Virginia-born farmer with $600 real estate and $200 personal estate; apparent wife indexed as Emerine, 40; Amanda, 19, keeping house; Maranda S., 17; Benjamin, 14, farm work; Julia, 9; Elizabeth, 8; John, 5; Jane, 2. All younger household members and apparent wife born Kentucky; all recorded white. The matching sibling names across 1860 and 1870, and Amanda’s 19 and 29 ages in 1870/1880, strongly support the identification.",
    "person": "amanda"
  },
  "jenkins1880": {
    "title": "1880 census — Samuel H. and America V. Jenkins",
    "type": "Indexed census",
    "url": "https://www.familysearch.org/ark:/61903/1:1:MCCX-9RN",
    "description": "Samuel H., 58, Virginia-born farmer, reports father born North Carolina, mother Virginia; America V., 53, Kentucky-born wife, both parents born Kentucky. Children include Julia, John L. and Penola. Both spouses recorded as white. This matches the earlier couple and helps distinguish same-name families.",
    "person": "samueljenkins"
  },
  "johnjenkins1928": {
    "title": "1928 death certificate — John Jinkins",
    "type": "Original Kentucky death certificate · no. 26053",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C9TF-D93Z-L?view=index&personArk=%2Fark%3A%2F61903%2F1%3A1%3ANS99-Z16&action=view&cc=1417491&lang=en",
    "description": "Morgan County, died April 17, 1928, age 63; postmaster (handwritten occupation; exact wording uncertain); parents Samuel Jinkins, born Virginia, and America Adkins, born Elliott County, Kentucky per informant. Wife Nancy M. Jinkins. Cause recorded as liver trouble. His age and parents match John in the 1870 household and John L. in 1880.",
    "person": "americajenkins"
  },
  "johnadkins1823": {
    "title": "1823 Pike County marriage return — John and Sary Adkins",
    "type": "Original marriage record · image 45",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3QSQ-G9S7-7WFH?view=index&personArk=%2Fark%3A%2F61903%2F1%3A1%3AFWBM-SVW&action=view&cc=1674849&lang=en",
    "description": "A Pike County marriage return states that John Adkins and Sary Adkins were married August 14, 1823. Both surnames are Adkins. The record matches the proposed couple by names and timing; it does not identify their daughter America.",
    "person": "johnmadkins"
  },
  "johnadkinstree": {
    "title": "John Morgan Adkins — compiled family research",
    "type": "Secondary genealogy · research lead",
    "url": "https://adkinsmetcalffamily.wordpress.com/2009/01/19/john-morgan-adkins-1806-1865/",
    "description": "This family history lists America V. Adkins as the daughter of John Morgan Adkins and Sarah Adkins. Gives John’s parents as Thomas Adkins and Olivia Morgan; death February 1865, second marriage in 1853. These are leads; verify relationships with estate, deed and other contemporary records. The location for the 1823 marriage is misstated in this account; original record is Pike County.",
    "person": "johnmadkins"
  },
  "henryjenkinslead": {
    "title": "Samuel Henry Jenkins — earlier ancestry hypothesis",
    "type": "Contributed tree · unproved",
    "url": "https://www.familysearch.org/en/tree/person/details/KCZJ-Z9V",
    "description": "Shared genealogy proposes Henry B. Jenkins Jr. and Sarah “Sally” Peters as Samuel’s parents. His 1880 census states his father was born North Carolina and mother Virginia; an original record connecting Samuel to these proposed parents has not been located. Do not rely on unrelated Virginia Samuel Jenkins census records.",
    "person": "samueljenkins"
  },
  "luzernegrantor46": {
    "title": "Luzerne County grantor deed index, Kingsley entries (1780–1907)",
    "type": "Original county index · land research",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSX1-6QST-F?cat=228810&view=explore&lang=en&groupId=TH-909-67483-106709-63",
    "description": "Digital film 008036867, image 250, printed page 46. Lists early Nathan Kingsley conveyances recorded in the 1790s and 1800s; several identify Springfield, a valuable lead for original deeds. Chester and Wareham were not seen on this page. This is a grantor index only, not a complete search of all property or probate records. Identity of each Nathan must be checked against the deeds.",
    "person": "nathan"
  },
  "luzernedeedcatalog": {
    "title": "Luzerne County deeds and indexes, 1780–1907",
    "type": "Archive finding aid",
    "url": "https://www.familysearch.org/en/search/catalog/228810",
    "description": "Catalog of Luzerne County deeds and indexes; grantor I–L film 008036867, grantee K–L film 008085805. Identify early Kingsley transactions, then inspect original deeds for relatives and geographic descriptions, including land later transferred to Bradford County.",
    "person": "chester"
  },
  "darcriteria": {
    "title": "DAR membership and proof requirements",
    "type": "Official lineage society guidance",
    "url": "https://www.dar.org/discover/become-member/how-join",
    "description": "Women 18 and older may apply on the basis of documented biological descent from a qualifying Revolutionary patriot. Vital events, parent-child relationships and service require evidence; membership is not automatic.",
    "person": "nathan"
  },
  "darchapterkingsley": {
    "title": "Ponte Vedra DAR chapter — recognized patriot ancestors",
    "type": "DAR chapter listing",
    "url": "https://darpontevedra.org/our-chapter/our-patriots/",
    "description": "The chapter names Nathan Kingsley (lieutenant) and Salmon Kingsley Sr. (soldier and patriotic service) under Connecticut. The Mayflower Society compilation supplies their DAR ancestor numbers. The DAR live application database returned HTTP 522 on December 18, 2026, so the particular approved lines remain to be inspected.",
    "person": "nathan"
  },
  "darnathan70498": {
    "title": "Nathan Kingsley — published DAR lineage reference",
    "type": "Ohio History Connection patriot register, updated 2024",
    "url": "https://www.ohiohistory.org/wp-content/uploads/2025/06/Revolutionary-War-Patriots-Buried-in-Ohio_opt.pdf#page=1247",
    "description": "Identifies Nathan Kingsley, born Connecticut c. 1743, died 1822 Chillicothe, Ohio, husband of Roccelan Wareham, as a lieutenant. Cites DAR national membership number 70498, Lineage Book vol. 71, pp. 180–181. Original application and its branch have not been examined.",
    "person": "nathan"
  },
  "dargrs": {
    "title": "DAR Genealogical Research System",
    "type": "Official research portal and guidance",
    "url": "https://www.dar.org/research/genealogy-resources/using-genealogical-research-system-grs",
    "description": "Search ancestor A065077 for Nathan and A065211 for Salmon Sr.; then use the descendants search for Chester, Roswell, or a proven collateral line. DAR applications and their supporting documents can help, but old approvals are not a guarantee for a new applicant.",
    "person": "nathan"
  },
  "nashmetts": {
    "title": "Metts family history — Nash family and Revolutionary records",
    "type": "Compiled genealogy citing original records and Bible",
    "url": "https://www.thebrownlows.com/PDF/Metts%20Family%20in%20America.pdf#page=64",
    "description": "Printed pp. 57–59: cites Abner Nash’s Bible for his sister Lusinda’s 10 August 1790 birth, and an 1876 Nash genealogy for her marriage to Major Cain Broyles. Reproduces military record cards attributed to John and discusses an approved DAR line through John’s son Reuben. The text is inconsistent about the second regiment, and the modern DAR patriot entry has not yet been verified. Reports 1783 and 1790 slaveholding and transcribes the 1794 will.",
    "person": "johnnash"
  },
  "nashwill1794": {
    "title": "John Nash’s signed last will — October 20, 1794",
    "type": "Original Abbeville County probate packet · box 70, package 1720, image 85",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C9YY-T41Z?view=fullText&searchForm=advanced&lang=en",
    "description": "Visually examined signed will in film 007705265. Names wife Polly Harrison, four sons Reuben, Abner, Ezekiel and Nimrod, and five daughters including Lusinda. He left his estate to Polly during her life or widowhood with provisions for the children afterward. His three younger sons were to divide his home tract (appears to read 401 acres). Remaining estate to all nine children. Original confirms father–daughter relationship for Lusinda; identification with Cain’s wife is supported by the Nash family history.",
    "person": "johnnash"
  },
  "nashinventory1795": {
    "title": "John Nash estate inventory — July 1795",
    "type": "Original Abbeville County probate packet · box 70, package 1720, image 86",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C9YY-T4YJ?view=fullText&searchForm=advanced&lang=en",
    "description": "Visually examined inventory. The first four entries identify enslaved Edmond (30), a woman whose name appears to read Palliss (age appears 20), Carroline (21), and Hannah (14). They were listed among property with monetary appraisals. Spellings and one age are provisional paleographic readings. The inventory is dated July 1795; their lives and subsequent disposition are unknown.",
    "person": "johnnash"
  },
  "nashappraise1795": {
    "title": "John Nash estate — warrant to appraise",
    "type": "Original Abbeville County probate packet · image 89",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C9YY-T4TB?view=fullText&searchForm=advanced&lang=en",
    "description": "Names Polly Harrison Nash executrix and Reuben and Abner Nash executors; authorizes five freeholders, including Nicholas Long, to appraise the estate. The 1795 date and identities are independently corroborated by the probate packet.",
    "person": "marylong"
  },
  "longhistory": {
    "title": "Long family genealogy — Reuben Long and Polly Harrison",
    "type": "Compiled genealogy · printed p. 14",
    "url": "https://publiclibrary.cc/digitalcollections/files/original/12/13647/Longs-Davises-Thompsons-Cratins-and-Slatons.pdf#page=32",
    "description": "Names Mary Harrison as wife of Reuben Long and Polly Harrison Long as daughter married to John Nash; cites DAR national member 154379 and supporting source for straw supplied to the Culpeper Battalion. The original record should be obtained before application.",
    "person": "reubenlong"
  },
  "longwillabstract": {
    "title": "Reuben Long’s 1791 will — published abstract reference",
    "type": "Secondary abstract reference · primary still needed",
    "url": "https://www.werelate.org/wiki/Person%3AReuben_Long_%284%29",
    "description": "Cites 1900 Genealogical and Historical Notes on Culpeper County, Virginia, part 2 p. 52, for a will dated 29 Dec. 1791 and proved 18 June 1792 naming wife Mary and daughter Polly married to John Nash. Verify original; do not confuse this older Culpeper planter with a younger same-named Continental officer.",
    "person": "reubenlong"
  },
  "broylesdescendant1993": {
    "title": "1993 Old Pendleton Genealogical Society newsletter — Kingsley/Broyles inquiry",
    "type": "Published family testimony · secondary",
    "url": "https://www.oldpendleton.scgen.org/newsletters/1993/1993-05.pdf#page=2",
    "description": "A descendant of Chester Kingsley and Emeline identified Emeline as Major Cain Broyles’s daughter. This is useful independent family testimony, though not a contemporary parentage record.",
    "person": "emeline"
  },
  "cainlucindahistory": {
    "title": "Cain and Lucinda Broyles — household chronology",
    "type": "Compiled census and cemetery research",
    "url": "https://greenpickup.us/getperson.php?personID=I254&tree=Pickel_Bartlett",
    "description": "Lists Frances Emeline as a daughter and reconstructs Cain’s early census household. The 1860 census places Cain in Varnells Station, Whitfield County, Georgia, suggesting Georgia probate records as an additional avenue.",
    "person": "cain"
  },
  "dusslingenarchion": {
    "title": "Dußlingen parish register — mixed volume 1608–1748",
    "type": "Original register catalog (images require access)",
    "url": "https://www.archion.de/en/alle-archive/baden-wuerttemberg/evangelisches-archiv-baden-und-wuerttemberg-wuerttemberg/dekanat-tuebingen/dusslingen/104277",
    "description": "Official Protestant church archive catalog. Volume 1 contains marriages 1639–1748, baptisms 1638–1712 plus earlier retrospective entries 1608–1655, and burials 1638–1748. Covers the reported Martin/Anna marriage, Conrad birth and death, Johannes baptism, and the 1703 marriage notice. Images have not been viewed independently; Archion requires access. Specialist genealogy cites FamilySearch film 1457448.",
    "person": "martin"
  },
  "otisheimarchion": {
    "title": "Ötisheim parish register — mixed volume 1691–1733",
    "type": "Original register catalog (images require access)",
    "url": "https://www.archion.de/en/alle-archive/baden-wuerttemberg/evangelisches-archiv-baden-und-wuerttemberg-wuerttemberg/dekanat-muehlacker/oetisheim/85857",
    "description": "Official church archive catalog identifies volume 1, covering the reported 1703 marriage and child baptisms 1705–1716. Specialist genealogy cites FamilySearch film 1184989. The images have not yet been independently read.",
    "person": "johannes"
  },
  "germannanote70": {
    "title": "Historic Germanna — research on the Breyel family in two German villages",
    "type": "Specialist research summary of German parish records",
    "url": "https://germanna.org/wp-content/uploads/history/note0070.html",
    "description": "Summarizes Stephen H. Broyles’s 1991 study: reported baptism of Johannes 1 May 1679, marriage to Ursula Ruop 6 Nov 1703 also noted in Dußlingen, twin baptism of Hans Jacob and Conrad 26 Mar 1705, and last documented German baptism (Maria Elisabetha, 5 Jul 1716). The cross-parish marriage notice provides key identity evidence.",
    "person": "johannes"
  },
  "germannahistory": {
    "title": "Historic Germanna — history of the German colonies in Virginia",
    "type": "Historical institution",
    "url": "https://germanna.org/about/history/",
    "description": "Provides historical context for the two Germanna colonies, including the 1717 migration from southwestern Germany. Arrival date and voyage particulars are not fully settled.",
    "person": "johannes"
  },
  "eldadwill1679": {
    "title": "Eldad Kingsley’s 1679 will and inventory",
    "type": "Primary record · manuscript inspected",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3QS7-997D-V3DL?cc=2018320",
    "description": "Plymouth Colony probate, vol. 4, part 1, pp. 42–43, film image 500. Eldad’s will names wife Mehitable, son John (not of age), other sons and daughters. He leaves land and housing to his wife, with remainder to John; he mentions property received from his father. John Myles witnessed the will. The manuscript was inspected directly; summary is a working reading, not a complete transcription.",
    "person": "eldad"
  },
  "johnwill1677": {
    "title": "John Kingsley’s 1677 will",
    "type": "Primary record · manuscript inspected",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3QSQ-G97D-V3L9?cc=2018320",
    "description": "Plymouth Colony probate, vol. 4, part 1, p. 4, film image 479. Written in Rehoboth, John’s will names wife Mary and son Eldad, naming Eldad executor after Mary’s death. John provides for his wife during her life and discusses what should happen to his property. The original manuscript was inspected; no scan is republished here.",
    "person": "johnkimmigrant"
  },
  "swanseabaptist": {
    "title": "First Baptist Church, Swansea — historic registration",
    "type": "National Register nomination",
    "url": "https://npgallery.nps.gov/GetAsset/b5ef3fb3-93fb-43ae-b11d-a8933ec4393b#page=5",
    "description": "National Park Service historic church documentation identifies Eldad Kingsley among the seven original members of the church founded in 1663 by John Myles.",
    "person": "eldad"
  },
  "baptist1667": {
    "title": "Plymouth court order concerning Baptist worship, 1667",
    "type": "Published court record transcript",
    "url": "https://biblicalstudies.org.uk/pdf/bq/05-8_382.pdf#page=2",
    "description": "The July 2, 1667 proceedings name Governor Thomas Prence and assistants. Myles and Brown were each fined £5; Tanner also received a fine. Everyone concerned was ordered to stop the meetings in Rehoboth. The church moved to Swansea. Eldad’s individual fine is not documented in this order.",
    "person": "eldad"
  },
  "dorchester1636": {
    "title": "Dorchester church covenant, 1636",
    "type": "Historical register transcript",
    "url": "https://www.dorchesteratheneum.org/wp-content/uploads/2024/10/PDF1207-Dorchester-Old-North-Burying-Ground-Inscriptions-from-the-Old-Burial-Ground-Dorchester-in-The-New-England-Historical-and-Genealogical-Register.pdf#page=2",
    "description": "John Kingsley appears among seven original signatories of the Dorchester church covenant associated with minister Richard Mather in 1636.",
    "person": "johnkimmigrant"
  },
  "johnletter1676": {
    "title": "John Kingsley’s appeal for food, 1676",
    "type": "Historical publication · facsimile and transcript",
    "url": "https://ldsgenealogy.com/books/earlyrehobothdoc03bowe.pdf#page=38",
    "description": "Richard LeBaron Bowen, Early Rehoboth, vol. 3, pp. 20–22, prints the letter and reproduces the manuscript. Kingsley describes hunger, displacement, illness and the loss of property during King Philip’s War, condemns colonists who exploit shortages, and appeals to Connecticut for food relief. His use of dehumanizing religious language about Indigenous people is also evidence of colonial attitudes.",
    "person": "johnkimmigrant"
  },
  "connecticutrelief": {
    "title": "Connecticut response to Rehoboth’s distress, 1676",
    "type": "Published historical records",
    "url": "https://ldsgenealogy.com/books/earlyrehobothdoc03bowe.pdf#page=41",
    "description": "Connecticut authorities issued an appeal to towns to assist the distressed settlements in May 1676. This establishes a public relief response; it does not establish how much food John personally received.",
    "person": "johnkimmigrant"
  },
  "kingsleyhouse": {
    "title": "Kingsley House, Rehoboth",
    "type": "National Register of Historic Places",
    "url": "https://npgallery.nps.gov/AssetDetail/NRIS/83000688",
    "description": "Historic house at 96 Davis Street, Rehoboth, Massachusetts. The registration associates the property with John and Eldad, and dates the surviving early house approximately to the late seventeenth century. Private property; no access implied.",
    "person": "johnkimmigrant"
  },
  "kingsleyhousenom": {
    "title": "Kingsley House nomination — family and rebuilding",
    "type": "Historic property documentation",
    "url": "https://s3-us-west-2.amazonaws.com/gohistoric-docs/065.pdf#page=2",
    "description": "The nomination describes John’s rebuilding after the destruction of his earlier house during King Philip’s War and the transfer of property through Eldad. The building date is approximate, not an exact verified construction day.",
    "person": "eldad"
  },
  "janeprenceparents": {
    "title": "Hopkins descendant lineage, third generation",
    "type": "Lineage society reference",
    "url": "https://pilgrimhopkins.com/heritage-lineage-descendants-third-generation/",
    "description": "The lineage identifies Jane Prence’s parents as Thomas Prence and Mary Collier, her husband as Mark Snow and their son Nicholas. The downstream family connection remains subject to the Chester–Wareham identification.",
    "person": "janeprence"
  },
  "prenceodnb": {
    "title": "Thomas Prence — Oxford Dictionary of National Biography",
    "type": "Scholarly biographical reference",
    "url": "https://academic.oup.com/oxford-dictionary-of-national-biography/reference/63486/reference-article-abstract/581797268",
    "description": "Jenny Hale Pulsipher identifies Prence as son of a Lechlade carriage maker, a 1621 Fortune immigrant, and one of the undertakers with exclusive colonial rights to trade with Indigenous peoples. He was an assistant or governor from 1632 to his death in 1673.",
    "person": "thomasprence"
  },
  "prencequakers": {
    "title": "Plymouth Colony: Quaker persecution",
    "type": "National Park Service historical study",
    "url": "https://www.govinfo.gov/content/pkg/GOVPUB-I29-PURL-gpo235837/pdf/GOVPUB-I29-PURL-gpo235837.pdf#page=76",
    "description": "Documents restrictions, punishments, and property consequences imposed on Quakers in Plymouth Colony and royal intervention in 1661. The governor’s administration enforced these discriminatory policies.",
    "person": "thomasprence"
  },
  "collier1658": {
    "title": "Plymouth Court of Assistants, 1658",
    "type": "Published primary court records",
    "url": "https://sail1620.starchapter.com/images/downloads/Early_Records_of_Plymouth_Colony_and_Massachusetts_Bay/records_of_the_colony_of_new_plymouth_in_new_england_vols._3___4___new_plymouth_colony__1855_.pdf#page=161",
    "description": "William Collier was listed as a court assistant on August 4, 1658 when fines relating to Quaker gatherings were ordered. This is institutional participation, not evidence he personally administered a punishment.",
    "person": "williamcollier"
  },
  "collier1658dec": {
    "title": "Plymouth Court of Assistants, December 1658",
    "type": "Published primary court records",
    "url": "https://sail1620.starchapter.com/images/downloads/Early_Records_of_Plymouth_Colony_and_Massachusetts_Bay/records_of_the_colony_of_new_plymouth_in_new_england_vols._3___4___new_plymouth_colony__1855_.pdf#page=168",
    "description": "Court orders of 1658 document punitive responses to Quakers, including an order involving Quakers arriving by sea. Collier is listed among the assistants at the December 3 sitting.",
    "person": "williamcollier"
  },
  "marycolliereng": {
    "title": "Mary Collier — Southwark parish and marriage research",
    "type": "Compiled genealogy citing records",
    "url": "https://aleph0.clarku.edu/~djoyce/gen/report/rr01/rr01_455.html",
    "description": "Cites Mary’s baptism at St. Olave, Southwark, 18 February 1612, her marriage to Prence in 1635, and her father William Collier. Parish scan not independently inspected.",
    "person": "marycollier"
  },
  "colliermerchant": {
    "title": "William Collier and Jane Clark — English origins",
    "type": "Compiled research citing English records",
    "url": "https://www.gdcooke.org/ss/org2-o/p10805.htm",
    "description": "Cites London grocers’ guild records, marriage at St. Olave, Southwark in 1611, and Great Migration research on Collier as merchant and magistrate. English register and guild images still need independent inspection.",
    "person": "williamcollier"
  },
  "awashonks1671": {
    "title": "Awashonks’s 1671 letter to Governor Prence",
    "type": "Primary-source teaching edition · Massachusetts Historical Society",
    "url": "https://www.historysource.org/history-source-sets/dawnland-war",
    "description": "The Sakonnet Wampanoag leader Awashonks addressed Prence to assert authority over her own community and negotiate the limits of Plymouth’s jurisdiction. The museum places the letter in the context of coercive colonial treaties and subsequent war.",
    "person": "thomasprence"
  },
  "plymouthgovernance": {
    "title": "Plymouth leadership and colonial government",
    "type": "Pilgrim Hall Museum",
    "url": "https://www.pilgrimhall.org/leadership-governance-in-plymouth-colony/",
    "description": "Historical overview of colonial governance, including worsening relations with Indigenous communities and land pressures during Prence’s tenure.",
    "person": "thomasprence"
  },
  "wabanaki": {
    "title": "Wabanaki history and colonial trade",
    "type": "National Park Service historical resource",
    "url": "https://www.nps.gov/parkhistory/online_books/acad/wabanaki_peoples_vol1.pdf#page=152",
    "description": "Provides context for the Kennebec River trading system and Wabanaki communities who negotiated with European traders. It is not evidence of a particular personal act of mistreatment by Prence.",
    "person": "thomasprence"
  },
  "hopkinsindigenous": {
    "title": "Indigenous leadership and governance",
    "type": "Pilgrim Hall Museum",
    "url": "https://www.pilgrimhall.org/indigenous-leadership-governance/",
    "description": "Explains Wampanoag leadership on its own terms and early diplomacy at Plymouth, including the mission involving Edward Winslow, Stephen Hopkins and Tisquantum.",
    "person": "stephenhopkins"
  },
  "hopkinsengarchives": {
    "title": "Hampshire Archives — Hopkins parish and farm records",
    "type": "County archive exhibit · original record images",
    "url": "https://hampshirearchivesandlocalstudies681882241.wordpress.com/the-hopkins-family/",
    "description": "Shows the 1581 Stephen baptism (HRO 11M69/PR1) and Hursley children’s baptisms (39M69/PR1). An inquisition, 29M82/371, identifies Norman Court, Upper Clatford, a farm associated with both the Hopkins and Williams families. No specific modern property boundary claimed.",
    "person": "stephenhopkins"
  },
  "hopkinsengstudy": {
    "title": "The English origins of Stephen Hopkins",
    "type": "Lineage society summary of scholarly genealogical research",
    "url": "https://pilgrimhopkins.com/the-english-origins-of-stephen-hopkins/",
    "description": "Summarizes Ernest Martin Christensen’s 2004 and Caleb Johnson’s 1998 American Genealogist research. John Hopkins and Elizabeth Williams are identified as Stephen’s parents; Mary’s 1613 estate inventory supports the conclusion that the younger couple were shopkeepers.",
    "person": "stephenhopkins"
  },
  "hopkinsprofileofficial": {
    "title": "Stephen Hopkins and his family",
    "type": "General Society of Mayflower Descendants",
    "url": "https://themayflowersociety.org/passenger-profile/passenger-profiles/the-hopkins-family/",
    "description": "Biographical profile identifies parents, children, travels, two indentured servants on the Mayflower, early diplomacy, public office, and later court fines for violence and liquor and pricing offenses.",
    "person": "stephenhopkins"
  },
  "johnsonheath": {
    "title": "John Johnson and Mary Heath — parish research",
    "type": "Compiled genealogy citing scholarly record research",
    "url": "https://www.mathcs.clarku.edu/~djoyce/gen/report/rr01/rr01_274.html",
    "description": "Identifies the 1613 Ware, Hertfordshire marriage of John Johnson and Mary Heath, and their daughter Mary Johnson. Further confirmation against Great Migration and parish originals is warranted.",
    "person": "maryjohnson"
  },
  "mowrytavern": {
    "title": "Roger Mowry’s Providence tavern",
    "type": "Local historical research",
    "url": "https://sowamsearlyhistory.org/roger-mowry-tavern-a-17th-century-providence-landmark/",
    "description": "Records and historical illustrations locate the tavern near North Main and Abbott Streets. It served civic, social and religious purposes before the historic building was demolished in 1900.",
    "person": "rogermowry"
  },
  "mowryfamily": {
    "title": "Roger Mowry, tavernkeeper and public servant",
    "type": "Historical association biographical research",
    "url": "https://flagonandtrencher.org/wp-content/uploads/2025/11/mowry-roger.pdf#page=2",
    "description": "Summarizes Mowry’s public service, tavern, and marriage to Mary Johnson, daughter of John Johnson and Mary Heath. After his death, Mary married John Kingsley.",
    "person": "rogermowry"
  },
  "hebronlutheran": {
    "title": "History of Hebron Lutheran Church",
    "type": "Church preservation foundation",
    "url": "https://hebronlutheranchurchfoundation.com/history/",
    "description": "The 1717 Second Germanna Colony was Lutheran. Its congregation established a German chapel in what became Madison County; the surviving church dates to 1740. No individual baptism or membership for a particular Broyles relative is asserted solely from this history.",
    "person": "johannes"
  },
  "plymouthwitch": {
    "title": "Plymouth witchcraft accusations, 1661",
    "type": "Town historical publication",
    "url": "https://www.plymouth-ma.gov/DocumentCenter/View/6887/Issue-1---Plymouth-On-The-Move#page=26",
    "description": "The Town of Plymouth recounts the 1661 accusation against Goodwife Holmes, and the libel finding against her accuser Dinah Sylvester. This occurred under Prence’s administration; it was not the Salem trials of 1692. His individual participation is not established here.",
    "person": "thomasprence"
  },
  "pennland": {
    "title": "Christian Penn’s arrival and first marriage",
    "type": "General Society of Mayflower Descendants",
    "url": "https://themayflowersociety.org/passenger-profile/passenger-profiles/the-eaton-family/",
    "description": "The Eaton family profile records Christian Penn’s arrival in 1623 aboard the Anne, and her first marriage to Francis Eaton. No connection to William Penn is established by the source.",
    "person": "christianpenn"
  },
  "warnie1966notice": {
    "title": "Phoenix Arizona Republic, 30 June 1966 — Warnie H. Blanton death notice",
    "type": "Newspaper death notice index (original scan not yet read)",
    "url": "https://www.familysearch.org/ark:/61903/1:1:X4TJ-PM1S",
    "description": "Indexed newspaper notice names Betty Kingsley as his daughter, Bertha as his wife, and eight children. It identifies Phoenix, Arizona, and birthplace Grayson, Kentucky (compare other birth reports). The underlying page is held by NewspaperArchive; the index was inspected on 18 Dec 2026.",
    "person": "warnie"
  },
  "betty1966notice": {
    "title": "Phoenix Arizona Republic, 30 June 1966 — Betty Kingsley named as daughter",
    "type": "Newspaper death notice index",
    "url": "https://www.familysearch.org/ark:/61903/1:1:X4TJ-PM1Q",
    "description": "Betty’s entry in Warnie H. Blanton’s death notice. The notice directly links the Phoenix man to Betty, Bertha and the eight children; the original newspaper scan has not yet been read.",
    "person": "betty"
  },
  "warnie1966scan": {
    "title": "Arizona Republic newspaper page — archive access",
    "type": "Newspaper archive image link (may require subscription)",
    "url": "https://newspaperarchive.com/newspaper-search/view-record/?imageid=151079846_6&view=public",
    "description": "Underlying image link exposed by the FamilySearch index. The scan did not load during this review; the indexed information is useful but not a transcription of the article.",
    "person": "warnie"
  },
  "susquehanna344": {
    "title": "Pennsylvania State Archives MG-344 — Susquehanna Company Records, 1754–1803",
    "type": "Official manuscript finding aid",
    "url": "https://www.phmc.state.pa.us/bah/dam/mg/mg344.htm",
    "description": "Contains copied original deeds and conveyances 1794–1803 and abstracts covering 1754–1798, including Connecticut-title grants. The historic grantor index already examined did not necessarily contain these transfers. No Wareham deed found within this collection yet.",
    "person": "wareham"
  },
  "susquehannaLibers": {
    "title": "Following Connecticut Ancestors to Pennsylvania — Susquehanna Company record books",
    "type": "Official archive research guide",
    "url": "https://www.phmc.state.pa.us/bah/DAM/mg/ys/m52ys1.pdf#page=6",
    "description": "Table I lists the original grant books: Liber C, 1778–1795; Liber I, 1786–1796; and other deed books. The guide describes copies at the Pennsylvania archives and Connecticut Historical Society (now Connecticut Museum of Culture and History).",
    "person": "wareham"
  },
  "warehamKeeler": {
    "title": "History of Bradford County (1878) — Wareham’s Connecticut-title sale in Pike",
    "type": "Published county history",
    "url": "https://www.joycetice.com/craft/pikedc.htm",
    "description": "Pike Township account describes Elisha Keeler buying 330 acres from Wareham Kingsley under Connecticut title, and John Bradshaw also acquiring land. The Keelers settled in the area in 1793. The original conveyance has not been located.",
    "person": "wareham"
  },
  "nathanSpringfield": {
    "title": "History of Bradford County (1878) — Springfield grant and survey",
    "type": "Published historical transcription",
    "url": "https://ldsgenealogy.com/PA/books/History-of-Bradford-County-Pennsylvania-with-Illustrations-and-biographical-sketches-part-111.htm",
    "description": "Transcribes the confirmation of the 1777 grant and survey for the proprietors including Nathan Kingsley; a 16,000-acre township, not land solely owned by Nathan. The grant itself predates the Chester connection.",
    "person": "nathan"
  },
  "susquehannaEdition": {
    "title": "The Susquehannah Company Papers — National Archives edition",
    "type": "Official documentary-edition guide",
    "url": "https://www.archives.gov/nhprc/projects/catalog/susquehannah-company",
    "description": "The archival edition of documents concerning Connecticut-title lands in northeastern Pennsylvania is a research route for the family’s early transactions.",
    "person": "wareham"
  },
  "germanBaptism1679": {
    "title": "Dußlingen, 1679 baptism of Johannes — reproduced parish image",
    "type": "Original parish-register excerpt reproduced in Stephen H. Broyles, 1992, PDF p. 8",
    "url": "https://www.directlinesoftware.com/BroylesBriles/GermanOrigins.pdf#page=8",
    "description": "Image inspected 18 December 2026. The entry shows 1679, feast of Philip and James (May 1), child Johannes, parents Conrad Briel and Margaretha. The researcher also transcribes sponsors. This is the reproduced excerpt, not a new scan of the full original register.",
    "person": "johannes"
  },
  "germanBurial1703": {
    "title": "Dußlingen, 8 October 1703 — Conrad Breyel burial",
    "type": "Original parish-register excerpt reproduced in Stephen H. Broyles, 1992, PDF p. 9",
    "url": "https://www.directlinesoftware.com/BroylesBriles/GermanOrigins.pdf#page=9",
    "description": "Image inspected. The accompanying transcription identifies Conrad as a local citizen and farmer, nearly 51 years old. He suffered a fall involving a crabapple tree, broke his back and survived five days; the exact translation of the fall is uncertain.",
    "person": "conrad"
  },
  "germanMarriage1703": {
    "title": "Ötisheim, 6 November 1703 — Johannes and Ursula marriage",
    "type": "Original parish-register excerpt reproduced in Stephen H. Broyles, 1992, PDF p. 10",
    "url": "https://www.directlinesoftware.com/BroylesBriles/GermanOrigins.pdf#page=10",
    "description": "Image inspected. The marriage entry identifies Johannes as the son of deceased Conrad of Dußlingen and Ursula as the daughter of deceased Jacob Ruop, a local citizen and gravedigger. The researcher notes a reciprocal marriage entry in the Dußlingen register identifying Johannes as a weaver.",
    "person": "johannes"
  },
  "germanTwins1705": {
    "title": "Ötisheim, 26 March 1705 — Hans Jacob and Conrad baptism",
    "type": "Original parish-register excerpts reproduced in Stephen H. Broyles, 1992, PDF pp. 11–12",
    "url": "https://www.directlinesoftware.com/BroylesBriles/GermanOrigins.pdf#page=11",
    "description": "Image inspected: twin names Hans Jacob and Conrad are visible, with parents Johannes and Ursula. The publication then shows the baptisms of Mattheus, another Conrad, Jerg Martin and Maria Elisabetha through 1716, with a typed register transcript on page 12.",
    "person": "jacob"
  },
  "germanEarlyBaptism1652": {
    "title": "Dußlingen baptism extracts — Conrad, 12 December 1652",
    "type": "Researcher’s transcription/extract, not original image",
    "url": "https://www.directlinesoftware.com/BroylesBriles/GermanChurchRecords.pdf#page=3",
    "description": "Extract of parish entries lists Conrad (12 Dec 1652), child of Martin Breyal and Anna. Other siblings are listed. The full register image for this earlier event has not been read.",
    "person": "conrad"
  },
  "germanEarlyMarriage": {
    "title": "Dußlingen marriage extracts — 1646 and 1678",
    "type": "Researcher’s transcription/extract, not original image",
    "url": "https://www.directlinesoftware.com/BroylesBriles/GermanChurchRecords.pdf#page=11",
    "description": "Extract lists Martin, son of Hans, and Anna Dürr, daughter of Conrad, marrying October 27, 1646. It also lists Conrad, son of Martin, and Margaretha Schelling, daughter of Hans, marrying August 16, 1678. No full parish image of these two entries has been verified.",
    "person": "martin"
  },
  "germanSchelling": {
    "title": "Broyles German origins: compiled Schelling/Dürr pedigree, PDF p. 15",
    "type": "Researcher’s compilation with parish citations",
    "url": "https://www.directlinesoftware.com/BroylesBriles/GermanOrigins.pdf#page=15",
    "description": "Research compilation identifies Margaretha as baptized 18 January 1658, daughter of Johannes (Hans) Schelling and Agnes Dürr. The marriage extract separately identifies her father Hans. Agnes’s maternity still needs the original baptismal record.",
    "person": "margaretha"
  },
  "hopkins1579": {
    "title": "Upper Clatford — John Hopkins and Elizabeth Williams marriage",
    "type": "Official local heritage article referring to Hampshire parish register",
    "url": "https://www.visitwinchester.co.uk/blog/mayflower-400",
    "description": "Identifies John and Elizabeth’s marriage on 28 July 1579, Stephen’s baptism at All Saints on 30 April 1581, and Susannah’s in 1584. Also notes a 1553 tithe dispute involving the Hopkins and Williams farming families at Norman Court. The 1579 entry itself has not been independently inspected.",
    "person": "johnhopkinseng"
  },
  "johnshopkinsname": {
    "title": "Johns Hopkins Medicine — who was Johns Hopkins?",
    "type": "Official institutional history",
    "url": "https://www.hopkinsmedicine.org/about/history/johns-hopkins",
    "description": "The hospital founder was born in 1795, named for great-grandmother Margaret Johns who married Gerard Hopkins in 1700. No documentary link to John Hopkins of Hampshire or Stephen Hopkins of the Mayflower is established.",
    "person": "johnhopkinseng"
  },
  "prence1632": {
    "title": "Bradford and Thomas Prence to Winthrop, 6 February 1631/32",
    "type": "Original letter, published transcription and facsimile in Mayflower Descendant, vol. IX, 1907",
    "url": "https://sail1620.org/images/downloads/The_Mayflower_Descendant_Quarterly_Magazine_of_Pilgrim_History_and_Genealogy___Massachusetts_Society_of_Mayflower_Descendants/the_mayflower_descendant___a_quarterly_magazine_of_pilgrim_genealogy_and_history_vol._9___massachusetts_society_of_mayflower_descendants__1907_.pdf#page=25",
    "description": "Governor Bradford’s letter was co-signed by Thomas Prence, Myles Standish, Samuel Fuller and John Alden. Original held by Boston Public Library, Chamberlain Collection. The letter concerns travel, indentured service, settlement, mobility, mutual rights and assistance between the colonies. The 1907 journal reproduces a facsimile and transcription.",
    "person": "thomasprence"
  },
  "prence1632read": {
    "title": "Bradford–Winthrop letters — modern-spelling reading text",
    "type": "Published transcript of primary letters",
    "url": "https://mayflowerhistory.com/s/LettersofBradfordToWinthrop.pdf#page=2",
    "description": "A readable version of the 6 February 1631/32 letter and other correspondence. Prence is listed among the signers; the original manuscript facsimile and older transcription are separately linked.",
    "person": "thomasprence"
  },
  "prence1646": {
    "title": "6 April 1646 — letter to John Winthrop concerning Shawomet",
    "type": "Original manuscript described by archive; transcription in folder",
    "url": "https://www.riamco.org/render?eadid=US-RPJCB-MSAmer&view=inventory",
    "description": "John Carter Brown Library Collection of American Manuscripts, Box 1, Folder 2. Signed by William Bradford, Edward Winslow, Thomas Prence and John Browne. Catalog confirms manuscript and transcription; the letter text and image have not yet been obtained.",
    "person": "thomasprence"
  },
  "prence1663deed": {
    "title": "3 December 1663 — Sachemas land conveyance to Bradford and Prence",
    "type": "Library digital manuscript: later copy of 1663 deed",
    "url": "https://www.sturgislibrary.org/deeds/ssdeeds-1-4-1663/",
    "description": "Sturgis Library, Stanley Smith Deed Collection SSDeeds.1.4.1663. Identifies Sachemas, Indigenous grantor, and William Bradford and Thomas Prence as grantees; Prence additionally received 30 acres. No monetary consideration is recorded in the library description. The manuscript is a handwritten copy, not the 1663 original.",
    "person": "thomasprence"
  },
  "awashonksfacsimile": {
    "title": "Awashonks to Governor Prence, 11 August 1671 — original manuscript",
    "type": "Massachusetts Historical Society, John Davis Papers, item 7879",
    "url": "https://www.masshist.org/database/7879",
    "description": "Letter from Sakonnet leader Awashonks, dictated through an interpreter. The MHS exhibit supplies image and transcript context; the direct item link is cited by the exhibit. The letter addresses diplomatic negotiation under pressure from Plymouth.",
    "person": "thomasprence"
  },
  "oregon1950warnie": {
    "title": "1950 U.S. census — Warren H. Blanton (very strongly matched to Warnie)",
    "type": "Original population schedule and index; Redmond, Oregon, ED 9-24, sheet 14, line 6",
    "url": "https://www.familysearch.org/ark:/61903/1:1:6XVB-YYCN",
    "description": "Enumerated April 18, 1950 at Ken-Mar Auto Court, Redmond, Deschutes County. The name is indexed Warren H.; age 50, Kentucky-born, motel manager, working on own account. Wife Bertha M., age 46, and two daughters match the family and the subsequent 1966 death-notice index. The original image was inspected; the name appears consistent with Warren, not necessarily intentional use of an alias.",
    "person": "warnie"
  },
  "oregon1950bertha": {
    "title": "1950 U.S. census — Bertha M. Blanton, with 1949 Phoenix residence",
    "type": "Original population schedule and index; Redmond, Oregon, ED 9-24, sheet 14, line 7",
    "url": "https://www.familysearch.org/ark:/61903/1:1:6XVB-YYCV",
    "description": "Bertha, age 46, born Kentucky, reported maid service at the motel, and was selected for supplemental census questions. Her prior-year residence was Phoenix, Maricopa County, Arizona. Both spouses are indexed as working on own account, 112 hours the preceding week. This establishes Bertha in Arizona by 1949, but does not explain the family’s migrations.",
    "person": "bertha"
  },
  "oregon1950image": {
    "title": "1950 federal census — original Redmond household image",
    "type": "Population schedule; ED 9-24, page 14, lines 6–9, image 15 of 39",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3QHN-LQH7-TZ6M",
    "description": "Original handwritten schedule inspected via FamilySearch. The federal census is also freely available from NARA at 1950census.archives.gov; search Oregon, Deschutes County and ED 9-24. No purchased or restricted reproduction is hosted here.",
    "person": "warnie"
  },
  "oregon1950nara": {
    "title": "National Archives — free 1950 census image search",
    "type": "Federal archive; free public access without a genealogy subscription",
    "url": "https://1950census.archives.gov/",
    "description": "Search Oregon, Deschutes County, enumeration district 9-24, sheet 14 (image 15 in FamilySearch). The Blanton household is on lines 6–9.",
    "person": "warnie"
  },
  "kenmar1954": {
    "title": "Ken Mar Motor Court — 1954 Bend Bulletin report",
    "type": "Contemporary newspaper, April 10, 1954; University of Oregon Historic Oregon Newspapers",
    "url": "https://oregonnews.uoregon.edu/lccn/sn90051770/1954-04-10/ed-1/seq-1/ocr/",
    "description": "Independent newspaper confirms the Redmond motor court’s name and identifies different operators in a 1954 court report concerning an incident in 1952. The article does not establish the Blantons’ departure date or ownership.",
    "person": "warnie"
  },
  "warehamconstable": {
    "title": "Wyalusing town officers — Wareham Kingsley, constable",
    "type": "Published county history; local government chapter",
    "url": "https://www.joycetice.com/heverly/locgovt.htm",
    "description": "Lists Wareham Kingsley as constable of Wyalusing in 1792 and 1797. This places him in the locality close to Chester’s reported 1798 birth; it does not establish paternity.",
    "person": "wareham"
  },
  "josephworleywill": {
    "title": "Joseph Worley’s original will — February 9, 1875",
    "type": "Original signed will · Hamblen County, Tennessee; loose wills U–Z, DGS 004486644, image 566, Will Book 1 p. 27",
    "url": "https://www.familysearch.org/ark:/61903/3:1:9Q97-YSQ9-3DZ8",
    "description": "The photographed original was inspected in December 2026. Joseph directs distribution among all his children and explicitly names Nannie J. Kingsley. He names R. E. Kingsley among his executors, and appears to give Nannie, Amanda J. Donaldson and K. I. Haney an additional $350 each over the other heirs’ shares. This is direct documentary evidence of Nannie’s father. The will also discusses sale of real and personal property; further transcription and the estate settlement are sought.",
    "person": "josephworley"
  },
  "josephworleycodicil": {
    "title": "Joseph Worley’s original signature and codicil — March 11, 1875",
    "type": "Original loose will continuation · DGS 004486644, image 567",
    "url": "https://www.familysearch.org/ark:/61903/3:1:9Q97-YSQ9-3DCY",
    "description": "Continuation of February 9 will showing Joseph’s signature and witnesses, followed by March 11 codicil modifying sale and distribution arrangements. Original image inspected.",
    "person": "josephworley"
  },
  "josephworleyabstract": {
    "title": "Hamblen County wills — published abstract of Joseph’s will",
    "type": "Tennessee Genealogical Society, Ansearchin’ News, vol. 49 no. 4 (winter 2002); will book p. 27",
    "url": "https://tngs9.wildapricot.org/Ansearchn-News",
    "description": "Published summary lists children William L. Worley, A. G. Worley, Mariah Stewart, Amanda J. Donaldson, K. I. Haney and Nannie J. Kingsley. The will names William J. Donaldson, H. S. Worley and R. E. Kingsley as executors. Independently checked against the photographed will.",
    "person": "josephworley"
  },
  "josephworleygravelead": {
    "title": "Joseph Worley — compiled burial and date lead",
    "type": "Collaborative genealogy and indexed memorial lead (gravestone not inspected)",
    "url": "https://www.wikitree.com/wiki/Worley-2264",
    "description": "Compiled records report April 12, 1803 in Carter County, Tennessee, and June 17, 1875 at Whitesburg, Hamblen County. Find a Grave memorial number 21154054 is associated in the genealogy comparison index; actual inscription and burial still need verification.",
    "person": "josephworley"
  },
  "worleybrown1834": {
    "title": "Joseph Worley and Jane Brown — Jefferson County marriage abstract",
    "type": "Tennessee Genealogical Society, Ansearchin’ News vol. 38 no. 3 (1991), printed p. 120",
    "url": "https://tngs9.wildapricot.org/Ansearchn-News",
    "description": "Marriage abstract dated February 7, 1834 names Joseph Worley and Jane Brown. Jane Kirkpatrick married John Brown in 1823 in the same county; Nannie’s 1916 death certificate identifies Jane Kirkpatrick as her mother. Together these strongly support the remarriage interpretation.",
    "person": "nannie"
  },
  "worleystuartbio": {
    "title": "George Rutledge Stuart — 1911 biographical directory",
    "type": "Published early biographical account transcribed by TNGenWeb",
    "url": "https://tngenweb.org/whos-who/stuart-geo-rutledge/",
    "description": "George Stuart reports his mother as Maria Worley, maternal grandfather Joseph Worley and maternal grandmother Maria Gaines. Mariah Stewart appears in Joseph’s 1875 will. This raises the possibility of an earlier marriage or different maternal line; it does not prove Nannie’s mother.",
    "person": "josephworley"
  },
  "worleyelderlead": {
    "title": "Possible older Worley generation — submitted genealogy lead",
    "type": "Contributed tree; no sources on cited Nathan profile",
    "url": "https://ancestors.familysearch.org/en/2Z3G-1SN/nathan-worley-1773-1847",
    "description": "A contributed family group includes Joseph Worley (1803–1875) as a child of John Joseph Worley (1754–1820) and Nancy Ann Hendry (1756–1815). This is an unverified hypothesis, not a documented lineage. Seek probate, deeds and vital records for the specific Joseph.",
    "person": "josephworley"
  },
  "nannieobit1916": {
    "title": "Nannie Kingsley — historic obituary transcription",
    "type": "TNGenWeb historical news project; source citation has a date discrepancy",
    "url": "https://tngenweb.org/histnews/worely-nannie-d-1916/",
    "description": "The notice says she was raised near Bull’s Gap and had lived near Greeneville before moving to a daughter’s home. Its reported newspaper date conflicts with the June death date in the UT finding aid; obtain the original issue before relying on precise date.",
    "person": "nannie"
  },
  "nanniedeath1916": {
    "title": "Nancy Kingsely — 1916 North Carolina death certificate index",
    "type": "Civil death record index; original image linked",
    "url": "https://www.familysearch.org/ark:/61903/1:1:F34T-BBV",
    "description": "Death 14 June 1916, Providence Township (indexed Providener), Mecklenburg County, North Carolina; born 19 March 1842, Tennessee; buried 17 June, Greeneville, Tennessee (indexed Greenville). Explicitly names Joseph A. Worley as father and Jane Kirkpatrick as mother. The index is misspelled Kingsely; original scan not yet manually transcribed.",
    "person": "nannie"
  },
  "nanniedeathimage": {
    "title": "Original 1916 death certificate image",
    "type": "North Carolina civil registration — linked original image",
    "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-DYSV-QN",
    "description": "Original linked from the death-index entry; parent names have been verified in the index, not manually checked against the handwriting. FamilySearch access may require a free account.",
    "person": "nannie"
  },
  "worleycensus1850": {
    "title": "1850 U.S. census — Joseph and Jane Worley household",
    "type": "Federal census index with linked original",
    "url": "https://www.familysearch.org/ark:/61903/1:1:MCD2-W4N",
    "description": "Jefferson County, Tennessee, household 1995. Index records Joseph 48; Jame [likely Jane] 47; Amanda J. 15; Catharine J. 13; Nancy E. C. 8; Elsie Annett 7; Augustus 18. Transcribed initials/spellings may be imperfect; 1850 did not explicitly record kinship. The names and ages match the later records.",
    "person": "nannie"
  },
  "janebrown1823": {
    "title": "John Brown and Jane Kirkpatrick — 1823 marriage",
    "type": "Tennessee Genealogical Society, Ansearchin’ News vol. 37 no. 3 (1990), Jefferson County marriage abstracts",
    "url": "https://tngs9.wildapricot.org/Ansearchn-News",
    "description": "The abstract gives June 3, 1823, for John Brown and Jane Kirkpatrick. FamilySearch profile lists May 5, 1823, possibly different license/return dates. Exact original dates require inspection. Combined with the 1834 Jane Brown entry and Nannie’s death record, this strongly supports two marriages.",
    "person": "janekirkpatrick"
  },
  "janefstree": {
    "title": "Jane Kirkpatrick — documented records and contributed genealogy",
    "type": "FamilySearch tree and attached record citations",
    "url": "https://www.familysearch.org/en/tree/person/details/K8D7-LC9",
    "description": "Profile lists John Brown and Joseph Worley as spouses; Jacob Kirkpatrick and Isbell White as parents; cites 1823 and 1834 marriages, census records, 1916 death certificate and Jarnagin Collection pp. 245, 248. Relationships in contributed tree are not independently authoritative.",
    "person": "janekirkpatrick"
  },
  "jacobdeedabstract": {
    "title": "Jacob Kirkpatrick’s 1841 gifts to daughters and sons-in-law",
    "type": "Published/contributed deed abstracts; Jefferson County Deed Book W, pp. 215, 218–220, 222",
    "url": "https://www.familysearch.org/en/tree/person/details/MY99-MVW",
    "description": "The profile research notes give exact references for four gift deeds naming Elizabeth Arnott, Jane Worley, Catherine Pangle and Cassandra White as Jacob’s daughters and Joseph Worley, William Pangle, Noah White and Holbert Arnott as sons-in-law. Page 222 separately records 140 acres on Bent Creek to Joseph for $700. Original images not yet inspected.",
    "person": "jacobkirkpatrick"
  },
  "jacobdeedcatalog": {
    "title": "Jefferson County deed book W — original microfilm catalog",
    "type": "FamilySearch catalog: Tennessee State Library and Archives microfilm",
    "url": "https://www.familysearch.org/en/search/catalog/koha:202318",
    "description": "Deeds V–X, 1839–1843: microfilm 968324, DGS 8478662. The catalog has no remote viewing link for this film. Request book W pp. 215, 218–220 and 222 from Jefferson County or state archives, or consult at an authorized location.",
    "person": "jacobkirkpatrick"
  },
  "jacobmarriage1800": {
    "title": "Jacob Kirkpatrick and Isabel White — 1800 marriage bond",
    "type": "Greene County early marriage abstracts, entry 661",
    "url": "https://www.bholliman.com/files/Green-Co-Tennessee-Early-Marriages-23pp.pdf#page=9",
    "description": "Marriage bond dated 9 April 1800, names Jacob Kirkpatrick, Isabel (or Ezebel) White and bondsman David White. No explicit evidence here that Isabel was Jane’s biological mother, but timing and corroborating family history support the candidate.",
    "person": "isbellwhite"
  },
  "kirkpatrickgood": {
    "title": "1887 Goodspeed biography of Samuel Jacob Kirkpatrick",
    "type": "19th-century biographical history; transcription has date errors",
    "url": "https://tngenweb.org/washington/research-aids/goodspeeds-biographical-sketches/goodspeeds-biographies/",
    "description": "Grandson Samuel’s biography identifies Jacob as a son of John Kirkpatrick and Jennie Wilkins and Isabella as daughter of Baptist minister John White. It claims John immigrated from Scotland in 1750, which later deed research disputes. Several dates in the transcription are impossible; use relationship claims cautiously.",
    "person": "jacobkirkpatrick"
  },
  "johnkirkdeeds": {
    "title": "John Kirkpatrick and Jane Wilkins — deed research and scans",
    "type": "Document-based independent family research, including 1797 Bent Creek deed",
    "url": "https://www.caulleyscorner.com/Kirk-Kil/hugh-johnhugh1741.html",
    "description": "Researcher locates a 1797 deed from John to Jacob, James and Wilkins Kirkpatrick, registered 9 July 1800; 1769 sale by John and Jane of land earlier granted by Hugh. Warns that John’s Revolutionary service has been disputed and formerly accepted DAR lineage frozen, and that Scotland birthplace and William/Waugh parentage are unsupported. Consult original documents.",
    "person": "johnkirkpatrick"
  },
  "hughkirkdeeds": {
    "title": "Hugh Kirkpatrick — 1765 deed, estate papers and early records",
    "type": "Independent research with reproductions of original deeds and probate",
    "url": "https://www.caulleyscorner.com/Kirk-Kil/hugh1697.html",
    "description": "Reports Hugh on 1729 tax list, 1732 tavern petition, 1748 militia appointment, 1765 conveyance to son John, and 1768 will; territory near present Rising Sun, Maryland, was claimed by Pennsylvania and Maryland. Birthplace unknown.",
    "person": "hughkirkpatrick"
  },
  "hughkirkproof": {
    "title": "The parents of John Kirkpatrick — documentary argument",
    "type": "Illustrated research paper with 1765 and 1769 deed references",
    "url": "https://www.caulleyscorner.com/Kirk-Kil/JohnHughKirkpatricksParents.pdf",
    "description": "Explains why William Kirkpatrick and Margaret Waugh are likely the wrong parents; same-property deeds support Hugh as father of John and Jane Wilkins’s husband. This is an independently argued candidate, not proof of the full descent to this family.",
    "person": "hughkirkpatrick"
  },
  "worleyjohnhistorical": {
    "title": "Carter County John and Nancy Worley — historical records and leads",
    "type": "Compiled history with quoted 1799 power of attorney and 1796 court record",
    "url": "https://www.anamericanfamilyhistory.com/TennesseeFamilies%26Places/Worley%20Family/Worley%20John%201755.html",
    "description": "John appears in accounts of early Carter County jurors. Nancy of Carter County executed a power of attorney dated 30 June 1799 concerning her deceased brother George’s share of the Virginia Hendry estate. This supports the identity of Nancy Hendry Worley, not Joseph’s relationship to her. The reported 1806 witness Joseph cannot readily be the child born in 1803. A recorded 1799 sale of Miny to Mary Worley has now been found in a separate court-record typescript (see that source); relationship of Mary to this family is unproved.",
    "person": "johnjosephworley"
  },
  "worleywhiteconflict": {
    "title": "White County John Worley/Woosley — 1815 will conflict",
    "type": "Published will and inventory abstracts, White County, Tennessee",
    "url": "https://genealogytrails.com/tenn/white/wills.html",
    "description": "An 1815 will gives son Joseph an interest and names Joseph’s eldest daughter Agnes. Nannie’s father, born about 1802–03, would have been about 12, so the White County will cannot responsibly be attached as his father’s probate. Distinguish the White County household from Carter County John.",
    "person": "josephworley"
  },
  "worloldfamily": {
    "title": "Francis, Nathan and Carter County John Worley — earlier genealogy",
    "type": "Compiled family group with probate and Revolutionary service leads",
    "url": "https://anamericanfamilyhistory.com/TennesseeFamilies%26Places/Worley%20Family.html",
    "description": "Proposes Nathan Worley and Abigail Lott as John’s parents and Francis Worley and Charity Ruth as Nathan’s parents. Reports Francis’s 1768 York County will, and Nathan’s Revolutionary-era service. Relationships need original proof; Joseph-to-John remains unverified.",
    "person": "johnjosephworley"
  },
  "hendrywills": {
    "title": "George and Deborah Hendry — 1782 and 1796 wills",
    "type": "Published transcriptions of Frederick County, Virginia wills",
    "url": "https://www.anamericanfamilyhistory.com/TennesseeFamilies%26Places/Hendry%20Family/Hendry%2C%20George%201725.html",
    "description": "George’s will proved 1 October 1782 names daughter Nancy Worly; Deborah’s will dated 24 September 1796, proved 2 July 1799, Will Book 6 p. 469 (film 31350), names Nancy Worley and her daughters Elizabeth and Mary. Deborah bequeaths Nancy her saddle and clothing. These strengthen Nancy’s parentage independently of any claimed descent through Joseph.",
    "person": "nancyhendry"
  },
  "hendrydeed1798": {
    "title": "Deborah Hendry’s 1798 deed to her son Abraham",
    "type": "Frederick County deed book 25, p. 487 — published abstract",
    "url": "https://www.harrellcollaborative.com/images/share/Frederick-County-VA-DB-15-26.pdf#page=36",
    "description": "13 October 1798 deed for £200 conveys 100 acres to Abraham, part of land conveyed from Benjamin Borden to George Hendry and wife Deborah in 1752 and devised to Deborah in George’s 1782 will. Recorded 3 December 1798. Identifies home tract as Well place.",
    "person": "deborahborden"
  },
  "bordenwill1742": {
    "title": "Benjamin Borden — 1742 will and 1750 estate correspondence",
    "type": "Historical genealogy, The Borden Family, printed pp. 75–79",
    "url": "https://www.seekingmyroots.com/members/files/G000396.pdf#page=81",
    "description": "Includes text of the 1742 will, proved 9 December 1743, naming Deborah and wife Zeruiah. Also cites Deborah’s February 19, 1750 letter urging her brother to settle their father’s estate. The source notes that the will does not mention enslaved people; this alone does not settle whether he owned any. Original court records are the next step.",
    "person": "benborden1675"
  },
  "bordenland": {
    "title": "Borden’s Grant and settlement of the Shenandoah Valley",
    "type": "Journal of the Historical Society of Western Virginia, summer 1964, printed p. 25",
    "url": "https://www.virginiaroom.org/digital/files/original/67/6332/JHSWV_01_01_Summer_1964.pdf#page=27",
    "description": "Historical study describes Borden’s 92,100-acre grant, recruitment of 92 families, and will in Frederick County Will Book 1 p. 4. Settler expansion occurred as Indigenous peoples were displaced. This is historical context; the descent through Joseph is not established.",
    "person": "benborden1675"
  },
  "bordenreligion": {
    "title": "Religious prosecution of Zeruiah and her daughters",
    "type": "Patriots All, Clarke County history",
    "url": "https://www.seekingmyroots.com/members/files/H011287.pdf#page=7",
    "description": "Reports prosecution of Zeruiah Winter Borden, Deborah Borden and Mercy Fearnley for speaking against baptism. Also places Borden’s Great Spring tract near Greenway Court in present Clarke County. Verify original court entry and exact date.",
    "person": "deborahborden"
  },
  "bordengenealogy": {
    "title": "Borden–Jennings family history — Deborah and George Hendry",
    "type": "Compiled genealogy with earlier Borden and Winter family detail",
    "url": "https://www.bordensite.com/Downloadable%20Files/GENEALOGIES/A%20GENE.%20HISTORY%20OF%20THE%20JENNINGS%20FAMILY/z_ENTIRE_BOOK.pdf#page=132",
    "description": "Identifies Deborah as daughter of Benjamin Borden and Zeruiah Winter, wife of George Hendry, and George as son of Thomas Hendry and Ann Thomas. These older extensions are research leads; will and deeds independently strengthen the Borden relationship.",
    "person": "deborahborden"
  },
  "bordenpedigree": {
    "title": "Richard Borden’s English parish and family pedigree",
    "type": "Historic genealogy with will abstracts and parish citations",
    "url": "https://bordensite.com/Downloadable%20Files/GENEALOGIES/BORDEN_RICHARD_b.1595-6/RICHARD_BORDEN_PEDIGREE.pdf",
    "description": "Richard baptized 22 February 1595/96, Headcorn, Kent; married Joan Fowle 28 September 1625; migrated to Rhode Island 1637–38. Their child Benjamin born May 1649 married Abigail Grover. Matthew Borden’s 1620 will explicitly names son Richard, wife Joan and several properties. Earlier descent is conditional on the Worley parentage link.",
    "person": "richardborden"
  },
  "bordenfamilygroup": {
    "title": "Benjamin Borden and Abigail Grover — children",
    "type": "Compiled New England genealogy",
    "url": "https://genealogyofnewengland.com/f_53fa.htm",
    "description": "Lists Benjamin born 6 April 1675 as child of Benjamin (1649) and Abigail Grover. Dates of death differ from the Virginia landholder’s 1743 will; confirm the specific father/son identity with original records rather than relying on the tree.",
    "person": "benborden1649"
  },
  "bordenletter1750": {
    "title": "Deborah Borden’s letter of 19 February 1750 — published passage",
    "type": "1899 printed historical genealogy · p. 78 · not original manuscript",
    "url": "https://bordenfamily.info/wp-content/uploads/2025/08/Weld_Book_Complete_Original.pdf#page=88",
    "description": "Hattie Borden Weld quotes W. A. Obenchain, who consulted Staunton chancery records. Deborah appeals to her brother to settle the estate, referring to Joseph choosing a guardian. The original manuscript and full text have not been located. This original-edition scan correctly gives Benjamin Jr.’s death as 1753.",
    "person": "deborahborden"
  },
  "bordencase1834": {
    "title": "Borden estate litigation — 3,093 original scanned pages",
    "type": "Library of Virginia · Augusta Chancery 015-1834-041",
    "url": "https://old.lva.virginia.gov/chancery/case_detail.asp?CFN=015-1834-041",
    "description": "The official index lists the 1743 and 1753 Borden wills and Deborah Hendry’s 1799 probate; it indexes China, Hannibal, Jack, Moses and Tom as enslaved. Their specific enslavers have not been established from this index. The 1750 letter is a targeted search within this composite case, not yet located to a page.",
    "person": "deborahborden"
  },
  "bordencasefinding": {
    "title": "Borden chancery collection — archival finding aid",
    "type": "Library of Virginia finding aid (ARVAS)",
    "url": "https://search.arvasarchive.org/catalog/vi_vi03473_c32",
    "description": "Augusta County chancery 1834-041 incorporates 10 connected suits over the Borden estate and includes more than 50 plats. No restrictions on use are listed. Archives Reference Services: archdesk@lva.virginia.gov. Ask for the letter, deposition and estate-inventory image numbers.",
    "person": "deborahborden"
  },
  "bordencase1804": {
    "title": "Devisees of Benjamin Borden v. John Bowyer — 1804",
    "type": "Library of Virginia · Augusta Chancery 015-1804-114",
    "url": "https://old.lva.virginia.gov/chancery/full_case_detail.asp?CFN=015-1804-114",
    "description": "A smaller 13-page case concerns Borden, Branson, Harvey, Henry, Peck and others, with a plat. Index consulted; individual documents not successfully read.",
    "person": "deborahborden"
  },
  "bordencase1903": {
    "title": "Related Borden chancery records ending in 1903",
    "type": "Library of Virginia · Augusta Chancery 015-1903-119",
    "url": "https://old.lva.virginia.gov/chancery/case_detail.asp?CFN=015-1903-119",
    "description": "Includes a 1753 Borden will and names Bill, Dick, Harry, Henry, Jacob, Jim, Mick, Sam, Sawney, Simon, Stephen and Tom as enslaved. The case is a separate composite; named persons cannot be assigned to individual enslavers from the index alone.",
    "person": "benborden1675"
  },
  "bordenappeal1829": {
    "title": "Harvey and Wife v. Branson (1829) — Virginia high court",
    "type": "Published judicial decision · 1 Leigh 108 / 28 Va. 108",
    "url": "https://case-law.vlex.com/vid/harvey-v-branson-1071381409",
    "description": "Recites the 1742 will’s gift of 1,000 acres each to five daughters, including Deborah; recounts lengthy litigation, including the 1813 and 1820 decrees. Commissioners valued Rebecca’s 1,000-acre share at $20,000; a 1820 decree computed the distributable fund at $75,524.73 as of November 1818. The opinion does not reproduce Deborah’s 1750 letter.",
    "person": "benborden1675"
  },
  "bordenhistorian": {
    "title": "Benjamin Borden (1675–1743) — scholarly biography",
    "type": "Dictionary of Virginia Biography · Virginia Humanities",
    "url": "https://encyclopediavirginia.org/entries/borden-benjamin-1675-1743/",
    "description": "Historian Warren Hofstra identifies Benjamin’s parents as Benjamin Borden and Abigail Grover and his wife as cousin Zeruiah Winter. Describes tobacco at his 3,143-acre Great Spring tract, 92,100-acre 1739 patent, settlement, public offices and 1786 complaints about the monopolistic grants. Buffalo-calf story is apocryphal.",
    "person": "benborden1675"
  },
  "bordenmortonslavery": {
    "title": "Borden Tract, smallpox, estate inventory and disputes",
    "type": "Oren F. Morton, A History of Rockbridge County (1920), pp. 28–30",
    "url": "https://www.seekingmyroots.com/members/files/H011606.pdf#page=39",
    "description": "Published county history describes Benjamin Jr.’s 1753 smallpox death, illness among his children and enslaved people, estate valuations and conflicting testimony. Roger is valued at £40; second name appears as Mill in a web transcription, to be checked against inventory. Other enslaved persons are mentioned. Deborah’s 1790 deposition alleges cruel treatment of her sister.",
    "person": "deborahborden"
  },
  "bordenjuniorwill": {
    "title": "Benjamin Borden Jr.’s 1753 will — Moll",
    "type": "Lyman Chalkley, Chronicles of the Scotch-Irish Settlement in Virginia, vol. 3 · Augusta Will Book 2 p. 1",
    "url": "https://www.seibelfamily.net/uploads/1/1/6/5/116501719/chronicles_of_the_scotchirish_settlement_in_va.pdf#page=36",
    "description": "Abstract of the will written 30 March 1753, proved 21 November, explicitly names an enslaved woman Moll. The owner was Deborah’s brother, not automatically a direct ancestor. Full will and inventory scans sought to establish her fate and other names.",
    "person": "deborahborden"
  },
  "bordenmap": {
    "title": "Borden Land Grant in Rockbridge County — historic parcel map",
    "type": "Virginia Genealogical Society · map and purchaser index",
    "url": "https://www.vgs.org/resources/online-resources/",
    "description": "1964 Hildebrand map with 2021 purchaser overlay provides a way to identify original parcels; dates and identities still need deed-level verification.",
    "person": "benborden1675"
  },
  "bordenwlu": {
    "title": "Borden land-grant documents and annotated map",
    "type": "Washington and Lee University Special Collections · RHS-Coll-0067 folder 5",
    "url": "https://archivesspace.wlu.edu/repositories/5/archival_objects/17734",
    "description": "Open research collection includes an annotated grant map and list of early purchasers 1741–1743. This is a separate collection from the chancery file.",
    "person": "benborden1675"
  },
  "greenwaycourt": {
    "title": "Greenway Court — neighboring Lord Fairfax estate",
    "type": "Virginia Department of Historic Resources · 021-0028",
    "url": "https://www.dhr.virginia.gov/historic-registers/021-0028/",
    "description": "Historic site with surviving eighteenth-century land office. Borden’s own Great Spring property adjoined this estate; the exact Borden house remains unconfirmed. George Washington visited Fairfax here, not proof he met Borden.",
    "person": "benborden1675"
  },
  "thornhill": {
    "title": "Thorn Hill — Bowyer’s surviving manor",
    "type": "Virginia Department of Historic Resources · 081-0084",
    "url": "https://www.dhr.virginia.gov/historic-registers/081-0084/",
    "description": "Photographs and National Register nomination for the house built about 1792–93 for John Bowyer, who married Benjamin Jr.’s widow in 1754. It is on the later Bowyer estate, not the original 1753 Borden house. Private property; do not trespass.",
    "person": "deborahborden"
  },
  "bowyerbio": {
    "title": "John Bowyer — scholarly biography",
    "type": "Dictionary of Virginia Biography · Encyclopedia Virginia",
    "url": "https://encyclopediavirginia.org/entries/john-bowyer-d-april-24-1806/",
    "description": "Bowyer married Magdalene in 1754, became guardian of her minor children, later served in militia and legislature and was a presidential elector in 1792 and 1800. He features repeatedly in estate litigation.",
    "person": "deborahborden"
  },
  "hopewell1746": {
    "title": "Hopewell Friends history — 1746 religious charge",
    "type": "Published church history (1934), p. 29, transcription",
    "url": "https://bransoncook.systemaxonline.com/hopewell.htm",
    "description": "Reports 7 May 1746 grand jury presentment of Zeruiah, Deborah and Mercy Fearnley for words against baptism. Reports religious proceedings involving Benjamin in 1737. Original orders and exact disposition remain to be viewed.",
    "person": "zeruiahwinter"
  },
  "kirkpatrictavern1732": {
    "title": "Hugh Kirkpatrick — 1732 tavern application",
    "type": "Chester County Archives official index · vol. 2 pp. 80, 80.5",
    "url": "https://www.chesco.org/DocumentCenter/View/4011/Tavern-Petitions-1700-1923-Index-J-L?bidId=#page=47",
    "description": "County index independently confirms a tavern application in 1732; whether a licence was granted or the tavern opened is not yet documented.",
    "person": "hughkirkpatrick"
  },
  "kirkpatrickcourt1734": {
    "title": "Hugh Kirkpatrick — February 1733/34 examination",
    "type": "Chester County Archives official Quarter Sessions index",
    "url": "https://www.chesco.org/DocumentCenter/View/3855#page=77",
    "description": "Hugh’s examination cross-references Fulton. A separate published family-research document reproduces testimony said to concern stolen cloth; not an accusation against Hugh.",
    "person": "hughkirkpatrick"
  },
  "kirkdeed1765": {
    "title": "Hugh to son John — 29 October 1765 deed",
    "type": "Chester County Deed Book P pp. 260–263 · historical abstract",
    "url": "https://www.caulleyscorner.com/deed2johnkirkpatrick.html",
    "description": "Tracks the original Penn grant to John Richardson in 1701, the 1726 transfer of land to William Edmeston and Hugh, division and the conveyance of 205 acres to son John for £50 and familial affection. Identifies hickory and white oak trees, Henry Reynolds’ corner, possibly lot 6 or 20.",
    "person": "johnkirkpatrick"
  },
  "kirkwill1768": {
    "title": "Hugh Kirkpatrick — will and estate inventory",
    "type": "Will 19 March 1766, proved 18 May 1768 · reproductions and abstract links",
    "url": "https://caulleyscorner.com/Kirk-Kil/KirkpatrickWills-Probates.html",
    "description": "Independent researcher provides Hugh’s will and inventory. The published abstract gives John the estate and appoints him executor; David receives £5 and six other children 20 shillings each after prior portions. The spouse’s identity is not established.",
    "person": "hughkirkpatrick"
  },
  "nottinghamchurch": {
    "title": "West Nottingham Presbyterian Church archive",
    "type": "Presbyterian Historical Society congregational records",
    "url": "https://pcusa.org/es/colora-lower-octorarawest-nottingham-church",
    "description": "Earliest mention in 1724; split in 1741 during Old Side/New Side controversy and reunited 1792. Early session records no longer survive; later registers and 1865 history available. Hugh’s role as elder is a lead from published church history, not independently proved.",
    "person": "hughkirkpatrick"
  },
  "nottinghamlots": {
    "title": "Land records along the disputed colonial border",
    "type": "Chester County Archives research guide",
    "url": "https://www.chesco.org/DocumentCenter/View/55046/In-the-Land-of-Peaceable-Possession-Property-Research-in-Southern-Chester-County#page=5",
    "description": "Both Pennsylvania and Maryland issued patents on disputed lands until the Mason-Dixon survey. Explains why Hugh’s records appear in Chester County despite the land now being in Cecil County, Maryland.",
    "person": "hughkirkpatrick"
  },
  "carterprobate": {
    "title": "Carter County loose wills, estate and guardian records",
    "type": "TNGenWeb index to Tennessee State Library and Archives reels",
    "url": "https://www.tngenweb.org/carter/probate-court-loose-records-project-inventory-and-access-physical-and-on-line/",
    "description": "Probate index 1796–1915 (TSLA B-154), Worley surname search within relevant W files, wills index B-158 and guardian index B-154. These are research targets, not records yet found naming Joseph.",
    "person": "josephworley"
  },
  "carterdeeds": {
    "title": "Carter County deed index 1795–1880",
    "type": "TNGenWeb index to original records",
    "url": "https://www.tngenweb.org/carter/deed-index-records-inventory-and-access-physical-and-on-line/",
    "description": "TSLA reel 104 direct/reverse index. Seek John, Nancy, Joseph, Mary and associated Hendry and Gaines families, particularly 1799–1834.",
    "person": "josephworley"
  },
  "carterrecordloss": {
    "title": "Early Carter County record coverage and gaps",
    "type": "Jonesborough Genealogical Society of Tennessee",
    "url": "https://www.jgsoftn.org/researching-your-ancestors/local-record-resources",
    "description": "Federal enumerations for Carter County in 1790, 1800, 1810 and 1820 are unavailable; county courthouse fire in 1933. Deeds, wills and surviving court minutes are better avenues for the missing relationship.",
    "person": "josephworley"
  },
  "stuartmethodist": {
    "title": "George Rutledge Stuart — preacher and educator",
    "type": "Sketches of Holston Methodist Preachers",
    "url": "https://sevier.tngenealogy.net/research-assistance/records-resources/25-religion/283-sketches-of-holston-methodist-preachers?showall=1",
    "description": "Describes early paid work, schooling, conversion from Presbyterianism to Methodism, founding girls’ college and evangelism with Sam P. Jones. The 1911 biography identifies his grandfather as Joseph Worley and grandmother as Maria Gaines.",
    "person": "josephworley"
  },
  "worleyprotest1736": {
    "title": "Letter of settlers to Maryland’s governor, 11 August 1736",
    "type": "Published transcription · Archives of Maryland vol. 28 p. 100 (quoted in Pennsylvania-German Society history)",
    "url": "https://upload.wikimedia.org/wikipedia/commons/0/05/The_Pennsylvania-German_in_the_settlement_of_Maryland_%28IA_pennsylvaniagerm00nead%29.pdf#page=182",
    "description": "Signed by Francis Worley Jr. and other residents; objects to Maryland rule and declares allegiance to Pennsylvania pending legal boundary determination. The signatory’s exact connection to Andrea’s family remains conditional.",
    "person": "francisworley"
  },
  "worleywarrant1736": {
    "title": "Maryland council warrant naming Francis Worley Jr. — 1736",
    "type": "Maryland State Archives · Proceedings of the Council vol. 28 p. 103",
    "url": "https://msa.maryland.gov/megafile/msa/speccol/sc2900/sc2908/000001/000028/html/am28--103.html",
    "description": "Official published record directs issuance of warrants for named people during the Pennsylvania–Maryland boundary dispute. Francis Worley Jr. is expressly named; arrest and conviction have not been established.",
    "person": "francisworley"
  },
  "worleyreward1736": {
    "title": "£10 reward for Francis Worley Jr. — 21 October 1736",
    "type": "Maryland State Archives · council proceedings vol. 28 p. 106, PDF",
    "url": "https://msa.maryland.gov/megafile/msa/speccol/sc2900/sc2908/000001/000028/pdf/am28--106.pdf",
    "description": "The governor’s printed proclamation offers £10 apiece for apprehending Francis Worley Jr. and numerous other people in the colonial border dispute.",
    "person": "francisworley"
  },
  "cresapwar": {
    "title": "Cresap’s War and the disputed boundary",
    "type": "National Park Service historical context",
    "url": "https://www.nps.gov/articles/thomas-cresap-and-maryland-s-colonial-frontier.htm",
    "description": "Context for the dispute between the proprietors of Maryland and Pennsylvania; later survey fixed the Mason-Dixon boundary. No claim Francis participated in violence.",
    "person": "francisworley"
  },
  "miny1799transcript": {
    "title": "Miny — recorded sale on 13 July 1799",
    "type": "Microfilmed court-record typescript · Carter County Wills 1794–1847 · image 5 of 36 · recorded p. 19",
    "url": "https://www.familysearch.org/ark:/61903/3:2:77TV-TJ63?wc=M6Q7-429%3A179632401%2C179932001%26cc%3D1909088&cc=1909088&lang=en&i=4&groupId=1909088",
    "description": "The actual scanned typescript, printed p. 3, was inspected. It records John Powers of Frederick County, VA, selling the enslaved girl Miny and claiming title to her future children to Mary Worley of Carter County, TN, for $133.33. Signatures/witnesses recorded as Mary Humphreys and Abe Henry; Abraham Henry proved the bill in open court at August term 1799; recorded Aug. 22 by clerk George Williams. Original handwritten book not located. Distinguish this Nancy/Hendry-related cluster from the unproven ancestry of Joseph.",
    "person": "johnjosephworley"
  },
  "miny1799book": {
    "title": "Carter County Wills and Inventories 1794–1847 — printed transcript",
    "type": "Published court-record transcript · p. 3, original book p. 19",
    "url": "https://www.familysearch.org/library/books/viewer/705260/?offset=2#page=7&viewer=picture&o=ocr&n=0&q=Worley",
    "description": "Printed transcription was visually checked against the microfilmed typescript. Same underlying record, not independent corroboration. The original spelling Miny replaces the previously reported Minnie. Search of indexable text for Worley returned this entry; incomplete coverage cannot exclude another record.",
    "person": "johnjosephworley"
  },
  "hendryquaker1770": {
    "title": "1770 Crooked Run Quaker wedding — Hendry witnesses",
    "type": "Published family history quoting Hopewell Friends History p. 252",
    "url": "https://www.seekingmyroots.com/members/files/G004431A.pdf#page=188",
    "description": "The Mackeys and Allied Families, p. 178, cites the family column for the Dec. 12, 1770 marriage of Thomas Fernly and Martha Mellson: Deborah Hendry and George Hendry appear as witnesses alongside other Borden relatives. Original certificate and meeting-book page remain to be checked. Presence is not proof of Quaker membership.",
    "person": "deborahborden"
  },
  "kirkbrandywine1720": {
    "title": "John Kirkpatrick in the 1720 Lower Brandywine congregation",
    "type": "Charles Knowles Bolton, Scotch Irish Pioneers (1910), p. 282",
    "url": "https://worcesterhistorical.com/wp-content/uploads/2024/10/scotch-emigration-1718-Charles-Bolton.pdf#page=298",
    "description": "Names John Kirkpatrick among early congregation participants; cites the church history. This is the elder John, reported brother of Hugh, not Hugh’s son John.",
    "person": "hughkirkpatrick"
  },
  "kirkjohncollateral": {
    "title": "John Kirkpatrick, Hugh’s reported brother — land and family documents",
    "type": "Independent documentary genealogy · scans and abstracts",
    "url": "https://caulleyscorner.com/Kirk-Kil/john1687.html",
    "description": "Cites 1720 church purchase, 1722 land survey, 1729 tax list, 1865 Gayley church history p. 10, and 1738 Kent County Delaware will of James Vance, Register of Wills H-I, naming Hannah Killpatrick as wife of John. The 1865 history identifies John as the brother-in-law of Rev. Patrick Vance. The asserted Hugh–elder John brotherhood is secondary evidence.",
    "person": "hughkirkpatrick"
  },
  "kirkchestergenealogy": {
    "title": "Hugh and John: 1722/23 land and the distinction between two Johns",
    "type": "Independent genealogy · linked grant and probate scans",
    "url": "https://www.caulleyscorner.com/kirkpatrick.html",
    "description": "Reports Hugh and another William Kirkpatrick received a 1722/23 Christiana Hundred land grant; distinguishes Hugh’s older brother John (d. 1772) from Hugh’s son John. The researcher rejects several conflated pedigrees and leaves Hugh’s parents unknown. Direct European birth evidence not located.",
    "person": "hughkirkpatrick"
  },
  "franklin1735": {
    "title": "Benjamin Franklin’s 1735 pamphlet — J. Kilpatrick named",
    "type": "Contemporary printed source · Yale Franklin Papers transcription",
    "url": "https://franklinpapers.org/yale?d=-1390021279&page=037a&vol=2",
    "description": "Some Observations on the Proceedings against the Rev. Mr. Hemphill, second edition, Philadelphia: B. Franklin, 1735. The opening identifies a letter from a Presbyterian minister Vance in northern Ireland to his brother-in-law J. Kilpatrick in Pennsylvania. The text was indexed in search; the stable text view may require accepting the publisher’s fair-use notice. This is period evidence of the kinship, not proof of the recipient’s precise identity, Hugh’s parentage or the larger family chain.",
    "person": "hughkirkpatrick"
  },
  "franklin1735catalog": {
    "title": "Franklin’s Hemphill pamphlet — bibliographic record",
    "type": "Wellcome Collection · 1735 second edition",
    "url": "https://content.www.wellcomecollection.org/works/efwqz6ug",
    "description": "Catalog confirms Benjamin Franklin as author and printer, Philadelphia 1735. Full text availability is through ECCO.",
    "person": "hughkirkpatrick"
  },
  "hemphillireland": {
    "title": "Samuel Hemphill and Patrick Vance of Ray, Donegal",
    "type": "Dictionary of Irish Biography · Linde Lunney",
    "url": "https://www.dib.ie/biography/hemphill-samuel-a3919",
    "description": "Vance, minister at Ray, accused Hemphill of unorthodox theology and wrote to a brother-in-law in America. Vance later withdrew the accusation; the dispute reached the Irish synod in 1735. The DIB identifies Ray, not Burt, as Vance’s ministerial charge.",
    "person": "hughkirkpatrick"
  },
  "hemphilllebeau": {
    "title": "The 1735 controversy — Benjamin Franklin and religious freedom",
    "type": "Scholarly book · Bryan Le Beau, Jonathan Dickinson and the Formative Years of American Presbyterianism, p. 46",
    "url": "https://fileserver-az.core.ac.uk/download/pdf/232565450.pdf#page=59",
    "description": "Describes the disagreement in Ireland, Vance’s letter to J. Kilpatrick, Hemphill’s Philadelphia preaching, and Franklin’s personal defense of Hemphill. It is unknown whether Kilpatrick circulated the letter.",
    "person": "hughkirkpatrick"
  },
  "burtarchive": {
    "title": "Burt Presbyterian Church — surviving 1676–1719 session book",
    "type": "Congregation’s official historical records page",
    "url": "https://www.burtpresbyterianchurch.com/historical-records",
    "description": "Original Kirk Session Book of Burt is held at the Gamble Library, Union Theological College, Belfast. Later registers begin in the nineteenth century. The 17th-century book is unusually early and a useful candidate search.",
    "person": "hughkirkpatrick"
  },
  "burtsession": {
    "title": "Burt 1676–1719 — baptism and marriage search",
    "type": "Oliver D. Cresswell’s 1995 register extracts · Ewing Family Association",
    "url": "https://www.ewingfamilyassociation.org/research/KirkSessionBook/Rekirkbook.pdf",
    "description": "Searchable transcription contains Vance surname entries, including Robert Vance marrying Isabella Thomson on May 12, 1696, and James Vance marrying Margaret Gibson July 29, 1708. No exact Kirkpatrick or Kilpatrick surname match found in this transcription. Neither Vance marriage is assigned to Hugh’s family. Variant spellings, other parish records and the manuscript remain to be researched.",
    "person": "hughkirkpatrick"
  },
  "burtchurchhistory": {
    "title": "Burt’s early Presbyterian history",
    "type": "Official congregation history",
    "url": "https://www.burtpresbyterianchurch.com/history",
    "description": "Records Scottish Presbyterian settlement, legal exclusion of nonconformists and Burt’s 1673 foundation; contextualizes the possible migration rather than proving Hugh’s birthplace.",
    "person": "hughkirkpatrick"
  },
  "embreegenealogy": {
    "title": "Elizabeth Worley Carriger Embree — proposed relationship",
    "type": "Contributed genealogy · not proof",
    "url": "https://www.wikitree.com/wiki/Worley-945",
    "description": "Lists Elizabeth (Worley) Embree as child of John and Nancy, and Joseph as another child. This is not independent proof of either relationship; Nancy Hendry’s mother’s will abstract names Nancy’s daughter Elizabeth, but gives no married identity for that Elizabeth.",
    "person": "nancyhendry"
  },
  "embreebible": {
    "title": "Embree family Bible — DAR transcription index",
    "type": "Family Bible Preservation Project · DAR GRC TN:S1:V71 p. 64",
    "url": "https://yanceyfamilygenealogy.org/Family_Bibles_starting_with_letter/C/CARRIGER.pdf#page=2",
    "description": "Index identifies Elihu’s second marriage to Elizabeth Worley Carriger in 1808. Seek the actual family Bible transcription and marriage bond to test the link to Nancy Hendry’s daughter.",
    "person": "nancyhendry"
  },
  "embreeanb": {
    "title": "Elihu Embree — iron manufacturer and abolitionist",
    "type": "American National Biography, Durwood Dunn",
    "url": "https://academic.oup.com/american-national-biography/reference/63042/reference-article-abstract/570362117",
    "description": "Confirms 1808 marriage to Elizabeth Worley, five children with her, Quaker parentage and iron business. Does not identify Elizabeth’s parents.",
    "person": "nancyhendry"
  },
  "embreeemancipator": {
    "title": "The Emancipator — April 30, 1820, first issue",
    "type": "Tennessee Virtual Archive · original publication",
    "url": "https://teva.contentdm.oclc.org/digital/collection/p15138coll18/id/3588/",
    "description": "Digitized original issue of Embree’s antislavery newspaper, with state archive historical note. Prior weekly Manumission Intelligencer; the paper reached roughly 2,000 subscribers and ran until October 1820.",
    "person": "nancyhendry"
  },
  "embreewriting": {
    "title": "Elizabeth and Elihu — enslavement and abolition",
    "type": "Writing Appalachia (University Press of Kentucky, 2020), pp. 47–50",
    "url": "https://academic.oup.com/kentucky-scholarship-online/book/34196/chapter-abstract/289597707",
    "description": "Elizabeth brought enslaved people into her second marriage. Embree sold people in 1809 and purchased them back in 1812 with the objective of emancipation, yet still held a woman and children legally enslaved when he died.",
    "person": "nancyhendry"
  },
  "embreenancy": {
    "title": "Nancy and her children — archival research",
    "type": "Historian Anne G’Fellers Mason, article excerpt on Bunk History",
    "url": "https://www.bunkhistory.org/resources/he-published-the-first-abolitionist-newspaper-in-america-he-was-also-an-enslaver",
    "description": "From records, describes a 1809 deed of trust naming Nancy, Frank, William, Abigail and Sophia as collateral. Elizabeth’s earlier marriage had brought enslaved people into the household. Elihu’s 1820 will tried to provide freedom, housing and education, but legal and financial constraints complicated it. This enslaved Nancy is not Nancy Hendry Worley.",
    "person": "nancyhendry"
  },
  "embreewillindex": {
    "title": "Elihu Embree’s will, January 10, 1820",
    "type": "Washington County Archives public will index · box/file 36/9",
    "url": "https://wctnarchives.org/wp-content/uploads/2018/09/wills-public1.pdf#page=50",
    "description": "Official archive index of the original will; seek the will and the deed of trust. The index is not the full will.",
    "person": "nancyhendry"
  },
  "vancesynod1735": {
    "title": "17 June 1735 — Patrick Vance’s church proceedings in Ireland",
    "type": "Contemporary synod minutes · 1897 printed edition, vol. 2 pp. 208–209",
    "url": "https://archive.org/details/recordsofgeneral02pres/page/208/mode/2up",
    "description": "Records of the General Synod of Ulster, June 1735, Dungannon. The digitized edition’s OCR says Vance acknowledged writing the letter at the request of a visitor from America, saying he aimed to protect the infant church against Hemphill’s teachings. He acknowledged calling Hemphill an instrument of the Devil. Strabane Presbytery objected, and the synod debated the case. The minutes do not name the American recipient in this passage; Franklin’s pamphlet does. Scan and remaining pages 215–223 should be checked for exact wording and further details.",
    "person": "hughkirkpatrick"
  },
  "embreewill1820": {
    "title": "Elihu Embree’s signed will — 10 January 1820, first page",
    "type": "Original Washington County will book 1 · FamilySearch image 83 of 269",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3QSQ-2TMQ-S9",
    "description": "Handwritten county-record copy inspected. Embree identifies Nancy and children Francis (possibly written Frances), Abigail, Sophia, Moriah and John. He directs legal emancipation once the Carriger estate’s claim is extinguished under an agreement with Godfrey and Christian Carriger. He discusses schooling, money, and a small piece of land on his property for Nancy and her family. The will also directs estate surplus toward abolition. These are testamentary instructions, not proof that emancipation was accomplished. The record establishes no parentage for Elizabeth Worley or Joseph.",
    "person": "nancyhendry"
  },
  "embreewill1820end": {
    "title": "Elihu Embree’s will — continuation and probate",
    "type": "Original Washington County will book 1 · FamilySearch image 84 of 269",
    "url": "https://www.familysearch.org/ark:/61903/3:1:S7WF-SVVF-Z9?lang=en&i=83&groupId=1909088",
    "description": "Continuation of the will on the upper left page, with Embree’s date, witnesses and probate entry. Image 84 confirms the first page belongs to this instrument. The signed record copy was inspected; the family relationship to the Worleys is not supplied here.",
    "person": "nancyhendry"
  },
  "vancestavely": {
    "title": "Patrick Vance’s family in Ireland — his grandson William Stavely",
    "type": "Dictionary of Irish Biography · Richey and Woods",
    "url": "https://www.dib.ie/biography/staveley-stavely-william-a8266",
    "description": "Identifies Aaron Staveley’s wife as daughter of Rev. Patrick Vance of Ray, County Donegal; their son William was born in 1743 at Ferniskey, near Kells, County Antrim, and studied at Glasgow in 1760 and later Paisley. Documents the minister’s Irish and Scottish religious network; does not identify Hugh Kirkpatrick or prove his European ancestry.",
    "person": "hughkirkpatrick"
  },
  "vancefasti": {
    "title": "William Stavely — ministerial career and Scottish training",
    "type": "Reformed Presbyterian Church of Ireland, Fasti (2018), p. 27",
    "url": "https://www.rpc.org/wp-content/uploads/2018/04/Fasti-RPCI-2018.pdf#page=27",
    "description": "Church ministerial register identifies Stavely as Patrick Vance’s grandson, ministerial training at Paisley, ordination at Conlig, and imprisonment in 1797–98 on suspicion of United Irishmen sympathies. This is collateral Vance history, not a verified family ancestor.",
    "person": "hughkirkpatrick"
  },
  "vancestavely1989": {
    "title": "The Vance–Stavely marriage of 1741",
    "type": "Reformed Theological Journal (1989), Adam Loughridge, p. 41",
    "url": "https://www.rpc.org/wp-content/uploads/2025/01/RTJ-1989.pdf#page=45",
    "description": "Reports Aaron Stavely married the daughter of Rev. Patrick Vance in 1741; their daughters Esther Agnew and Eliza Cussack emigrated to America. William attended Glasgow University. The family is a specific future research route, not a documented Kirkpatrick birth connection.",
    "person": "hughkirkpatrick"
  },
  "cartermarriageinventory": {
    "title": "Carter County early marriage bonds and books",
    "type": "TNGenWeb inventory of Tennessee State Library & Archives microfilm",
    "url": "https://www.tngenweb.org/carter/marriage-records-inventory-and-access-physical-and-on-line/",
    "description": "Identifies loose marriage bonds and licenses, 1790–1829, TSLA film 59, and marriage books beginning 1796/97. This is an archival finding aid, not proof of Elizabeth’s parentage or even the location of either wedding.",
    "person": "nancyhendry"
  },
  "vancewill1738": {
    "title": "James Vance — 1738 original signed will naming Hannah Kilpatrick",
    "type": "Original loose probate packet · Kent County, Delaware · film 104429236 image 511 of 914",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSR9-HVPK?lang=en&i=510",
    "description": "The photographed handwritten will was directly inspected. James calls Hannah his cousin, identifies her as the wife of John Kilpatrick in Nottingham and leaves her a feather bed and blanket. The will also names cousin George Vance of Chestnut Level and other relatives. This is contemporary evidence tying a Vance relative to a specifically identified John Kilpatrick; it does not name Hugh or establish that Hannah was minister Patrick Vance’s sister. The family’s descent from the Kirkpatricks remains conditional.",
    "person": "hughkirkpatrick"
  },
  "vancewill1738end": {
    "title": "James Vance — 1738 original will, signature and probate",
    "type": "Original loose probate packet · Kent County, Delaware · film 104429236 image 512 of 914",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSR9-HK2W?lang=en",
    "description": "Second photographed leaf with the signed will and probate endorsement, inspected directly. Together with the preceding leaf this identifies the original document and confirms that the bequest to Hannah is part of James Vance’s actual testament, rather than a later family-tree claim.",
    "person": "hughkirkpatrick"
  },
  "vancewilltranscript": {
    "title": "James Vance’s will — transcription with links to Ireland",
    "type": "Independent transcribed probate with original image reference",
    "url": "https://holmes-history.com/donegal/#",
    "description": "The transcription names a minister John Homes near Donegal, uncle Alexander Vance in Londonderry, half-brother Charles Stewart, sister Mary Vance’s children Patrick and Elizabeth, and Hannah Kilpatrick of Nottingham. The key Hannah bequest has been visually corroborated; the remaining names should be checked against the original handwriting. The Patrick named as a child of Mary is not automatically the minister Patrick Vance.",
    "person": "hughkirkpatrick"
  },
  "embreejeforycourt": {
    "title": "Jefory and Jane — the 1806–1807 court files",
    "type": "Official county court case index · RG 5.F.1, boxes 37 and 38",
    "url": "https://wctnarchives.org/wp-content/uploads/2026/06/Judicial-Court-Case-Files-1778-1960-ALL-CASES.xlsx-Sheet1-1.pdf#page=101",
    "description": "The Washington County Archives index (printed pp. 101, 104) identifies Jefory, a Black apprentice, v. Elihu Embree, 1806, box 37; State v. Elihue Embree, 1806–1807, box 38, concerning unlawful beating of Jefory and Jane, a free woman of color. The actual files are not yet examined; these are exact archival retrieval references.",
    "person": "nancyhendry"
  },
  "embreejeforymason": {
    "title": "A historian’s account of Jefory’s suit",
    "type": "Heritage Alliance · Anne G’Fellers-Mason, November 2020",
    "url": "https://www.heritageall.org/2020/11/a-call-for-thorough-and-honest-history/",
    "description": "The historian describes February and May 1806 proceedings over the beating and abuse of a Black apprentice, Jefory, and reports that Embree admitted the beatings. This is a historian’s account of records examined at the county archives, not our own transcription or proof of disposition.",
    "person": "nancyhendry"
  },
  "nancy1830index": {
    "title": "Possible Nancy Embree household — Sullivan County, 1830",
    "type": "Census surname index · NARA M19 roll 175, stamped page 300",
    "url": "https://www.skcensus.com/1830-census-index-sullivan-county-tennessee/",
    "description": "The surname index locates Embree on stamped page 300. Historian Anne G’Fellers Mason reports a woman named Nancy Embree recorded there as free and five other free people of color in her household. Original image and ages/sexes have not yet been checked; identity and relationships remain unproved.",
    "person": "nancyhendry"
  },
  "nancyfreedom2026": {
    "title": "Nancy’s fate remains unresolved — June 2026",
    "type": "Contemporary interview · Heritage Alliance executive director",
    "url": "https://www.aol.com/articles/tennessee-oldest-town-played-role-214816000.html",
    "description": "Katie Edwards told WJHL that no record had established whether Nancy and her family were actually freed. This cautions against treating the conditional will or possible 1830 household as conclusive evidence.",
    "person": "nancyhendry"
  },
  "nancyarchiveguide": {
    "title": "Washington County African American history records",
    "type": "Official county archive finding guide",
    "url": "https://wctnarchives.org/wp-content/uploads/2024/01/website-copy-african-american-history-finding-guide-1.pdf",
    "description": "The archives identify estate and will files, twelve petitions (1815–1930, predominantly freedom petitions), and twelve emancipation bonds (1802–1841). These are targeted record groups to search for the Carriger debt satisfaction, Nancy’s legal emancipation or later disposition.",
    "person": "nancyhendry"
  },
  "embreepaulpapers": {
    "title": "Joseph M. Paul papers, 1810–1829 — Embree correspondence and estate",
    "type": "Historical Society of Pennsylvania · collection 192, formerly Embree Papers",
    "url": "https://www2.hsp.org/collections/manuscripts/0100.htm",
    "description": "About 50 items, including letters and accounts with the Embree brothers from 1817 to 1825. Philadelphia Quaker and abolitionist Joseph M. Paul acted as agent for Elihu’s estate; the collection also contains Paul’s journal and letterbook. These papers may illuminate debt settlement or Nancy’s fate. No images of the correspondence retrieved yet.",
    "person": "nancyhendry"
  },
  "josephwarclaim1876": {
    "title": "Congress authorizes $228 for Joseph Worley — July 19, 1876",
    "type": "U.S. Statutes at Large, 19 Stat. 456, 459 · primary federal legislation",
    "url": "https://www.govinfo.gov/content/pkg/STATUTE-19/pdf/STATUTE-19-Pg456.pdf#page=4",
    "description": "The act directs payment of $228 to Joseph Worley of Hamblen County, Tennessee, under Treasury accounting-officer claims allowed pursuant to the July 4, 1864 law for military stores and subsistence. It strongly supports a potential Union-loyalty and military-supply claim for the same man; identifying the underlying claim and proving actual receipt are still necessary. Not a Southern Claims Commission award merely by inference.",
    "person": "josephworley"
  },
  "josephwarclaim1900": {
    "title": "A later congressional bill for Joseph Worley’s estate — December 5, 1899",
    "type": "Congressional Record · H.R. 1417, 56th Congress, first session",
    "url": "https://www.govinfo.gov/content/pkg/GPO-CRECB-1900-pt1-v33/pdf/GPO-CRECB-1900-pt1-v33-2.pdf#page=42",
    "description": "The House record refers a bill for the estate of deceased Joseph Worley of Hamblen County to the Committee on War Claims. The bill and underlying case papers may include estate or kinship details; the outcome and relationship to the 1876 allowance are not yet established.",
    "person": "josephworley"
  },
  "josephclaimlaw": {
    "title": "1864 federal law governing claims for Union Army supplies",
    "type": "Historical federal statute · 13 Stat. 381",
    "url": "https://encyclopediavirginia.org/primary-documents/an-act-to-restrict-the-jurisdiction-of-the-court-of-claims-july-4-1864/",
    "description": "The act provided an administrative path for payment of military stores or subsistence claims from loyal citizens; subsequently extended to loyal citizens of Tennessee. The statutory reference is in Joseph’s 1876 allowance.",
    "person": "josephworley"
  },
  "josephpatentlead": {
    "title": "1840 straw-cutter patent signed Joseph Worley — possible namesake",
    "type": "United States patent no. 1,643, June 20, 1840 · primary patent record",
    "url": "https://patents.google.com/patent/US1643A",
    "description": "A Joseph Worley of Hawkins County, Tennessee, patented a machine to cut straw, hay, and other animal fodder. Hawkins and Jefferson contributed land to Hamblen County in 1870. This could be the same Joseph, but the inventor’s identity has not been independently established; do not attribute the patent to the ancestor yet.",
    "person": "josephworley"
  },
  "josephclaimsstate": {
    "title": "Tennessee General Claims Commission records, 1868",
    "type": "State Library and Archives · RG 247 · archival finding aid",
    "url": "https://tsla.tnsosfiles.com.s3.amazonaws.com/history/state/recordgroups/findingaids/GENERAL_CLAIMS_COMMISSION_RECORDS_1868.pdf",
    "description": "Six books of claims from Tennessee residents seeking civil-war compensation, including testimony of Union loyalty. This is a potential additional source, not evidence that Joseph appears in it.",
    "person": "josephworley"
  },
  "kempsisters": {
    "title": "Elise Mauldin Paget, A Record of the Ancestry of Annie Pinckney Brown Ledbetter — p. 55 (PDF p. 57)",
    "type": "Archived family genealogy · descendant account",
    "url": "https://www.andersoncounty.scgen.org/library/family%20collections/fc-004.pdf#page=57",
    "description": "Explicitly identifies Judge Jacob Pinckney Reed’s grandparents as Jacob Reed and Sarah Kemp, and says Sarah, Mildred (wife of Jacob’s brother John Reed), and Elizabeth (wife of Reuben Brock) were sisters. This is family research rather than a contemporary birth or marriage record; it names neither their parents nor the people killed. The title page credits Elise Mauldin Paget.",
    "person": "sarahkemp"
  },
  "reed1789deed": {
    "title": "Jacob and Sarah Reed sell 199 acres to John Cobb, August 25, 1789",
    "type": "Published deed abstract and historic plat · Old Pendleton District Messenger, January 2023, p. 7",
    "url": "https://www.oldpendleton.scgen.org/newsletters/2023/2023-01.pdf#page=7",
    "description": "Anderson County Deeds, vol. A, pp. 66–68: Jacob and Sarah Reed convey 199 acres on Broadmouth Creek, waters of the Saluda, for £100 sterling. The article reproduces the land plat. It also cites John Cobb’s 1793 estate inventory (roll 114, book C, p.17), which lists debts involving Jacob Reed and Aaron Broyles. Original deed text has not yet been independently read. This confirms a record target for the Reed couple and their shared neighborhood with the Broyles.",
    "person": "jacobreed"
  },
  "reed1790census": {
    "title": "1790 federal census — Pendleton County, South Carolina, printed p. 82",
    "type": "U.S. Census Bureau historical transcription of original schedule",
    "url": "https://www2.census.gov/prod2/decennial/documents/1790k-03.pdf",
    "description": "Aaron Broyles (indexed Briles, Aron), Millicent Reed and Jacob Reed appear close together. Jacob’s household lists three males aged 16+, three younger males and four free white females; no enslaved people are recorded for the household. Millicent is separately enumerated with three younger males and three free white females. The census does not establish their exact kinship, maiden names or later slaveholding.",
    "person": "jacobreed"
  },
  "kempbroylesgeneanet": {
    "title": "Geneanet, Cain Broyles family profile — candidate maternal grandparents",
    "type": "User-contributed genealogy · secondary research lead",
    "url": "https://gw.geneanet.org/tdowling?lang=en&n=broyles&p=cain",
    "description": "Lists Frances Reed (1769–1841), wife of Aaron Broyles and mother of Cain, as a daughter of Jacob Reed and Sarah Kemp. This is not independent primary proof; the direct parentage of Frances still needs a contemporary record.",
    "person": "fanny"
  },
  "kempdates": {
    "title": "Ancestry public profile of George Reed — Sarah Kemp (Camp) and Jacob Reed",
    "type": "User-contributed genealogy · dates unverified",
    "url": "https://www.ancestry.it/genealogy/records/george-reed-24-1jkfwg",
    "description": "Lists George’s proposed parents as Jacob Reed (1750–1801) and Sarah Kemp (Camp) (1755–1842). Birth and death dates are estimates from a compiled tree, not confirmed vital records.",
    "person": "sarahkemp"
  },
  "kemp1790name": {
    "title": "John Reid and Millicent “Millie” Kemp — Ancestry profile",
    "type": "User-contributed genealogy · identity conflict",
    "url": "https://www.ancestry.com/genealogy/records/john-reid-24-1zwqz0d",
    "description": "Names John Reid’s wife Millicent Kemp, whereas Paget’s manuscript calls her Mildred. The census records a separate Millicent Reed household near Jacob. Do not assume Millicent was Sarah’s middle name or that Mildred and Millicent are the same woman without a direct record.",
    "person": "sarahkemp"
  },
  "kempfsmillicent": {
    "title": "FamilySearch shared tree — Archibald C. Reed profile",
    "type": "User-contributed genealogy · name conflation possible",
    "url": "https://ancestors.familysearch.org/en/PMPH-XD1/archibald-c-reed-sr-1770-1832",
    "description": "Uses Sarah Millicent Camp as Jacob’s wife and lists Frances among Archibald’s siblings. This conflicts with records distinguishing Sarah and a separately enumerated Millicent. The combined name is not accepted as proven.",
    "person": "sarahkemp"
  },
  "kemp1928": {
    "title": "Louise Ayer Vandiver, Traditions and History of Anderson County (1928), pp. 6–8, 176",
    "type": "Published local oral history · retrospective accounts, not contemporary documentation",
    "url": "https://www.seekingmyroots.com/members/files/H010968.pdf",
    "description": "Reports a settler family killed near old Calhoun; the surname varies among accounts (Kemp, Smith, Callahan). O. E. Horton attributed one version to his grandfather Major Aaron Broyles, who reportedly knew the family; Judge J. P. Reed wrote a different version which Vandiver warns may contain fiction. The account describes an enslaving family and a surviving Black child. Later in the book the burial ground is identified as Sally Reed Cemetery. Neither named victims nor their relationship to Sarah is established.",
    "person": "sarahkemp"
  },
  "kemp1923": {
    "title": "Anderson County, Economic and Social (University of South Carolina bulletin no. 126, 1923), Calhoun section",
    "type": "Published local history · earlier retrospective account",
    "url": "https://upload.wikimedia.org/wikipedia/commons/d/d3/Anderson_county%2C_economic_and_social%2C_%28IA_andersoncountyec00john%29.pdf#page=13",
    "description": "Olin D. Johnston, Frank T. Meeks, L. B. Cox and A. M. Bowen report the same local tradition, with uncertainty among the surnames Kemp, Smith and Callahan. They say the cemetery was named for Judge J. P. Reed’s mother, who lived nearby. The 1923 and 1928 accounts may draw on shared oral tradition and are not independent contemporary verification.",
    "person": "sarahkemp"
  },
  "kempgrave": {
    "title": "Anderson County cemetery directory — Kemp family / Sally Reed Cemetery, A235",
    "type": "Genealogical cemetery directory · geographic cross-reference",
    "url": "https://www.cemeteryscgs.scgen.org/SC%20-%20ANDERSON/cemetery-html/anderson4.html",
    "description": "Cross-references the Kemp family burial ground to cemetery A235, Sally Reed, approximately three miles east of Belton. This is a useful location lead, not proof of victim identities. Individual grave locations, inscriptions and public access remain unverified.",
    "person": "sarahkemp"
  },
  "kempgraveholdings": {
    "title": "Anderson County Genealogical Society — Sally Reed Cemetery A235 holdings",
    "type": "Cemetery holdings and reference index",
    "url": "https://www.andersoncounty.scgen.org/library/holdings.html",
    "description": "Lists cemetery A235 about three miles east of Belton. Cemetery survey indexes are a promising follow-up, especially for old fieldstone graves without names.",
    "person": "sarahkemp"
  },
  "kempbrownland": {
    "title": "Vandiver, Traditions and History of Anderson County — Calhoun Academy and the former Kemp land",
    "type": "Published land-ownership tradition · unresolved deed chain",
    "url": "https://www.seekingmyroots.com/members/files/H010968.pdf#page=104",
    "description": "Associates the former Kemp property with the family of Georgia governor Joseph E. Brown and with the Calhoun Academy neighborhood. This suggests researching the former Brown tract’s grant, deed and probate chain; it does not prove the identity of the deceased settlers or Sarah’s interest in that land.",
    "person": "sarahkemp"
  },
  "kempbrockpension": {
    "title": "Reuben Brock Revolutionary War pension application S9285 — September 27, 1832",
    "type": "Transcribed sworn original pension statement · Will Graves, 2010",
    "url": "https://revwarapps.org/s9285.pdf",
    "description": "The 78-year-old Anderson District resident swore he was born in Orange County, North Carolina, served in the North Carolina militia in 1776, and later paid for a substitute because of family obligations. The pension supports the identity and migration of Elizabeth Kemp’s reported husband but does not name Elizabeth, her sisters, or her parents, or establish their involvement in the reported massacre.",
    "person": "sarahkemp"
  },
  "kempbrockfamily": {
    "title": "Carroll County Genealogical Quarterly, Spring 2011 — Brock family and Civil War letters",
    "type": "Genealogical society article · secondary family history",
    "url": "https://www.ccgsga.org/wp-content/uploads/2011/10/CCGS-Spring-2011.pdf#page=5",
    "description": "Identifies Reuben Brock Jr. as Elizabeth Kemp’s husband and names their son William. Provides corroborating family-history evidence for the marriage, not a contemporary marriage record.",
    "person": "sarahkemp"
  },
  "campcandidate": {
    "title": "Elizabeth Camp — proposed parents Thomas Camp and Winifred Starling",
    "type": "Compiled family database · proposed, not established",
    "url": "https://www.bmgen.com/python/bmgen_db.py?f=Individual&x=7123",
    "description": "A compiled pedigree places Elizabeth, wife of Reuben Brock, in Thomas Camp’s family. This is a candidate for research, not an established parent-child relationship. Do not attach Thomas or Winifred to the family tree on this basis.",
    "person": "sarahkemp"
  },
  "camp1798will": {
    "title": "Thomas Camp’s Rutherford County, North Carolina will — January 8, 1798",
    "type": "Published transcription of probate record · original to verify",
    "url": "https://www.bmgen.com/document/pdf/Will_NC_Rutherford_Thomas_Camp_1798.pdf",
    "description": "Names wife Margaret and multiple children, but does not explicitly name Sarah, Mildred, Millicent or Elizabeth. Omission does not establish non-kinship. The will does not corroborate the candidate parents or identify the family in the Calhoun tradition.",
    "person": "sarahkemp"
  },
  "frostbroyles2022": {
    "title": "Cathi Clore Frost, The Broyles Family: The First Four Generations (Germanna Record 22, 2022)",
    "type": "Publisher’s announcement · major sourced genealogy to consult",
    "url": "https://germanna.org/2022/02/08/new-germanna-record-22-published-the-broyles-family/",
    "description": "Historic Germanna describes a 720-page researched genealogy with over 12,000 notes. It is the strongest identified published research target for the Reed–Broyles parentage question. Specific relevant pages and their primary citations have not been obtained.",
    "person": "fanny"
  },
  "frostreader": {
    "title": "A Family Tapestry — January 30–31, 2023, discussion of Frost’s Broyles genealogy",
    "type": "Descendant researcher’s account of a cited publication · indirect evidence",
    "url": "https://afamilytapestry.blogspot.com/2023/01/",
    "description": "Summarizes Frost as identifying Frances as Jacob Reed’s daughter, with Cain as Aaron and Frances’s oldest child. Reports that Judge Jacob Pinckney Reed was the son of Aaron Broyles and Frances’s sister Sally Reed (later White). This potentially links the two narrators of the Kemp tradition even more closely. The original cited evidence in Frost has not yet been inspected; treat the reported parentage as a lead.",
    "person": "fanny"
  },
  "emmalauniv": {
    "title": "Coastal Carolina University — A Faithful Heart: The Journals of Emmala Reed, 1865 and 1866",
    "type": "University publication announcement and diary context",
    "url": "https://www.coastal.edu/news/archivednews/news-article/index.php?id=965",
    "description": "Identifies diarist Emmala Reed as Judge Jacob Pinckney Reed’s daughter and her father as a prominent lawyer, merchant and prewar Unionist. This is a separate collateral-family manuscript source, not evidence identifying the Kemp victims.",
    "person": "fanny"
  },
  "reedwillindex": {
    "title": "Anderson / Pendleton wills index — Reed and Reid",
    "type": "Published testator index · archival research target",
    "url": "https://sampubco.com/wills/sc/scanderson01.htm",
    "description": "Lists Judge Jacob P. Reed, will book 3 p. 767, and Nathaniel Reed, book C p.150. No clear early Jacob Reed will was found in the listed Reed/Reid entries; estate packets, guardianships and deeds remain to be checked. An index absence is not proof an estate never existed.",
    "person": "jacobreed"
  },
  "asakemp1804": {
    "title": "Asa Kemp of Pendleton District — will book A, p. 57; c. 1804",
    "type": "Published probate abstract and state archive index transcription",
    "url": "https://www.oldpendleton.scgen.org/newsletters/1999/1999.pdf#page=136",
    "description": "Names wife Mary and daughters Judah and Martha. This is a separately documented Kemp household in the district. State archives index (S108093, reel 4, frame 139) also names enslaved people Abb, Ned, Will and Winney. No evidence yet links Asa to Sarah or to the victims of the Calhoun tradition.",
    "person": "sarahkemp"
  },
  "asakempindex": {
    "title": "South Carolina archive index transcription — Asa Kemp will and enslaved people",
    "type": "Archive index transcription · S108093 reel 0004 frame 00139",
    "url": "https://www.olddobbers.net/kilpatrick/sckilpatricks.pdf#page=35",
    "description": "Identifies the 1804-era Asa Kemp will, Pendleton District will book A p.57, and lists the names of four enslaved people: Abb, Ned, Will and Winney. Original will needs inspection; Asa’s kinship to Sarah is not established.",
    "person": "sarahkemp"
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
  "summary": "Writing from Tennessee, Roswell tells Nannie that her encouragement and admonitions comfort him in an environment he finds morally difficult. He says he has received and reread her letter almost to the point of memorizing it, hopes for a peaceful return to their Georgia home, and reports a troublesome cough despite gaining thirteen pounds. He asks her to kiss the boys, write frequently and tell him what she has chosen to name their baby. He contrasts his sleeping on the bare ground with her bed at home. A brief reverse-side postscript corrects his own date from January 21 to 22.",
  "pages": "2437–2438",
  "ark": "33SQ-GGYD-9F85",
  "i": 2436
 },
 {
  "date": "January 25, 1863",
  "title": "Thinking of their little boy",
  "summary": "The fifth letter he says he has written, with only one from Nannie received. He writes of the sight of campfires, anxiety about the coming military operations and his hope for survival. He dwells on looking at her picture for hours, thinking of their children, and feeling frustrated and lonely. He asks her parents to write, too. Part of the page and marginal writing are difficult to read; these are not inferred as certain.",
  "pages": "2439",
  "ark": "33S7-9GYD-9FH9",
  "i": 2438
 },
 {
  "date": "February 14–16, 1863",
  "title": "A letter across a weekend",
  "summary": "Over a rainy weekend, he begins a letter from camp and repeatedly interrupts it to perform official duties, including chairing a court-martial. By Monday he reports a headache but says he weighs 152 pounds, nearly twenty pounds more than at the start of January. He repeatedly asks whether Nannie desires their reunion as much as he does; his loneliness and doubts seem to occupy him. He begs for more letters, notes that he has sent nine and received three, and asks for the baby’s name. He describes keeping a diary and considers mailing pages home so they will not be lost, asks about other family members and says he rereads all three of her letters frequently.",
  "pages": "2440–2442",
  "ark": "33SQ-GGYD-9F4C",
  "i": 2439
 },
 {
  "date": "March 15, 1863 · damaged",
  "title": "Hoping the war will end",
  "summary": "The torn letter records Roswell’s return to camp, a hard chill and suffering as he slept without straw. He describes continued conscription duties, expensive food and uncertainty about being sent forward to combat. He urges Nannie to sustain her faith and pray they will soon reunite. A large physical tear destroys some words and clauses; no complete reconstruction is possible from this copy alone.",
  "pages": "2468–2469",
  "ark": "33S7-9GYD-9X1K",
  "i": 2467
 },
 {
  "date": "March 22, 1863",
  "title": "A Sunday far from home",
  "summary": "Roswell worries that a hundred-dollar interest-bearing Treasury note might not have reached Nannie. He describes his modest Sunday meal of bread, boiled beef, butter and molasses, unusual variety for camp, and says he sleeps on bare ground using two blankets. He reports wartime rumors and optimistic predictions about Confederate prospects, which must be read as his beliefs rather than confirmed events. He is disappointed when a letter does not come, reminisces about their recent visit and their walk together to a shanty and brickyard, and sends affection to the children.",
  "pages": "2456–2458",
  "ark": "33S7-9GYD-9FMG",
  "i": 2455
 },
 {
  "date": "June 26, 1863",
  "title": "After a difficult week",
  "summary": "Writing after several days of fighting, Roswell recounts danger, soaked clothes and blankets, hunger, sleeplessness and the fearsome sound of artillery. He describes having survived and makes no secret of the losses and hardships of battle; his battlefield claims are a participant’s account, not independently verified. He writes from the pulpit of a Methodist church, expresses gratitude for his survival, pleads for more letters from Nannie, and sends affection to the boys and regards to her parents.",
  "pages": "2449–2451",
  "ark": "33S7-9GYD-9FWV",
  "i": 2448
 },
 {
  "date": "July 9, 1863",
  "title": "News after the retreat",
  "summary": "He describes an exhausting retreat in almost continuous rain, periods without proper food or sleep, and distress at seeing the dead buried hastily. He has become pessimistic about Confederate prospects, although he repeats rumors of military plans that were not necessarily correct. His diary and trunk have been lost. Grateful to have survived, he reports that he is unwell and begs Nannie to write, closing with devotion to her and the children.",
  "pages": "2432–2433",
  "ark": "33SQ-GGYD-9XR6",
  "i": 2431
 },
 {
  "date": "Undated surviving signed page",
  "title": "A dream of Nannie",
  "summary": "This surviving signed page responds to Nannie’s question about his feelings for her. He calls her the dearest person in his life and recounts briefly dreaming of being reunited with her during the retreat, only to wake to the reality of war. He asks again why she does not write. The surviving address points to the same general period as the July correspondence, but the opening, date and relationship to other pages are uncertain.",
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
      ],
      [
        "Arizona residence",
        "Confirmed by family recollection; dates still to be determined"
      ]
    ],
    "sources": [
      "betty",
      "kirby",
      "census1940",
      "betty1966notice",
      "warnie1966notice",
      "blanton1960",
      "oregon1950bertha"
    ],
    "stories": [
      {
        "title": "Community life in St. Joseph",
        "text": "Betty’s obituary remembers her as a leader in the dental auxiliary and Eugene Field school PTA. She sang with the Moila Moppettes kitchen band, performing as Minnie Pearl and playing a kazoo and washtub. She was active in Family Worship Center and Women’s Aglow.",
        "sources": [
          "betty"
        ]
      },
      {
        "title": "Faith and volunteer service",
        "text": "Betty’s obituary describes religious participation, leadership in the dental auxiliary and the school PTA, and musical performances for the community. Her faith included prayer groups, Family Worship Center and Women’s Aglow. These are documented activities, not an inference about the whole family’s beliefs.",
        "sources": [
          "betty"
        ]
      },
      {
        "title": "The Arizona years",
        "text": "Family oral history confirms that Betty lived in Arizona. Her father’s 1966 Arizona Republic death notice names her as his daughter and identifies his wife Bertha and eight children. The precise dates of Betty’s Arizona residence are still unknown; the court opinion places Warnie in Phoenix by 1958. Her mother’s 1950 census supplemental answers put Bertha in Phoenix in 1949 and the parents in Redmond, Oregon the following April. Betty was not listed in that Oregon household, so her location at that date is not established.",
        "sources": [
          "betty1966notice",
          "warnie1966notice",
          "blanton1960",
          "oregon1950bertha"
        ]
      }
    ],
    "places": [
      "mount-sterling",
      "new-boston",
      "fairfield",
      "sarcoxie",
      "st-joseph",
      "phoenix-area"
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
    "bio": "Betty’s father. Three indexed censuses connect the family: in 1910 and 1920, Warnie lived with William and Inness in Kentucky; in 1940, he lived with wife Bertha and their daughter Betty Jean in Ohio. Birth estimates differ across sources, but the family relationships correspond closely. A 1922 local newspaper reports that Warnie was a deputy sheriff involved in events surrounding his father’s death; the report explicitly names him as Harrison’s brother and Will Blanton’s son. A 1960 Ohio appellate decision concerns a same-name defendant with matching age, Ashland-area police background and Phoenix residence. A June 1966 Arizona Republic death-notice index explicitly identifies Betty Kingsley as his daughter and Bertha as his wife, and lists all eight children. The court defendant’s unusual name, age, earlier police work, Phoenix residence and eight children match. The identification is very strongly supported; no prison record has yet been obtained. The 1950 Redmond, Oregon census lists a Kentucky-born motel manager indexed as Warren H. Blanton, age 50, with Bertha M. and two daughters whose identities match the 1966 notice. Bertha reported 1949 residence in Phoenix. This documents a previously unknown Oregon chapter.",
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
        "1935 Kentucky → 1940 Ohio → 1949 Phoenix (Bertha’s reported residence) → 1950 Redmond, Oregon → by 1958 Phoenix"
      ],
      [
        "1922 occupation",
        "Deputy sheriff, according to contemporary news reports"
      ],
      [
        "1958–60 court record",
        "Very strongly supported identity; conviction of first-degree manslaughter affirmed in 1960"
      ],
      [
        "Arizona",
        "Phoenix resident by December 1958; death notice published there June 30, 1966"
      ],
      [
        "1950 occupation",
        "Motel manager · Ken-Mar Auto Court, Redmond, Oregon (census name indexed Warren H.)"
      ]
    ],
    "sources": [
      "betty",
      "blanton",
      "census1940",
      "warnie1910",
      "warnie1920",
      "warnieobit",
      "warnieprofile",
      "blanton1922",
      "blanton1922scan",
      "blanton1960",
      "williamjr1922",
      "warnie1966notice",
      "warnie1966scan",
      "oregon1950warnie",
      "oregon1950bertha",
      "oregon1950image",
      "oregon1950nara",
      "kenmar1954"
    ],
    "places": [
      "magoffin",
      "hunnewell",
      "mount-sterling",
      "fairfield",
      "phoenix",
      "grayson",
      "phoenix-area",
      "redmond-oregon"
    ],
    "stories": [
      {
        "title": "1922: the death of his father and the Herron case",
        "text": "Contemporary reports describe a dispute in Carter County connected with an arrest attempted by Deputy Warnie Blanton. His father William was killed on July 15. Paul Herron was acquitted in December after a self-defense claim. On December 9, Harrison Blanton killed Herron and was charged with murder. Warnie and brother Erna were subsequently arrested on allegations of being accessories. The reported charges are not convictions; the later outcomes are not yet located. Newspapers disagree on several minor particulars.",
        "sources": [
          "blanton1922",
          "blanton1922scan"
        ]
      },
      {
        "title": "1958–1960: Ohio court case — very strongly supported identification",
        "text": "In State v. Blanton (1960), a defendant of this unusual name was described as a former Ashland police officer, married father of eight and Phoenix resident involved in real estate, auctions and livestock. A dispute involving business associates culminated in the December 8, 1958 death of William Kenneth Hall. Blanton was indicted for second-degree murder, pleaded not guilty and asserted self-defense. A three-judge panel convicted him of the lesser offense of first-degree manslaughter, sentencing him to one to twenty years. The appeal was unsuccessful on February 11, 1960. The court emphasized conflicting testimony; this is a judicial outcome, not a claim that every allegation is true. The independently indexed 1966 Arizona Republic death notice names his wife Bertha, Betty Kingsley and the other seven children; the court likewise describes a married father of eight living in Phoenix. This is a very strong identity correlation, but the original notice and prison records remain to be checked.",
        "sources": [
          "blanton1960",
          "warnieobit",
          "warnie1966notice"
        ]
      },
      {
        "title": "Another family tragedy in 1922",
        "text": "Only months after their father’s reported death, a 15-year-old William Blanton died of typhoid fever in Grayson on October 9. His death certificate records William Blanton and Ennis Phiffs as parents and Warnie Blanton as informant. This contemporary record independently links Warnie and the Blanton–Phipps household.",
        "sources": [
          "williamjr1922"
        ]
      },
      {
        "title": "Kentucky, Ohio, Arizona and Oregon: tracing the moves",
        "text": "Family recollection confirms Betty lived in Arizona and remembers frequent, sometimes abrupt moves. The 1940 census places the household in Ohio, with 1935 residence in Mount Sterling, Kentucky. The 1950 census records Bertha’s 1949 residence in Phoenix, Arizona, and the couple in Redmond, Oregon, on April 18, 1950. Both worked at the Ken-Mar Auto Court. Warnie is indexed as Warren H. (age and Kentucky birthplace match; wife and two daughters match the later notice). The handwriting appears consistent with the index, but whether this was a census-taker error, alternate name or other circumstance is unknown. The 1960 court opinion states he was already a Phoenix resident when the 1958 homicide occurred. Thus the later homicide cannot explain the first known Arizona move. The reasons for earlier moves, any fugitive status, and precisely when Betty lived in Arizona are not established.",
        "sources": [
          "census1940",
          "oregon1950warnie",
          "oregon1950bertha",
          "oregon1950image",
          "blanton1960",
          "warnie1966notice"
        ]
      }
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
    "bio": "Betty’s mother. The 1940 census identifies Bertha as Warnie’s wife; a 1928 Kentucky birth registration supports the maiden name Adkins. Her reported birth, marriage and death dates are from a shared family tree, not yet verified from original vital records. In the 1950 federal census, she was a motel worker in Redmond, Oregon, and reported Phoenix as her residence one year earlier.",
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
      ],
      [
        "1949 residence",
        "Phoenix, Maricopa County, Arizona (1950 census supplement)"
      ],
      [
        "1950 occupation",
        "Maid service at Ken-Mar Auto Court, Redmond, Oregon"
      ]
    ],
    "sources": [
      "betty",
      "bertha1940",
      "berthabirth",
      "berthaprofile",
      "census1940",
      "warnie1966notice",
      "oregon1950warnie",
      "oregon1950bertha",
      "oregon1950image",
      "oregon1950nara",
      "kenmar1954"
    ],
    "places": [
      "mount-sterling",
      "fairfield",
      "phoenix",
      "phoenix-area",
      "redmond-oregon"
    ],
    "stories": [
      {
        "title": "Working at the Ken-Mar Auto Court",
        "text": "The 1950 schedule records both spouses as motel workers on their own account, each with 112 hours in the preceding week. Bertha was recorded doing maid service; her husband managed the motel. Her supplemental answers report a Phoenix residence in 1949. Two daughters were in the household, consistent with the later obituary index. No claim is made that Betty was in this Oregon household or that the couple owned the property.",
        "sources": [
          "oregon1950bertha",
          "oregon1950warnie",
          "oregon1950image",
          "kenmar1954"
        ]
      }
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
    "dates": "c. 1870–1875 · died 1922 (strongly supported)",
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
    "bio": "The 1910 and 1920 census indexes identify William and Inness as Warnie’s parents. Their 1893 marriage and a son’s 1961 death certificate corroborate the couple. An 1880 Magoffin County census lists a nine-year-old William A. Blanton, son of James H. and Lear, which supports the proposed parentage but has a conflicting middle initial. A cemetery index for William Benjamin “Willie” Blanton records 1870–1922; his own original adult death certificate is still sought. Newspapers report that William Blanton died July 15, 1922 in a violent altercation near Wilson Creek, Carter County; the local article explicitly identifies his son Warnie as a deputy sheriff. The relationship and death year agree with the census and cemetery evidence.",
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
        "Death",
        "July 15, 1922 · near Wilson Creek, Carter County (newspaper reports)"
      ],
      [
        "Possible parents",
        "James H. Blanton and Lear Hensley — verify William A. vs William Benjamin"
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
      "claudecert",
      "william1880",
      "williamgrave",
      "blanton1922",
      "blanton1922scan",
      "williamjr1922"
    ],
    "note": "The 1880 census is excellent evidence of this household but not conclusive of the identity of the adult William Benjamin. Do not confuse an attached death certificate for another William with the father.",
    "places": [
      "magoffin",
      "hunnewell",
      "ashland",
      "grayson"
    ],
    "stories": [
      {
        "title": "The 1922 Carter County tragedy",
        "text": "William died in July following a disturbance and attempted arrest involving his son, Deputy Warnie. Paul Herron was tried for the killing and acquitted after claiming self-defense. In December, William’s son Harrison killed Herron and was indicted. No later verdict for Harrison or the separately accused brothers has been found. Newspaper reports are not an independent death certificate.",
        "sources": [
          "blanton1922",
          "blanton1922scan"
        ]
      },
      {
        "title": "The other William Blanton death certificate",
        "text": "Kentucky certificate 21433 is for the teenage son, not the adult father who reportedly died in July 1922. It corroborates the parents William Blanton and Ennis Phipps and names Warnie as informant. The adult William’s own certificate remains a priority.",
        "sources": [
          "williamjr1922"
        ]
      }
    ]
  },
  {
    "id": "iness",
    "name": "Inness “Annie” Phipps",
    "dates": "1879–1925",
    "branch": "b",
    "x": 970,
    "y": 330,
    "status": "Strongly supported",
    "parents": [
      "john",
      "amanda"
    ],
    "parentLead": false,
    "spouse": "william",
    "bio": "The 1880 census records an infant daughter Inna Phipps, age seven months, living with John M. and Amanda in Magoffin County. Innis married Willie Blanton in 1893. Census records in 1910 and 1920 connect Inness (also recorded as Anice and Ines) to Warnie. A 1925 Kentucky death index records Inness Blanton in Boyd County. Her mother’s maiden name, Amanda S. Jenkins, is now independently corroborated by two birth indexes and the original death certificate of her sister Loretta (Maretta) Tackett. The Flying Feather nickname is still unverified.",
    "facts": [
      [
        "Birth",
        "November 8, 1879 · Magoffin County (reported)"
      ],
      [
        "Death",
        "June 3, 1925 · Boyd County, Kentucky (indexed)"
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
        "John M. Phipps and Amanda S. Jenkins · 1880 household and sibling records"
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
      "claudecert",
      "amanda1880",
      "amanda1874",
      "amanda1875",
      "maretta1915",
      "williamjr1922"
    ],
    "note": "The 1880 census places Inna with the couple; the 1893 marriage and later censuses support the family identity. Her own 1925 death certificate is still sought. Other independent records directly document Amanda’s maiden name.",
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
    "parentLead": false,
    "status": "Documented",
    "spouse": "nannie",
    "bio": "The father named in Worley's 1932 death certificate. Tennessee's archives identify Roswell E. Kingsley as a Confederate captain in Company G, 4th Georgia Cavalry, and preserve his letters to his wife during the Civil War. An original War Department report confirms his rank and regiment. A certified marriage record gives his wedding date as October 24, 1857. The University of Tennessee finding aid identifies Chester and Emeline Kingsley as Roswell’s parents and gives birth June 8, 1837, South Carolina, and death October 21, 1876. Two independent sets of original Anderson District documents now establish his paternal connection: an 1846 conveyance names Erasmus R. Kingsley with siblings Eugene and Frances as Chester’s minor heirs, and guardian payment accounts repeatedly identify E. R. Kingsley and the other two wards as children of deceased Chester. Combined with the UT archival biography and his later recorded name, this is compelling identity evidence.",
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
      ],
      [
        "Father",
        "Chester Kingsley — documented in 1846 partition conveyance and guardianship receipts"
      ],
      [
        "Orphaned",
        "Both parents died by 1846; Dr. O. R. Broyles represented the three minor heirs"
      ],
      [
        "Heirs named",
        "Erasmus R., Eugene, and Frances E. Kingsley"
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
      "roswellparents",
      "chesterheirs",
      "chesterbrock",
      "chesterpayments",
      "chesterpayments2",
      "utclosure",
      "utcopy",
      "josephworleywill",
      "josephworleycodicil"
    ],
    "note": "The 1846 land conveyances explicitly name Erasmus R. Kingsley as a minor heir of Chester; subsequent receipts identify his deceased father. UT’s biographical note identifies him as Roswell Erasmus and names his mother Emeline. The paternal link is now supported by direct contemporary evidence; the maternal identity still rests on correlated archival and family evidence.",
    "stories": [
      {
        "title": "Courtship, travel and trade",
        "text": "The UT catalog contains his letter seeking permission to marry a Worley daughter in 1857, travel correspondence in 1858, Civil War letters and correspondence about his Dallas business in 1868. These offer a fuller picture than his military service alone; manuscripts still need to be obtained.",
        "sources": [
          "ut1",
          "ut2"
        ]
      },
      {
        "title": "Orphaned heir: the 1846 court case",
        "text": "When Chester died in 1846, his three children were named as minors in a real-estate division proceeding. The sale deeds specify the 32-acre Trussell tract (half belonged to Chester) and 281-acre Brock tract, among others. Dr. O. R. Broyles represented the children and signed receipts for their inheritance from 1848 through 1855. The cumulative sum in the later equity ledger is $7,613.71 for the three wards together — not Roswell’s individual share. In the records Roswell appears as Erasmus R. or E. R. Kingsley, consistent with the name Erasmus in his childhood household and Roswell Erasmus in later archival records.",
        "sources": [
          "chesterheirs",
          "chesterbrock",
          "chesterpayments",
          "chesterpayments2"
        ]
      },
      {
        "title": "Executor for his father-in-law",
        "text": "Joseph Worley’s 1875 original will names Roswell E. Kingsley as one of three executors, alongside William J. Donaldson and H. S. Worley. The document explicitly identifies Joseph’s daughter Nannie by her married name. The estate administration records may contain more of Roswell’s own writing.",
        "sources": [
          "josephworleywill",
          "josephworleycodicil"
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
    "status": "Documented · both parents identified",
    "spouse": "roswell",
    "bio": "Nannie was the wife of Roswell Kingsley and the mother identified on Worley's death certificate. In 1914 she applied for a Confederate widow's pension in Greene County, Tennessee, providing her husband's wartime letters and other documents as evidence. UT’s separate family-letter collection includes her own correspondence and gives her birth as March 19, 1842, and death as June 14, 1916. Her father Joseph Worley is now directly documented by his original February 9, 1875 will, in which he names her among his children using her married name. Her 1916 North Carolina death record independently identifies her father as Joseph A. Worley and mother as Jane Kirkpatrick. At age eight she was enumerated in their 1850 Jefferson County household.",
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
      ],
      [
        "Father",
        "Joseph Worley — named in original 1875 will"
      ],
      [
        "Mother",
        "Jane Kirkpatrick — identified in 1916 civil death record"
      ],
      [
        "Childhood",
        "Near Bulls Gap, Tennessee (historic obituary transcription)"
      ],
      [
        "Died",
        "June 14, 1916 · Providence Township, Mecklenburg County, North Carolina"
      ],
      [
        "Buried",
        "June 17, 1916 · Greeneville, Tennessee"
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
      "worleyparent",
      "tslaorder",
      "josephworleywill",
      "josephworleycodicil",
      "josephworleyabstract",
      "worleybrown1834",
      "worleystuartbio",
      "nannieobit1916",
      "nanniedeath1916",
      "nanniedeathimage",
      "worleycensus1850",
      "janebrown1823"
    ],
    "note": "The 1875 will and 1916 death record independently support Joseph; the death record expressly names Jane Kirkpatrick as mother. The 1850 household and two marriage entries corroborate this. The newspaper transcription has a conflicting date; the civil death entry is stronger.",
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
        "title": "Parents identified by will and death record",
        "text": "Joseph’s 1875 original will names Nannie J. Kingsley and her husband as executor. The 1850 census index identifies an eight-year-old Nancy in the household of Joseph and Jane. Nannie’s 1916 death certificate index identifies Joseph A. Worley and Jane Kirkpatrick as her parents. Jane’s marriage to John Brown in 1823 and Joseph Worley’s marriage to Jane Brown in 1834 explain the different surnames. Maria Gaines was reported as the grandmother of Nannie’s nephew George Stuart and may represent an earlier marriage; Nannie’s own record names Jane.",
        "sources": [
          "josephworleywill",
          "nanniedeath1916",
          "worleycensus1850",
          "janebrown1823",
          "worleybrown1834",
          "worleystuartbio"
        ]
      }
    ],
    "places": [
      "greeneville",
      "jefferson",
      "bulls-gap",
      "providence-nc",
      "bent-creek"
    ],
    "parents": [
      "josephworley",
      "janekirkpatrick"
    ],
    "parentLead": false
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
    "bio": "The 1880 census records John M. Phipps, age 44, with wife Amanda and their infant daughter Inna in Magoffin County. Kentucky genealogical research identifies him as a Union veteran of Company D, 45th Kentucky Mounted Infantry; a pension application reportedly dates to September 1872. His marriage to Amanda is independently preserved in family knowledge. His earlier parents and the original pension file remain to be verified. Two federal records now independently confirm his Union Army service: the 1890 veterans schedule and the original Veterans Administration master index card. The latter records birth January 15, 1835, enrollment September 2, 1863, discharge December 24, 1864, and death April 7, 1907.",
    "facts": [
      [
        "Proposed relationship",
        "Betty's paternal great-grandfather"
      ],
      [
        "Military service",
        "Union Army · Private, Co. D, 45th Kentucky Infantry (September 1863 – December 1864)"
      ],
      [
        "Research lead",
        "Civil War pension application"
      ],
      [
        "Birth and death",
        "January 15, 1835 – April 7, 1907 (VA card; earlier compiled birth date varies)"
      ],
      [
        "Pension identifiers",
        "XC 2678543; WC 646831, from original VA card"
      ]
    ],
    "sources": [
      "phipps",
      "phippsparents",
      "iness1880",
      "johnva",
      "john1890",
      "amanda1880",
      "amanda1874",
      "amanda1875",
      "maretta1915",
      "deewhite1948"
    ],
    "note": "The original pension index supplies case identifiers XC 2678543 and WC 646831. The full pension file may contain marital declarations, affidavits, children’s names and records of prior spouses; it has not yet been obtained. The 1835 birth date on the card differs a little from compiled dates.",
    "places": [
      "magoffin",
      "morgan-county",
      "elliott-county"
    ],
    "stories": [
      {
        "title": "Union veteran — primary record found",
        "text": "The VA master index card records his rank, unit, Kentucky residence, enrollment and discharge dates, birth and death. The 1890 veterans schedule places him in Morgan County and names the same company and regiment. The full pension application is the next target.",
        "sources": [
          "johnva",
          "john1890"
        ]
      }
    ]
  },
  {
    "id": "amanda",
    "name": "Amanda S. “Mandy” Jenkins",
    "dates": "Born c. 1851",
    "branch": "b",
    "x": 970,
    "y": 148,
    "status": "Strongly supported",
    "spouse": "john",
    "bio": "Amanda S. Jenkins was 19 in the 1870 Elliott County census in the household of Samuel Jenkins and his wife, indexed as Emerine, with her siblings. The same family appears in Morgan County in 1860. Ten years later she was 29, wife of John M. Phipps and mother of infant Inna. Elliott County birth registrations for two daughters and a 1915 death certificate corroborate her maiden name. The 1848 marriage register proves Samuel H. Jenkins married America Adkins, confirming the couple’s identity, and their son John’s 1928 death certificate names both. The census series strongly supports Amanda’s parentage, though no explicit birth or death record naming her parents has yet been found. Family tradition remembers Amanda as Flying Feather, but the nickname and Native ancestry remain unverified.",
    "facts": [
      [
        "Birth",
        "c. 1851 · Kentucky; age 19 in 1870 and 29 in 1880"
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
        "Amanda S. Jenkins · 1874 and 1875 birth indexes and daughter’s 1915 original death certificate"
      ],
      [
        "Oral history",
        "“Flying Feather” — not yet independently verified"
      ],
      [
        "Possible parents",
        "Samuel H. Jenkins and America V. Adkins — strongly supported by correlated census and family records"
      ],
      [
        "Dawes card 3212",
        "Different woman; age and household are inconsistent"
      ],
      [
        "1880 census classification",
        "White; does not establish or exclude distant Native ancestry"
      ],
      [
        "Occupation in 1870",
        "Keeping house in her parents’ Elliott County household"
      ]
    ],
    "sources": [
      "phipps",
      "dawes",
      "iness1880",
      "inessprofile",
      "amanda1880",
      "amanda1860",
      "amanda1874",
      "amanda1875",
      "maretta1915",
      "deewhite1948",
      "amandatree",
      "guionmiller",
      "jenkins1850",
      "jenkins1870",
      "jenkinsmarriage1848",
      "johnjenkins1928",
      "jenkins1880"
    ],
    "note": "The 1860 and 1870 censuses place Amanda in the same family, and her 1870 and 1880 ages match exactly. This is strong correlated evidence of her parentage, not an explicit vital record of Amanda’s birth. Dawes card 3212 refers to a different Amanda Jenkins. No Native ancestry or tribal citizenship has yet been established.",
    "places": [
      "magoffin",
      "morgan-county",
      "elliott-county"
    ],
    "parents": [
      "samueljenkins",
      "americajenkins"
    ],
    "parentLead": true,
    "stories": [
      {
        "title": "A daughter’s death certificate preserves her name",
        "text": "Loretta Tackett, born January 16, 1876, died from childbirth in Magoffin County on November 1, 1915. Her original certificate names both parents, John M. Phipps and Amanda Jenkins. The 1880 household includes a daughter Maretta of approximately the same age; the spelling variation is consistent with other recorded family names.",
        "sources": [
          "maretta1915",
          "iness1880"
        ]
      },
      {
        "title": "The Flying Feather investigation",
        "text": "The oral history has been preserved across multiple generations. The particular Dawes family previously suggested does not match ours: its Amanda was about 30 when our Amanda would have been about 50. A different collection, the Eastern Cherokee applications of 1906–1909, may include useful family testimony, even in claims that were denied. No matching application or historical evidence for the nickname has been found yet.",
        "sources": [
          "dawes",
          "guionmiller",
          "amanda1880"
        ]
      },
      {
        "title": "Amanda in the summer of 1870",
        "text": "At age 19 she was recorded keeping house. Her sister Maranda, 17, also kept house; Benjamin, 14, worked on the farm. Four younger children were at home. Samuel owned real estate valued at $600 and personal property at $200. This is a snapshot of the family about four years before Amanda’s first documented birth registration with John Phipps.",
        "sources": [
          "jenkins1870",
          "amanda1874"
        ]
      }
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
    "status": "Strongly supported · ancestry lead",
    "bio": "The 1878 Bradford County history identifies Wareham and Urania’s son Chester B. Kingsley, who moved south. That independently corroborates the compiled pedigree. The 1928 Anderson County history remembers him as a cabinetmaker from the Northeast, married to a Broyles woman, who built a house at the fork of Hencoop and Cherokee creeks. UT’s finding aid names Chester and Emeline as Roswell’s parents. The original birth and marriage records are still sought. A 1913 Bradford County history also lists Chester B. in Wareham’s family and states he moved south. The rare matching name, migration and 1928 South Carolina biography make this identification strong; a Pennsylvania probate or South Carolina deed would make it more definitive. His 1846 estate conveyances identify three minor heirs — Erasmus R., Eugene and Frances E. — with Dr. O. R. Broyles acting for them. The court authorized a land partition and public auction. The original records identify several numbered parcels and specifically describe the Brock tract (281 acres) and the Trussell tract (32 acres, half Chester’s).",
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
      ],
      [
        "Children named by court",
        "Erasmus R., Eugene, Frances E. Kingsley"
      ],
      [
        "Brock tract",
        "281 acres on Cherokee Creek; Joshua S. Acker purchase $662"
      ],
      [
        "Trussell tract",
        "32 acres, half owned by Chester; bought by George Mattison"
      ],
      [
        "Inheritance",
        "$7,613.71 cumulative ledger receipt for all three wards, 1855"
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
      "shadygrove",
      "heverly1913",
      "chesterheirs",
      "chesterbrock",
      "chesterpayments",
      "chesterpayments2",
      "ctprobateindex",
      "ctprobatemilford",
      "luzernedeedcatalog",
      "luzernegrantor46",
      "darcriteria",
      "dargrs",
      "warehamKeeler",
      "susquehanna344",
      "warehamconstable"
    ],
    "spouse": "emeline",
    "parents": [
      "wareham",
      "urania"
    ],
    "parentLead": true,
    "places": [
      "shady-grove",
      "creek-fork"
    ],
    "stories": [
      {
        "title": "The estate of Chester Kingsley, 1846–55",
        "text": "The three children were minors when their father died. Their guardian’s signed receipts in Anderson’s equity ledger account for money distributed from their father’s real estate. Deeds identify the Brock tract on Cherokee Creek and the Trussell tract in Anderson and Abbeville districts. This is primary proof of the Roswell-to-Chester link, and a new route to locating Chester’s actual land, in addition to the 1928 history describing his home at the Hencoop and Cherokee creek fork.",
        "sources": [
          "chesterheirs",
          "chesterbrock",
          "chesterpayments",
          "chesterpayments2"
        ]
      },
      {
        "title": "The missing Mayflower link",
        "text": "The two Bradford histories identify Wareham’s son Chester B., who moved south; South Carolina history recalls a northeastern cabinetmaker of that name. A direct contemporary record connecting them is still missing. The Connecticut archive index did not list Wareham under that spelling. Future searches should include Luzerne/Bradford, Pennsylvania deeds and deeds or church records in Connecticut. A visual search of the early Luzerne grantor index found Nathan Kingsley entries (printed p. 46), but no Chester or Wareham entry on that page; this limited search does not establish their absence from county records.",
        "sources": [
          "bradford",
          "heverly1913",
          "chesterhistory",
          "ctprobateindex",
          "luzernegrantor46",
          "luzernedeedcatalog"
        ]
      },
      {
        "title": "New route to a contemporary record",
        "text": "The 1878 Wyalusing account also identifies Wareham’s daughter Lydia, wife of Jabez Brown, a carpenter who lived in Oswego, and brother Roswell (later Standing Stone). The Carolina history describes Chester traveling south as a cabinetmaker. Search Wareham’s Connecticut-title transactions, collateral family estates, and the 1798–1820 period in Pennsylvania and New York. The family connection is strong but still unproved by a contemporaneous parent–child record. Wyalusing officers in the county history list Wareham as constable in 1792 and 1797, close to Chester’s reported birth year. This helps narrow the location and dates of the relevant records.",
        "sources": [
          "bradford",
          "heverly1913",
          "chesterhistory",
          "warehamKeeler",
          "susquehanna344",
          "warehamconstable"
        ]
      }
    ],
    "note": "The Chester-to-Wareham link is supported by correlated historical accounts but is not established by a contemporary record. The diagram marks this relationship as proposed; the links above and below it have different evidentiary strengths."
  },
  {
    "id": "emeline",
    "name": "Frances Emeline Broyles",
    "dates": "1812–1845",
    "branch": "k",
    "status": "Strongly supported",
    "bio": "UT’s finding aid names Emeline Kingsley as Roswell’s mother. Compiled records identify her as Frances Emeline Broyles, daughter of Cain Broyles and Lucinda Nash. The Shady Grove cemetery record and 1928 local history corroborate the Kingsley–Broyles marriage. The direct primary link to Cain has not yet been established. The 1846 Chester estate deeds name her husband’s three minor children. Although the deeds do not name their mother, the UT archival biography identifies Emeline as Roswell’s mother. The connection to Cain is still under review. A descendant’s 1993 research inquiry in the Old Pendleton Genealogical Society newsletter likewise identifies Emeline as Cain’s daughter. This is corroborating family testimony, not an original parentage record. Her proposed mother’s father John Nash is a separate Revolutionary patriot candidate; his 1794 will has now been found.",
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
      "chesterhistory",
      "chesterheirs",
      "chesterpayments",
      "broylesdescendant1993",
      "nashwill1794",
      "nashmetts"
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
    "status": "Documented · paternal link",
    "bio": "The 1878 Bradford County history names Wareham as Nathan and Roccelana’s son, husband of Urania Turrell, and father of Chester B. Kingsley. His own sworn July 3, 1835 pension declaration now directly identifies his father as Lieutenant Nathan Kingsley and says he was 69 years old on May 7, consistent with a 1766 birth. Two 1835 affidavits by people who knew the men corroborate his declaration. He served as his father’s attendant during the Revolution and subsequently served in the War of 1812. He was injured in his left hand and wrist during that later service. His application for pension based on attendant duties was rejected; a later Senate bill proposed relief. He was born in East Windsor, lived in Wyoming, Pennsylvania, then Oblong, New York, and finally New Milford, Connecticut. A county history identifies his six children; Chester’s identity still rests on correlated secondary sources.",
    "facts": [
      [
        "Birth",
        "7 May 1766 · East Windsor, Connecticut (sworn 1835 age and birthplace)"
      ],
      [
        "Marriage",
        "February 7, 1789 · reported"
      ],
      [
        "Death",
        "December 31, 1845 · Upper Merryall cemetery inscription"
      ],
      [
        "Children",
        "Lydia, Roswell, Nathan, Chester B., Abigail, Roccelana (1878 history)"
      ],
      [
        "Military service",
        "Revolutionary War (attendant to father); War of 1812 veteran"
      ],
      [
        "Pension claim",
        "File R5971; attendant service was deemed ineligible under 1832 law"
      ],
      [
        "Father",
        "Lieutenant Nathan Kingsley · explicitly named in sworn declaration"
      ],
      [
        "Civic office",
        "Constable of Wyalusing, 1792 and 1797 (published county history)"
      ]
    ],
    "sources": [
      "chester",
      "bradford",
      "warehamtree",
      "storeledger",
      "heverly1913",
      "warehampension",
      "warehampension2",
      "warehamwitness",
      "warehamreview",
      "warehambil",
      "warehamgrave1882",
      "sarnathan",
      "ctprobateindex",
      "ctprobatemilford",
      "luzernegrantor46",
      "warehamKeeler",
      "susquehanna344",
      "susquehannaLibers",
      "susquehannaEdition",
      "warehamconstable"
    ],
    "spouse": "urania",
    "parents": [
      "nathan",
      "roccelana"
    ],
    "parentLead": false,
    "places": [
      "wyalusing",
      "merryall",
      "stevensville-pike"
    ],
    "stories": [
      {
        "title": "His own voice in federal records",
        "text": "At New Milford in 1835, Wareham testified under oath about his Revolutionary War service and family. He described following his father in military service, his birthplace and later residences. Witnesses in Bradford County corroborated the father-son relationship. A subsequent federal review describes his War of 1812 service, disability claim and the reasons his claims were not allowed. A bill presented in the Senate in late 1842 sought $4 per month in relief. It is not yet established if the bill was enacted.",
        "sources": [
          "warehampension",
          "warehampension2",
          "warehamwitness",
          "warehamreview",
          "warehambil"
        ]
      },
      {
        "title": "Probate search: no exact-name index entry",
        "text": "December 2026: The Connecticut State Library probate index (digitized film 007626847) was searched, including the alphabetical W entries. The cards go from Walter G. to Willet W. Kingsley without a Wareham entry between. This is useful negative evidence, not a finding that no probate or estate existed. Pennsylvania land deeds, church or family records, and New Milford land records remain promising.",
        "sources": [
          "ctprobateindex",
          "ctprobatemilford"
        ]
      },
      {
        "title": "A different land jurisdiction: Wareham’s land in Pennsylvania",
        "text": "A 1878 county history describes a 330-acre sale to Elisha Keeler and another sale to John Bradshaw. The title was Connecticut’s, not Pennsylvania’s. That offers a concrete alternative to the county grantor index that failed to turn up his deeds. Pennsylvania State Archives MG-344 preserves copied deeds and abstracts. The original land conveyance remains unlocated; it might establish his location but is not itself proof of Chester’s parentage.",
        "sources": [
          "warehamKeeler",
          "susquehanna344",
          "susquehannaLibers",
          "susquehannaEdition"
        ]
      }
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
    "bio": "Proposed grandfather of Roswell. The original 1845 estate-sale ledger of Aaron Broyles explicitly lists Cain Broyles as the purchaser of Sam, his wife and their child for $500, as well as household items. A transcription of the 1850 federal slave schedule in Greene County, Tennessee lists six enslaved Black people under Cain: a woman of 50, two men aged 23 and 22, a woman of 21, and boys aged 3 and 1. The contemporary population census places young Erasmus Kingsley in Cain’s household. The identities of those six people and fate of Sam’s family remain unverified. The real-estate division petition names Cain, a Tennessee resident, as a child of Aaron. This directly establishes his paternal relationship independently of the estate sale. The 1846 estate case identifies Dr. O. R. Broyles, not Cain, as the representative of Chester’s minor heirs; Cain subsequently housed young Erasmus. These facts should not be conflated. A compiled Nash genealogy referencing an 1876 family record identifies Lucinda as the wife of Major Cain Broyles. A later documented household in Whitfield County, Georgia suggests a new avenue for Cain’s probate search.",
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
      ],
      [
        "Father",
        "Aaron Broyles — named in original estate petition"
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
      "shadygrove",
      "broylespartition",
      "chesterheirs",
      "cainlucindahistory",
      "nashmetts",
      "broylesdescendant1993"
    ],
    "spouse": "lucinda",
    "parents": [
      "aaron",
      "fanny"
    ],
    "parentLead": true,
    "note": "Aaron is documented as Cain’s father by the partition petition; Frances as his mother remains supported by compiled genealogy. Cain’s proposed relationship to Emeline and Roswell still needs a direct record. No link between Sam’s family and the six people in the 1850 slave schedule has been established.",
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
    "status": "Strongly supported · father named in will",
    "bio": "Proposed grandmother of Roswell. Her father John Nash’s original signed will of October 20, 1794 explicitly names his daughter Lusinda; it names his wife Polly Harrison. The Metts family history reports Lucinda’s birth on August 10, 1790 from Abner Nash’s Bible and marriage to Major Cain Broyles from an 1876 Nash family genealogy. The 1850 census includes young Erasmus Kingsley in the Broyles household; the exact relationship is not given. Lucinda and the daughter in the will are strongly correlated; her mother’s identity is supported by the will and family history. A direct record linking her daughter Emeline remains vital.",
    "facts": [
      [
        "Birth",
        "August 10, 1790 (reported family Bible)"
      ],
      [
        "Father",
        "John Nash — original 1794 will names daughter Lusinda"
      ],
      [
        "Mother",
        "Polly Harrison (Long) Nash, strongly supported"
      ],
      [
        "Spouse",
        "Major Cain Broyles (1876 family history as cited in later compilation)"
      ],
      [
        "Death",
        "1868 · Georgia (reported)"
      ]
    ],
    "sources": [
      "cain",
      "nash",
      "nashmetts",
      "nashwill1794",
      "nashappraise1795",
      "cainlucindahistory"
    ],
    "spouse": "cain",
    "parents": [
      "johnnash",
      "marylong"
    ],
    "parentLead": true,
    "places": [
      "greeneville",
      "abbeville"
    ]
  },
  {
    "id": "johnnash",
    "name": "John Nash",
    "dates": "1747–1794 (birth reported; will 1794)",
    "branch": "k",
    "status": "Documented person · patriot lead",
    "bio": "A Culpeper County, Virginia man who relocated to Abbeville County, South Carolina. His signed October 20, 1794 will names his wife Polly Harrison, four sons and five daughters, including Lusinda. A published family history reproduces military cards attributed to John, reports approved DAR/SAR lines through his son Reuben, and cites John’s service in Virginia Continental regiments. Verify the precise service and identity in the current DAR register. A July 1795 original inventory records four enslaved people by name; the separate patriot and slaveholding records are part of the same history.",
    "facts": [
      [
        "Birth",
        "May 16, 1747 · Culpeper County (reported Bible)"
      ],
      [
        "Marriage",
        "January 2, 1770 · Polly Harrison Long (reported Bible)"
      ],
      [
        "Will",
        "October 20, 1794 · Abbeville County, South Carolina"
      ],
      [
        "Children named",
        "Reuben, Abner, Ezekiel, Nimrod; Theodosia, Betty Evans, Melinda, Lusinda, Mertilday"
      ],
      [
        "Revolutionary service",
        "Virginia Continental Line (family history with service records; DAR entry pending)"
      ],
      [
        "Property",
        "Home tract described as approximately 401 acres (manuscript reading provisional)"
      ],
      [
        "Enslavement",
        "July 1795 estate inventory names Edmond, Palliss (reading uncertain), Carroline, and Hannah"
      ]
    ],
    "sources": [
      "nash",
      "nashmetts",
      "nashwill1794",
      "nashinventory1795",
      "nashappraise1795"
    ],
    "spouse": "marylong",
    "stories": [
      {
        "title": "A will establishes the Nash link",
        "text": "John left his property to Polly Harrison during her life or widowhood. His home tract would later be divided among three sons; other property was to be distributed among all nine children, including Lusinda. The original will and 1795 appraisal warrant verify the family relationships and the executor names. The exact modern parcel is not yet identified.",
        "sources": [
          "nashwill1794",
          "nashappraise1795",
          "nashmetts"
        ]
      },
      {
        "title": "Four people enslaved by John Nash",
        "text": "The July 1795 probate inventory lists Edmond, about 30; a woman whose name appears to be Palliss, about 20; Carroline, 21; and Hannah, 14. It appraises them as property. These are names recovered directly from the manuscript rather than invented from a census count. Spelling and the second age are uncertain, and their later lives and any family relationships are not yet known. A later genealogy also reports four enslaved people in the 1783 tax list and 1790 census, not yet independently inspected.",
        "sources": [
          "nashinventory1795",
          "nashmetts"
        ]
      }
    ],
    "places": [
      "abbeville",
      "culpeper"
    ]
  },
  {
    "id": "marylong",
    "name": "Mary “Polly” Harrison Long Nash",
    "dates": "1753–1821 (lead)",
    "branch": "k",
    "status": "Documented spouse · earlier ancestry lead",
    "bio": "John Nash’s original 1794 will names his wife Polly Harrison and appoints her an executor. The 1795 appraisal warrant explicitly calls her Polly Harrison Nash. Compiled Long and Nash histories identify her as the daughter of Reuben Long and Mary Harrison, citing Reuben’s 1791 will naming Polly married to John Nash. The original Virginia will is still sought.",
    "facts": [
      [
        "Spouse",
        "John Nash — his 1794 original will and 1795 probate warrant"
      ],
      [
        "Parents",
        "Reuben Long and Mary Harrison (1791 will abstract; primary pending)"
      ],
      [
        "Birth",
        "c. 1754 (reported)"
      ]
    ],
    "sources": [
      "nash",
      "nashwill1794",
      "nashappraise1795",
      "nashmetts",
      "longhistory",
      "longwillabstract"
    ],
    "spouse": "johnnash",
    "parents": [
      "reubenlong",
      "maryharrison"
    ],
    "parentLead": true,
    "places": [
      "abbeville",
      "culpeper"
    ]
  },
  {
    "id": "aaron",
    "name": "Major Aaron Broyles",
    "dates": "1767–1845",
    "branch": "k",
    "status": "Research lead",
    "bio": "Proposed ancestor on the Kingsley maternal line and documented South Carolina enslaver. Original county probate records contain his December 12, 1845 appraisal and the December 17–19 sale of personal property and people. A working reading counts 34 people in groups and individually. The sale bill includes names such as Sam, Ezekiel, Polly, Emeline, Martha, Manuel, Eliza, Violet, Baylis and Abram. The full working index is in the Archive. Earlier compiled census evidence lists 3 enslaved people in 1800, 9 in 1810, 24 in 1820, 22 in 1830 and 33 in 1840. A subsequent equity petition identifies the three land tracts held by his estate and explicitly names Cain as one of his children. The 1846 maps of the home and Calhoun properties are now located.",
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
      ],
      [
        "Home Place",
        "493 acres, surveyed February 12, 1846"
      ],
      [
        "Other land",
        "Gambrell / Calhoun (175 acres) and Campbell (412 acres)"
      ],
      [
        "Estate acreage",
        "1,080 acres described in partition petition"
      ],
      [
        "Location",
        "Former Calhoun, now Shady Grove area east of Belton; survey mapped, modern boundaries unverified"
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
      "aaronland",
      "broylespartition",
      "broyleshomeplat",
      "broylescalhounplat",
      "broylesdivision",
      "broylesgambrellbond",
      "calhounroad",
      "shadychurch",
      "shady1833",
      "reedcalhoun",
      "kemp1928",
      "kemp1923",
      "frostreader",
      "frostbroyles2022",
      "kempsisters",
      "reed1789deed"
    ],
    "spouse": "fanny",
    "parents": [
      "adam",
      "maryunknown"
    ],
    "parentLead": true,
    "note": "The probate images document enslavement and sale; some names and the exact count need a second reader. The 1847–48 land petition is primary evidence of Cain’s relationship to Aaron and specifies 1,080 acres across three tracts; it does not substantiate the older 7,000-acre claim. The maternal link between Cain and Emeline still requires a direct record.",
    "stories": [
      {
        "title": "The actual plantation survey — 493-acre Home Place",
        "text": "An equity case filed by his sons O. R. and John T. Broyles after Aaron’s death identifies the Home Place (493 acres), the Gambrell or Calhoun tract (175 acres), and the Campbell tract (412 acres) at the fork of the Middle and North forks of Broadmouth Creek. The home survey dated February 12, 1846 by Joseph Cox maps the main residence, branches of local creeks, road to Hamburg, Baptist meeting house (A), academy (B), and adjacent land of families including Horton and Mattison. The separate 175-acre plat identifies buildings and neighboring owners. The original plats are linked; they are not georeferenced to modern parcels.",
        "sources": [
          "broylespartition",
          "broyleshomeplat",
          "broylescalhounplat"
        ]
      },
      {
        "title": "Where to visit today: old Calhoun, near Shady Grove",
        "text": "Local histories identify the old Calhoun community with the Shady Grove area four miles east of Belton. Shady Grove Baptist Church dates to 1833 and the present church at 1201 Shady Grove Road is beside the family cemetery. A Reed family account places the historic settlement and Red Hill home near the church on Broadmouth Creek. These clues narrow the search dramatically, though whether the meeting house on the 1846 survey is the exact same site remains to be confirmed. The church is a visitable landmark, NOT a pin for the plantation house.",
        "sources": [
          "calhounroad",
          "shady1833",
          "shadychurch",
          "reedcalhoun",
          "broyleshomeplat"
        ]
      },
      {
        "title": "The estate land and its sale",
        "text": "The partition papers describe 1,080 acres in three tracts. An allocation document values the home tract at $2,200 and Calhoun at $650; a January 8, 1850 bond describes James Madison Gambrell’s $2,500 agreement to buy the Home Place, then estimated at about 490 acres, referring to Cox’s survey. The final title deed and later chain of ownership are the next targets. A compiled history reports about 7,000 acres, but the land described in the actual partition does not support that number at death. The plantation wealth was inseparable from the enslaved people documented in the 1845 appraisal and sale.",
        "sources": [
          "broylespartition",
          "broylesdivision",
          "broylesgambrellbond",
          "broylesapp",
          "aaronland"
        ]
      },
      {
        "title": "The Calhoun family tragedy in oral history",
        "text": "The 1928 county history credits O. E. Horton with recounting an account he attributed to his grandfather Aaron Broyles, who reportedly knew the family identified as Kemp. Judge J. P. Reed reportedly wrote another version; the surviving published summaries disagree on the family surname. The reported connection to Sarah Kemp is being investigated. A descendant’s summary of Frost’s 2022 genealogy also reports that Judge Reed was Aaron’s son by Sally, sister of his wife Frances. That parentage and the identities of the deceased family require verification.",
        "sources": [
          "kemp1928",
          "kemp1923",
          "kempsisters",
          "frostreader",
          "frostbroyles2022"
        ]
      }
    ],
    "places": [
      "shady-grove",
      "calhoun",
      "culpeper",
      "limestone",
      "campbell-broyles",
      "reed-broadmouth",
      "sally-reed-cemetery"
    ]
  },
  {
    "id": "fanny",
    "name": "Frances “Fanny” Reed",
    "dates": "1769–1841",
    "branch": "k",
    "status": "Research lead",
    "bio": "Proposed wife of Aaron and mother of Cain. Lived in the household recorded as enslaving people; separate ownership or actions are not established. A 2022 Germanna genealogy, as summarized by a descendant researcher, identifies Frances as Jacob Reed’s daughter and Cain as her eldest child; a compiled tree also names Sarah Kemp as her mother. Jacob and Sarah occur together in the abstract of a 1789 Broadmouth Creek deed; a descendant family manuscript confirms Sarah's proposed maiden name and reports two sisters. The original parentage records remain to be found.",
    "facts": [
      [
        "Evidence",
        "Original records cited but not yet independently verified"
      ]
    ],
    "sources": [
      "aaron",
      "cain",
      "broyleshomeplat",
      "calhounroad",
      "frostbroyles2022",
      "frostreader",
      "kempbroylesgeneanet",
      "kempsisters",
      "reed1789deed"
    ],
    "spouse": "aaron",
    "places": [
      "shady-grove",
      "calhoun",
      "reed-broadmouth"
    ],
    "parents": [
      "jacobreed",
      "sarahkemp"
    ],
    "parentLead": true,
    "stories": [
      {
        "title": "A proposed Reed–Kemp connection",
        "text": "The candidate parents Jacob Reed and Sarah Kemp are now shown as proposed ancestors. Paget’s family genealogy names Sarah as Judge Jacob Pinckney Reed’s grandmother; an account of Frost’s research identifies Frances and Sally Reed as sisters. The relationship between Sarah and the unidentified settlers described in the Calhoun tradition is not established.",
        "sources": [
          "frostreader",
          "frostbroyles2022",
          "kempsisters",
          "kemp1928",
          "reed1789deed"
        ]
      }
    ]
  },
  {
    "id": "jacobreed",
    "name": "Jacob Reed / Reid",
    "dates": "c. 1750–1801 (reported)",
    "branch": "k",
    "status": "Research lead · documented locality",
    "spouse": "sarahkemp",
    "bio": "Proposed father of Frances “Fanny” Reed Broyles, and husband of Sarah Kemp. A local historical society reports a deed dated August 25, 1789 in which Jacob and Sarah sold 199 acres on Broadmouth Creek to John Cobb for £100 sterling. The 1790 Pendleton census records Jacob near Aron Briles and a separate Millicent Reed household. The 1793 Cobb estate abstract names both Jacob Reed and Aaron Broyles in its debt records. These are important contemporaneous record targets connecting the families geographically, but do not prove Frances’s parentage. The reported lifespan is from a compiled tree and remains unverified.",
    "facts": [
      [
        "Spouse",
        "Sarah Kemp (proposed maiden name; family manuscript)"
      ],
      [
        "Land",
        "Anderson County deed book A, pp. 66–68 (1789)"
      ],
      [
        "1790 household",
        "No enslaved people recorded; later ownership unknown"
      ],
      [
        "Research priority",
        "Locate estate/guardianship and land records naming his children"
      ]
    ],
    "sources": [
      "reed1789deed",
      "reed1790census",
      "kempsisters",
      "kempbroylesgeneanet",
      "kempdates",
      "frostreader",
      "reedwillindex"
    ],
    "stories": [
      {
        "title": "The same Broadmouth Creek neighborhood",
        "text": "The 1789 deed abstract and 1793 probate abstract place the Reed and Broyles families in the same local network. The deed’s historic land plat is reproduced in the historical society article; this is not yet a surveyed modern location or proof that the land belonged to the people described in the later Kemp tradition.",
        "sources": [
          "reed1789deed",
          "reed1790census"
        ]
      }
    ],
    "places": [
      "reed-broadmouth"
    ]
  },
  {
    "id": "sarahkemp",
    "name": "Sarah Kemp (also Camp) Reed",
    "short": "Sarah Kemp (Camp)",
    "dates": "c. 1755–1842 (reported)",
    "branch": "k",
    "status": "Research lead · parentage unproved",
    "spouse": "jacobreed",
    "bio": "Proposed mother of Frances “Fanny” Reed Broyles. Elise Mauldin Paget’s archived family genealogy names Sarah and Jacob as grandparents of Judge Jacob Pinckney Reed, and identifies her reported sisters as Mildred Kemp (wife of John Reed) and Elizabeth Kemp (wife of Reuben Brock). The 1789 deed abstract names Jacob and Sarah together on Broadmouth Creek. The 1923 and 1928 county histories record the killing of an early settler household near Calhoun and give competing surnames, including Kemp. Although the accounts connect directly to the Reed–Broyles social and family network, no record identifies the victims as Sarah’s parents or siblings. Her personal slaveholding, parents, birthplace, and lifespan are not established.",
    "note": "Do not conflate Sarah Kemp with the separate Millicent Reed household, or with Sally Reed White, reportedly Sarah’s daughter and the mother of Judge Reed. Ancestry trees and local tradition are leads, not proof. The potential descent through Frances, Cain, and Emeline is still conditional.",
    "facts": [
      [
        "Husband",
        "Jacob Reed"
      ],
      [
        "Reported sisters",
        "Mildred (possibly Millicent) Kemp Reed; Elizabeth Kemp Brock"
      ],
      [
        "Document trail",
        "1789 deed abstract; 1790 census; archived family manuscript"
      ],
      [
        "Victims’ relationship to Sarah",
        "Unresolved; no named victim or parentage record located"
      ],
      [
        "Candidate parents",
        "Thomas Camp / Winifred Starling — explicitly unproved"
      ]
    ],
    "sources": [
      "kempsisters",
      "reed1789deed",
      "reed1790census",
      "kempbroylesgeneanet",
      "kempdates",
      "kemp1790name",
      "kempfsmillicent",
      "kemp1928",
      "kemp1923",
      "kempgrave",
      "kempgraveholdings",
      "kempbrownland",
      "kempbrockpension",
      "kempbrockfamily",
      "campcandidate",
      "camp1798will",
      "frostreader",
      "emmalauniv",
      "asakemp1804",
      "asakempindex"
    ],
    "stories": [
      {
        "title": "Three reported Kemp sisters",
        "text": "Paget’s family manuscript explicitly associates Sarah, Mildred and Elizabeth as sisters; Elizabeth’s marriage to Reuben Brock is repeated in a genealogical society article. Ancestry calls John Reed’s wife Millicent (Millie). A 1790 census names Jacob and Millicent as separate household heads, while some online trees use the combined name Sarah Millicent Camp. This raises a real risk of merging two women; Sarah’s middle name has not been proven.",
        "sources": [
          "kempsisters",
          "kempbrockfamily",
          "kemp1790name",
          "reed1790census",
          "kempfsmillicent"
        ]
      },
      {
        "title": "The Kemp family deaths in oral history",
        "text": "Vandiver’s 1928 county history reports that a settler family in the Calhoun area was killed by Indigenous people; a local Loyalist allegedly encouraged the violence. The family reportedly enslaved people; a young Black child survived. The account identifies no victim by personal name and gives alternate family surnames Kemp, Smith and Callahan. A 1923 university bulletin tells a similar version; shared oral traditions may underlie both. Neither record independently establishes who was responsible, a specific Indigenous nation, or the victims’ kinship to Sarah. The events are part of the larger history of colonial expansion, dispossession and conflict.",
        "sources": [
          "kemp1928",
          "kemp1923"
        ]
      },
      {
        "title": "Why the Broyles and Reed narrators matter",
        "text": "Vandiver attributes the Kemp version to O. E. Horton’s recollection of his grandfather Aaron Broyles, who reportedly knew the family. Judge J. P. Reed wrote a different version, which Vandiver regarded as potentially fictionalized. Paget names Sarah and Jacob as that judge’s grandparents. A descendant’s summary of Cathi Clore Frost’s 2022 Germanna genealogy further identifies the judge as a child of Aaron and his wife Frances’s sister Sally Reed. If borne out, the two storytellers are closely linked to Sarah’s family. This strengthens the case for researching the connection but does not identify the victims or prove the alleged paternity.",
        "sources": [
          "kemp1928",
          "kempsisters",
          "frostreader",
          "frostbroyles2022",
          "emmalauniv"
        ]
      },
      {
        "title": "Elizabeth's husband left sworn testimony",
        "text": "Reuben Brock’s 1832 Revolutionary War pension application, S9285, describes his North Carolina origins, militia service and family obligations. This is a useful original-record lead for Sarah’s reported sister Elizabeth, but the pension transcription names neither his wife nor her parents. The wider Camp pedigree assigning Elizabeth to Thomas Camp remains unproved; Thomas’s 1798 will names no Sarah, Mildred, Millicent or Elizabeth.",
        "sources": [
          "kempbrockpension",
          "kempbrockfamily",
          "campcandidate",
          "camp1798will"
        ]
      },
      {
        "title": "Burial ground and next records",
        "text": "The county history places the settler family in the Sally Reed Cemetery, listed as A235 in county directories. Sally is identified as Judge Reed’s mother, not necessarily Sarah Kemp. The history also associates the former Kemp property with the Brown family and Calhoun Academy. A title chain, cemetery survey (A235 / BOTD-128), estate packets and land grants might name the original settlers. None has yet established the exact family relationship.",
        "sources": [
          "kempgrave",
          "kempgraveholdings",
          "kemp1923",
          "kempbrownland",
          "reedwillindex"
        ]
      },
      {
        "title": "A separate Kemp family in Pendleton probate",
        "text": "An Asa Kemp will abstract from c. 1804 names his wife Mary and daughters Judah and Martha; the state archive index transcription also names Abb, Ned, Will and Winney as enslaved people. This proves that the Kemp surname appears in another local probate record and gives further research leads. It does not demonstrate that Asa was related to Sarah or identify the family in the Calhoun tragedy.",
        "sources": [
          "asakemp1804",
          "asakempindex"
        ]
      }
    ],
    "places": [
      "reed-broadmouth",
      "sally-reed-cemetery"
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
    "status": "Strongly supported · parish excerpt",
    "bio": "The Ötisheim parish christening excerpt for 26 March 1705 identifies twin boys Hans Jacob and Conrad and their parents Johannes and Ursula. The reproduced image was inspected. Specialist research identifies Hans Jacob with the emigrant who later made a Virginia will naming Adam; the full Virginia probate record remains to be independently checked.",
    "facts": [
      [
        "Baptism",
        "26 March 1705 · Ötisheim, twin brother Conrad"
      ],
      [
        "Evidence",
        "Reproduced original baptism entry inspected; later Virginia identification supported by published research"
      ]
    ],
    "sources": [
      "jacob",
      "otisheimarchion",
      "germannanote70",
      "germanTwins1705"
    ],
    "spouse": "catharina",
    "parents": [
      "johannes",
      "ursula"
    ],
    "parentLead": false,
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
    "status": "Strongly supported · parish excerpt",
    "bio": "A weaver from Württemberg who emigrated to Virginia in 1717 with his family. Photographed parish excerpts show his baptism in Dußlingen in 1679; his marriage to Ursula Ruop in Ötisheim in 1703 names deceased Conrad of Dußlingen. In the same parish, the 1705 twins’ baptism names Johannes and Ursula. Published research correlates these German records with the Virginia family. The original full-register folios and Virginia probate images remain to be checked.",
    "facts": [
      [
        "Work",
        "Weaver, per German parish research"
      ],
      [
        "Baptism",
        "1 May 1679 · Dußlingen, original excerpt viewed"
      ],
      [
        "Marriage",
        "6 November 1703 · Ötisheim, original excerpt viewed"
      ],
      [
        "Evidence",
        "Reproduced original parish images inspected; Virginia identity supported by published research"
      ]
    ],
    "sources": [
      "johannes",
      "germanna",
      "dusslingenarchion",
      "otisheimarchion",
      "germannanote70",
      "germannahistory",
      "hebronlutheran",
      "germanBaptism1679",
      "germanMarriage1703",
      "germanTwins1705"
    ],
    "spouse": "ursula",
    "parents": [
      "conrad",
      "margaretha"
    ],
    "parentLead": false,
    "stories": [
      {
        "title": "From Württemberg to colonial Virginia",
        "text": "In 1717 the family joined the second Germanna migration. Historic Germanna has published a dedicated study of the Broyles family, and modern readers can visit its historic sites and research library. The German baptismal and marriage registers and colonial land documents are the critical evidence for this proposed line.",
        "sources": [
          "germanna",
          "johannes"
        ]
      },
      {
        "title": "Lutheran migration and church building",
        "text": "The 1717 Second Germanna migration included German Lutherans. Their Virginia community formed a congregation which eventually erected the 1740 Hebron church in present-day Madison County. The church’s history provides the cultural setting of the proposed Breyel branch; individual Broyles entries in church registers remain the next evidence target.",
        "sources": [
          "hebronlutheran",
          "germannanote70"
        ]
      },
      {
        "title": "The original parish entry — May 1, 1679",
        "text": "The image reproduced on page 8 of Stephen H. Broyles’s 1992 study contains the child Johannes and parents Conrad Briel and Margaretha. The date is recorded by the festival of Saints Philip and James. The November 1703 marriage register identifies his father again and explicitly locates the family in Dußlingen. This is direct evidence of the German family relationship from reproduced original entries.",
        "sources": [
          "germanBaptism1679",
          "germanMarriage1703",
          "germanTwins1705"
        ]
      }
    ],
    "places": [
      "dusslingen",
      "oetisheim",
      "germanna",
      "hebron-church"
    ]
  },
  {
    "id": "ursula",
    "name": "Ursula Ruop",
    "dates": "c. 1680–c. 1744",
    "branch": "k",
    "status": "Strongly supported · parish excerpt",
    "bio": "The photographed Ötisheim marriage register of 6 November 1703 names Ursula, daughter of the deceased local citizen and gravedigger Jacob Ruop, and Johannes, son of deceased Conrad of Dußlingen. Their 1705 twins’ baptism names both parents. Specialist research links the family to the 1717 emigrants to Virginia.",
    "facts": [
      [
        "Marriage",
        "6 November 1703 · reproduced original register"
      ],
      [
        "Father",
        "Jacob Ruop · named in reproduced marriage record"
      ]
    ],
    "sources": [
      "johannes",
      "otisheimarchion",
      "dusslingenarchion",
      "germannanote70",
      "germanMarriage1703",
      "germanTwins1705"
    ],
    "spouse": "johannes",
    "places": [
      "oetisheim",
      "germanna",
      "hebron-church"
    ],
    "parents": [
      "hansjacobruop"
    ],
    "parentLead": false
  },
  {
    "id": "conrad",
    "name": "Conrad Breyel",
    "dates": "1652–1703",
    "branch": "k",
    "status": "Strongly supported · parish excerpt",
    "bio": "The Dußlingen burial entry dated October 8, 1703, reproduced in a 1992 parish-record study, describes Conrad as a citizen and farmer, not explicitly a miller. He suffered a broken back after a fall involving a crabapple tree and survived five days. Johannes’s 1679 baptism names Conrad and Margaretha. A 1652 baptism extract identifies his parents Martin and Anna, and the 1678 marriage extract names his father Martin. The earlier entries still need original image verification.",
    "facts": [
      [
        "Work",
        "Citizen and farmer — 1703 burial record; family mill association reported separately"
      ],
      [
        "Baptism",
        "12 December 1652 · derivative parish extract"
      ],
      [
        "Marriage",
        "16 August 1678 · parish extract"
      ],
      [
        "Burial",
        "8 October 1703 · reproduced parish excerpt"
      ]
    ],
    "sources": [
      "conrad",
      "dusslingenarchion",
      "germannanote70",
      "germanBurial1703",
      "germanBaptism1679",
      "germanEarlyBaptism1652",
      "germanEarlyMarriage"
    ],
    "spouse": "margaretha",
    "parents": [
      "martin",
      "annadurr"
    ],
    "parentLead": true,
    "places": [
      "dusslingen"
    ],
    "stories": [
      {
        "title": "An unusually descriptive burial entry",
        "text": "The manuscript excerpt names Conrad Breyel and describes a fall involving a crabapple tree and a broken back. It records that he survived five days and was eight weeks short of 51. His son Johannes married 29 days after this entry. The 1992 publication shows the handwriting and discusses the translation.",
        "sources": [
          "germanBurial1703",
          "germanBaptism1679",
          "germanEarlyBaptism1652",
          "germanEarlyMarriage"
        ]
      }
    ]
  },
  {
    "id": "margaretha",
    "name": "Margaretha Schelling",
    "dates": "1658–unknown",
    "branch": "k",
    "status": "Strongly supported · parish excerpt",
    "bio": "The 1679 baptism facsimile names Margaretha as Johannes’s mother. A derivative marriage entry identifies Conrad’s bride Margaretha Shelling as the daughter of Hans. A published parish-based genealogy identifies her parents as Johannes Schelling and Agnes Dürr and reports baptism 18 January 1658. The earlier original image remains to be checked.",
    "facts": [
      [
        "Baptism",
        "18 January 1658 · publication reports parish entry"
      ],
      [
        "Marriage",
        "16 August 1678 · register extract"
      ]
    ],
    "sources": [
      "conrad",
      "germanBaptism1679",
      "germanEarlyMarriage",
      "germanSchelling"
    ],
    "spouse": "conrad",
    "places": [
      "dusslingen"
    ],
    "parents": [
      "hansschelling",
      "agnesdurr"
    ],
    "parentLead": true
  },
  {
    "id": "martin",
    "name": "Martin Breyel",
    "dates": "1622–1691",
    "branch": "k",
    "status": "Research lead",
    "bio": "Named in the derivative marriage extract of 27 October 1646 as son of Hans, marrying Anna Dürr, daughter of Conrad. The derivative baptism extract for 12 December 1652 identifies Martin and Anna as Conrad’s parents; other entries associate Martin with milling. The full original German images for those events are not yet inspected.",
    "facts": [
      [
        "Evidence",
        "Original records cited but not yet independently verified"
      ],
      [
        "Work",
        "Miller (reported parish research)"
      ],
      [
        "Marriage",
        "27 October 1646 · derivative parish extract"
      ]
    ],
    "sources": [
      "martin",
      "hans",
      "dusslingenarchion",
      "germanEarlyMarriage",
      "germanEarlyBaptism1652"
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
    "bio": "The 1646 marriage-register extract identifies Anna Dürr as Conrad Dürr’s daughter and Martin Breyal’s bride. Their son Conrad is recorded in a 1652 baptism extract. The original images for these earlier dates are not yet inspected.",
    "facts": [
      [
        "Evidence",
        "Original records cited but not yet independently verified"
      ],
      [
        "Marriage",
        "27 October 1646 · recorded in parish extract"
      ]
    ],
    "sources": [
      "martin",
      "germanEarlyMarriage",
      "germanEarlyBaptism1652"
    ],
    "spouse": "martin",
    "places": [
      "dusslingen"
    ],
    "parents": [
      "conraddurr"
    ],
    "parentLead": true
  },
  {
    "id": "hans",
    "name": "Hans Breyel",
    "dates": "Died c. 1635",
    "branch": "k",
    "status": "Research lead",
    "bio": "The derivative Dußlingen marriage extracts identify Martin Breigal as the son of Hans in 1646; other marriages name Hans as father. His own birth date and the identity of Martin’s mother have not been established. Further research requires the original parish folio.",
    "facts": [
      [
        "Evidence",
        "Original records cited but not yet independently verified"
      ]
    ],
    "sources": [
      "hans",
      "dusslingenarchion",
      "germanEarlyMarriage"
    ],
    "places": [
      "dusslingen"
    ]
  },
  {
    "id": "jamesbl",
    "name": "James H. Blanton",
    "dates": "1844–1919",
    "branch": "b",
    "status": "Strongly supported",
    "bio": "His original 1919 death certificate, no. 26136, identifies John Blanton and Sally Simpson as his parents. The 1850 census lists Kentucky-born James, 5, in the household of Tennessee-born John N. Blanton, 29, and Sarah Blanton, 26. In 1860 James is 15 with John N., 40, and siblings of matching names and ages. A woman named Patsey appears instead of Sarah; the reason is not known. The 1880 census names his wife Lear and son William A., who may be William Benjamin.",
    "facts": [
      [
        "Birth",
        "December 25, 1844 · Kentucky (certificate; age slightly inconsistent)"
      ],
      [
        "Death",
        "September 4, 1919 · Magoffin County, Kentucky"
      ],
      [
        "Occupation",
        "Farmer"
      ],
      [
        "Parents",
        "John Blanton and Sally Simpson — original death certificate"
      ],
      [
        "1880 household",
        "James H., Lear, and son William A. (nine years old)"
      ]
    ],
    "sources": [
      "williamtree",
      "marthatree",
      "jamesbl",
      "jamescert",
      "james1850",
      "james1860",
      "william1880"
    ],
    "spouse": "lear",
    "parents": [
      "newton",
      "sarahsimpson"
    ],
    "parentLead": false,
    "note": "The census gives John N. a Tennessee birthplace, while the death certificate reports Kentucky for James’s father; independently verify John’s earlier records and middle name. The link from James to William Benjamin remains provisional."
  },
  {
    "id": "lear",
    "name": "Lear Anna Hensley",
    "dates": "1846–1907",
    "branch": "b",
    "status": "Strongly supported",
    "bio": "The 1880 census identifies Lear Blanton, age 33, as a member of James H. Blanton’s household and mother of William A. Blanton, age nine. Her maiden name Hensley and her proposed parents need original marriage or vital record documentation.",
    "facts": [
      [
        "1880 residence",
        "Magoffin County, Kentucky"
      ],
      [
        "Age in 1880",
        "33"
      ],
      [
        "Recorded son",
        "William A. Blanton (age nine; possible William Benjamin)"
      ]
    ],
    "sources": [
      "marthatree",
      "hensley",
      "william1880"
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
    "status": "Strongly supported",
    "bio": "John N. Blanton appears in the 1850 and 1860 census indexes, born in Tennessee, with James in his household. James’s 1919 death certificate names John Blanton as his father. The middle name Newton, proposed parents James D. Blanton and Margaret Trimm, and precise dates still need independent proof.",
    "facts": [
      [
        "1850 census",
        "Age 29 · Tennessee-born"
      ],
      [
        "1860 census",
        "Age 40 · Tennessee-born"
      ],
      [
        "Son",
        "James H. Blanton — corroborated by census and death certificate"
      ]
    ],
    "sources": [
      "jamesbl",
      "newton",
      "james1850",
      "james1860",
      "jamescert"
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
    "status": "Strongly supported",
    "bio": "James H. Blanton’s 1919 death certificate names his mother as Sally Simpson. The 1850 census records Sarah Blanton, age 26, in John N. Blanton’s household with James, age five. The 1860 household lists Patsey instead of Sarah; no assumption is made about death or remarriage.",
    "facts": [
      [
        "1850 census",
        "Age 26, born in Kentucky"
      ],
      [
        "Son",
        "James H. Blanton — death certificate names Sally Simpson"
      ]
    ],
    "sources": [
      "jamesbl",
      "newton",
      "james1850",
      "jamescert"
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
    "bio": "A Connecticut-born settler of Wyalusing, Pennsylvania, and Revolutionary-era militia lieutenant. Historical accounts describe wartime family displacement and captivity; he eventually returned to his property. In 1787 he became one of Luzerne County’s early judges. His 1790 resignation explained the travel hardships, insufficient compensation and need to care for his farm. The Windham birth register names Salmon and Lydia. An 1884 biography of the Pennsylvania judge identifies Salmon as his father, supporting the identification of the Connecticut child with the later judge. The old records’ double-year date is January 23, 1744/45; some histories give 1743. The Mayflower Society’s October 2025 patriot genealogy names him as a descendant of both John Billington and Stephen Hopkins, and the SAR research index independently identifies Wareham as his child. Wareham’s own 1835 sworn declaration identifies Nathan as his father and two witness affidavits corroborate it.",
    "facts": [
      [
        "Birth",
        "January 23, 1744/45 · Windham, Connecticut (old-style dating; later history gives 1743)"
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
      ],
      [
        "Mayflower lines",
        "John Billington and Stephen Hopkins — Mayflower Society published genealogy"
      ],
      [
        "SAR patriot ID",
        "P-330991 · DAR A065077"
      ],
      [
        "DAR ancestor number",
        "A065077 · published Mayflower Society patriot list"
      ],
      [
        "Historic DAR application",
        "National no. 70498, Lineage Book 71:180–181 (Ohio History Connection reference)"
      ]
    ],
    "sources": [
      "bradford",
      "nathanhistory",
      "nathanbench",
      "kingsleygenealogy",
      "nathan1744",
      "heverly1913",
      "mayflowerpatriots",
      "sarnathan",
      "warehampension",
      "warehamwitness",
      "luzernegrantor46",
      "darcriteria",
      "darchapterkingsley",
      "darnathan70498",
      "dargrs",
      "nathanSpringfield",
      "susquehanna344"
    ],
    "parents": [
      "salmon",
      "lydiaburgess"
    ],
    "parentLead": false,
    "spouse": "roccelana",
    "stories": [
      {
        "title": "Farm, land and public service",
        "text": "County histories describe Nathan’s early property in the Susquehanna valley and his postwar return to Wyalusing, where he held town lots 34 and 35 and operated a distillery. The account mentions a historic house that survived into 1878. The precise modern parcel and present-day condition are unresolved. The early county deed index records Nathan Kingsley transactions, including Springfield parcels. The original deeds still need examination to distinguish namesakes and locate the property.",
        "sources": [
          "bradford",
          "nathanhistory",
          "nathanbench",
          "luzernegrantor46"
        ]
      },
      {
        "title": "Captivity and the return to Wyalusing",
        "text": "During the Revolutionary War, Nathan was captured and taken to Fort Niagara. His family took refuge with the Slocums near Wilkes-Barre. A later raid killed his older son Nathan and carried away young Wareham and Frances Slocum. Nathan escaped captivity and eventually reunited with his wife and surviving son; Frances remained with the Indigenous community and later became known as Maconaquah. The historical accounts record the experiences of a family in a violent frontier conflict, while the exact chronology varies by source.",
        "sources": [
          "sarnathan",
          "bradford"
        ]
      },
      {
        "title": "Daughters of the American Revolution",
        "text": "Nathan and his father Salmon Sr. are established patriot leads; both are named by a DAR chapter and have published DAR ancestor numbers. A current membership applicant must document each parent–child relationship, including Chester’s link to Wareham. Service itself has strong evidence; proof of this particular descendant line is not yet complete. The DAR database was temporarily unavailable when searched.",
        "sources": [
          "darcriteria",
          "darchapterkingsley",
          "darnathan70498",
          "dargrs",
          "mayflowerpatriots",
          "warehamwitness"
        ]
      },
      {
        "title": "A township grant under Connecticut title",
        "text": "The published 1878 history transcribes a grant confirmation naming Nathan among several proprietors of Springfield, surveyed in 1777. The tract encompassed 16,000 acres in and around Wyalusing; the number refers to the entire township, not a personal estate. The Connecticut land claims overlapped Pennsylvania’s jurisdiction and displaced Indigenous peoples.",
        "sources": [
          "nathanSpringfield",
          "susquehanna344"
        ]
      }
    ],
    "places": [
      "wyalusing",
      "windham"
    ],
    "note": "The 2025 Mayflower patriot compilation also lists a 1772 marriage to Mary Thacher, but this may be a same-name conflation: the county histories report Roccelana alive through the late Revolutionary period. That second marriage is unresolved."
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
    "status": "Documented",
    "bio": "Windham’s vital record index names Ezra and Elizabeth as parents of Salmon, born September 27, 1723. The marriage register records Salmon and Lydia Burgee (also written Burgess) on January 24, 1743. Their son Nathan’s birth is recorded January 23, 1744/45. An 1884 biography of Judge Nathan Kingsley independently names Salmon as his father. The DAR chapter patriot list names him as a Connecticut soldier and provider of patriotic service; the Mayflower Society lists A065211 and cites Connecticut military records. Nathan’s own service offers a shorter proposed application line.",
    "facts": [
      [
        "Birth",
        "September 27, 1723 · Windham, Connecticut"
      ],
      [
        "Marriage",
        "January 24, 1743 · Lydia Burgee/Burgess"
      ],
      [
        "Son",
        "Nathan Kingsley, January 23, 1744/45"
      ],
      [
        "Death",
        "February 17, 1813 · Urbana, New York (reported)"
      ],
      [
        "Revolutionary service",
        "DAR A065211; Connecticut patriot in Mayflower Society genealogy"
      ]
    ],
    "sources": [
      "kingsleygenealogy",
      "nathanbench",
      "salmonprofile",
      "salmon1723",
      "salmon1743",
      "nathan1744",
      "mayflowerpatriots",
      "darchapterkingsley",
      "darcriteria",
      "dargrs"
    ],
    "parents": [
      "ezra",
      "elizabethwright"
    ],
    "parentLead": false,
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
    "status": "Documented",
    "bio": "The Windham marriage register records Lydia Burgee and Salmon Kingsley in 1743. Nathan’s 1744/45 birth record names Lydia and Salmon as his parents. Her maiden surname is written as Burgess in many compiled genealogies. The Mayflower Society specifically identifies her parents as Joseph Burgess and Thankful Snow and traces her through the Snow family to Constance and Stephen Hopkins, both passengers in 1620.",
    "facts": [
      [
        "Marriage",
        "January 24, 1743 · Windham"
      ],
      [
        "Son",
        "Nathan Kingsley, January 23, 1744/45"
      ],
      [
        "Birth",
        "18 April 1724 · Yarmouth, Massachusetts (society genealogy)"
      ],
      [
        "Parents",
        "Joseph Burgess and Thankful Snow"
      ],
      [
        "Mayflower ancestry",
        "Constance Hopkins and Stephen Hopkins"
      ]
    ],
    "sources": [
      "kingsleygenealogy",
      "salmonprofile",
      "salmon1743",
      "nathan1744",
      "mayflowerpatriots",
      "hopkins5"
    ],
    "spouse": "salmon",
    "places": [
      "windham",
      "cape-cod"
    ],
    "parents": [
      "josephburgess",
      "thankfulsnow"
    ],
    "parentLead": false
  },
  {
    "id": "ezra",
    "name": "Ezra Kingsley",
    "dates": "1698–1759 (death reported)",
    "branch": "k",
    "status": "Documented",
    "bio": "The Rehoboth vital record gives his birth on December 10, 1698 to John Kingsley and Sarah. The Windham register records his son Salmon’s birth on September 27, 1723, naming Ezra and Elizabeth as parents. The two records provide independent links between generations. Published sources give April 8, 1759 as Ezra’s death; the reported 1733 death may relate to another Ezra and needs direct verification.",
    "facts": [
      [
        "Birth",
        "December 10, 1698 · Rehoboth, Massachusetts"
      ],
      [
        "Marriage",
        "December 31, 1719 (reported)"
      ],
      [
        "Son",
        "Salmon, born September 27, 1723 · Windham"
      ],
      [
        "Death",
        "April 8, 1759 (reported; original needed)"
      ]
    ],
    "sources": [
      "kingsleygenealogy",
      "panejoyce",
      "ezra1698",
      "salmon1723",
      "sarah1686"
    ],
    "parents": [
      "johnk",
      "sarahsabin"
    ],
    "parentLead": false,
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
    "status": "Strongly supported",
    "bio": "The Windham record of Salmon’s 1723 birth identifies his mother as Elizabeth and his father as Ezra Kingsley. The maiden name appears as Wight, Wright or White in different compiled genealogies; the marriage record remains needed.",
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
      "kingsleygenealogy",
      "salmon1723"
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
    "status": "Strongly supported",
    "bio": "His marriage to Sarah Saben on July 1, 1686 is recorded in Rehoboth town records, and the 1698 birth record of Ezra names John and Sarah as parents. The 1882 Sabin genealogy links Sarah to Samuel Sabin and Mary Billington. A published genealogy citing the Rehoboth birth record identifies Eldad and Mehitable as John’s parents; the original birth image still needs verification.",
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
      ],
      [
        "Father and mother",
        "Eldad and Mehitable, supported by reported 1665 birth and original 1679 probate"
      ]
    ],
    "sources": [
      "panejoyce",
      "kingsleygenealogy",
      "sarah1686",
      "ezra1698",
      "sabin1882",
      "john1665",
      "eldadwill1679"
    ],
    "parents": [
      "eldad",
      "mehitable"
    ],
    "parentLead": false,
    "spouse": "sarahsabin",
    "places": [
      "windham",
      "rehoboth"
    ],
    "stories": [
      {
        "title": "The 1679 probate breakthrough",
        "text": "Eldad’s original will names his wife Mehitable and son John, who was still under age, fitting the reported 1665 Rehoboth birth entry (the original birth image has not yet been independently inspected). It directs property to Mehitable and then to John. The record directly supports the father-son link; further corroboration with the later Windham records remains useful.",
        "sources": [
          "eldadwill1679",
          "john1665"
        ]
      }
    ]
  },
  {
    "id": "sarahsabin",
    "name": "Sarah Sabin Kingsley",
    "dates": "1667–1708/09 (reported)",
    "branch": "k",
    "status": "Strongly supported",
    "bio": "The 1882 Sabin genealogy explicitly identifies Sarah, born August 10, 1667, as the daughter of Samuel Sabin and Mary Billington and records her marriage to John Kingsley. The Mayflower Society independently lists Sarah among this couple’s children. The Rehoboth town marriage index confirms July 1, 1686, and the recorded birth of Ezra in 1698 names father John and mother Sarah. These sources distinguish Sarah from another woman with the same name and support the Kingsley–Billington connection.",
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
      "billington",
      "sabin1882",
      "sarah1686",
      "ezra1698"
    ],
    "parents": [
      "samuelsabin",
      "marybillington"
    ],
    "parentLead": false,
    "spouse": "johnk",
    "places": [
      "windham",
      "rehoboth"
    ],
    "note": "The early lineage is well supported; the complete descent to the modern Kingsleys still needs documentary review at the nineteenth-century generation. The official Silver Books should be checked for formal certification."
  },
  {
    "id": "eldad",
    "name": "Eldad Kingsley",
    "dates": "c. 1638–1679",
    "branch": "k",
    "status": "Documented person · paternal link",
    "bio": "Founding member of the Baptist church organized at Rehoboth in 1663. In 1667 the colonial court under Governor Thomas Prence ordered the group to stop meeting there, and it moved to Swansea. His father John’s 1677 will identifies him explicitly. Eldad’s own 1679 will names his wife Mehitable and son John, directly reinforcing the early Kingsley genealogy.",
    "facts": [
      [
        "Home",
        "Rehoboth, Massachusetts (compiled records)"
      ],
      [
        "Religion",
        "Baptist · founding church member, 1663"
      ],
      [
        "Probate",
        "1679 will names wife Mehitable and son John"
      ]
    ],
    "sources": [
      "panejoyce",
      "johnwill1677",
      "eldadwill1679",
      "swanseabaptist",
      "baptist1667",
      "kingsleyhousenom",
      "janeprenceparents"
    ],
    "spouse": "mehitable",
    "places": [
      "rehoboth",
      "kingsley-house",
      "swansea-baptist"
    ],
    "parents": [
      "johnkimmigrant"
    ],
    "parentLead": false,
    "stories": [
      {
        "title": "Religious freedom and colonial enforcement",
        "text": "The Plymouth court fined three church leaders and ordered everyone connected with the Rehoboth Baptist meeting to stop. Eldad was associated with this congregation as an original member, but the court order does not identify him individually as fined. Governor Thomas Prence, on a different proposed ancestral branch, presided.",
        "sources": [
          "swanseabaptist",
          "baptist1667",
          "janeprenceparents"
        ]
      }
    ]
  },
  {
    "id": "mehitable",
    "name": "Mehitable Mowry Kingsley",
    "dates": "c. 1644–after 1685",
    "branch": "k",
    "status": "Research lead",
    "bio": "Mehitable married Eldad Kingsley in 1662 and later married Timothy Brooks. A 1685 Providence deed, as cited in published genealogies, identifies Roger Mowry as her father and Eldad as her previous husband. Her parents lived in Salem before the witch trials and later in Rhode Island. Compiled records identify her as the mother of John Kingsley; an original birth image is still sought.",
    "facts": [
      [
        "Home region",
        "New England"
      ],
      [
        "First marriage",
        "9 May 1662 · Providence, Rhode Island"
      ],
      [
        "Second marriage",
        "Timothy Brooks, by 1680/81"
      ]
    ],
    "sources": [
      "panejoyce",
      "mowry1685",
      "mowry1900",
      "mowrymigration",
      "john1665",
      "eldadwill1679",
      "johnwill1677"
    ],
    "spouse": "eldad",
    "places": [
      "rehoboth"
    ],
    "parents": [
      "rogermowry",
      "maryjohnson"
    ],
    "parentLead": true
  },
  {
    "id": "samuelsabin",
    "name": "Samuel Sabin",
    "dates": "c. 1640–1699",
    "branch": "k",
    "status": "Strongly supported",
    "bio": "Samuel married Mary Billington in Rehoboth. The Mayflower Society lists six children, including Sarah. The 1882 Sabin genealogy identifies their Sarah as the wife of John Kingsly, with an exact marriage date matching the town register.",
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
      "panejoyce",
      "sabin1882",
      "sarah1686"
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
    "status": "Documented",
    "bio": "A second-generation resident of Plymouth Colony, and daughter of Mayflower passenger Francis Billington and Christian Penn. Her marriage to Samuel Sabin and their daughter Sarah are included in the Mayflower Society’s passenger genealogy. The 1882 Sabin genealogy specifically connects their daughter Sarah to John Kingsley, allowing the later Kingsley lineage to be followed through recorded births.",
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
      "panejoyce",
      "sabin1882",
      "sarah1686"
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
    "status": "Documented",
    "bio": "Francis sailed on the Mayflower in 1620 with his parents and elder brother. An English manor survey of 1650 identifies him as the son of John Billington and living in New England, providing independent evidence of the relationship. He married Christian Penn Eaton, widow of Mayflower passenger Francis Eaton, in Plymouth in July 1634. Their daughter Mary married Samuel Sabin. The nearby freshwater pond Billington Sea preserves the family name.",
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
        "July 1634 · Plymouth"
      ],
      [
        "Death",
        "December 3, 1684 · Middleborough, Massachusetts"
      ]
    ],
    "sources": [
      "billington",
      "billingtonamerican",
      "billingtonmuseum",
      "billingtonrecords"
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
    ],
    "note": "The Mayflower passenger and early family relationships are documented. Descent through the later Kingsley generations is strongly supported, not a completed lineage society application."
  },
  {
    "id": "christianpenn",
    "name": "Christian Penn Eaton Billington",
    "dates": "17th century",
    "branch": "k",
    "status": "Documented",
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
      "billington",
      "billingtonamerican",
      "billingtonmuseum",
      "pennland"
    ],
    "spouse": "francis",
    "places": [
      "plymouth"
    ],
    "stories": [
      {
        "title": "Land and an independent identity",
        "text": "Christian arrived aboard the Anne in 1623. She married Francis Eaton before marrying Francis Billington after Eaton died. Her own history is supported by Mayflower scholarship; there is no established kinship with William Penn, founder of Pennsylvania, and the shared surname alone cannot prove it.",
        "sources": [
          "pennland",
          "billington"
        ]
      }
    ]
  },
  {
    "id": "johnbillington",
    "name": "John Billington",
    "dates": "c. 1580–1630",
    "branch": "k",
    "status": "Documented",
    "bio": "John Billington sailed to Plymouth in 1620 with his wife Elinor and sons John and Francis and signed the Mayflower Compact. Possibly from Lincolnshire, England, he was not one of the Leiden Separatists. In 1630 he killed fellow colonist John Newcomen after an earlier dispute, was convicted of intentional murder and hanged at Plymouth — the colony’s first execution.",
    "facts": [
      [
        "Voyage",
        "Mayflower, 1620 · Compact signer"
      ],
      [
        "Spouse",
        "Elinor / Ellen"
      ],
      [
        "Land",
        "Three acres in the 1623 division"
      ],
      [
        "Victim",
        "John Newcomen"
      ],
      [
        "Execution",
        "Hanging, September 1630 · Plymouth"
      ]
    ],
    "sources": [
      "billington",
      "billingtonamerican",
      "billingtonmuseum",
      "billingtonrecords"
    ],
    "spouse": "elinor",
    "places": [
      "plymouth"
    ],
    "stories": [
      {
        "title": "An outsider in early Plymouth",
        "text": "Billington repeatedly clashed with colonial leaders. In March 1621 he was disciplined for disobeying the captain; he apologized and was released. He supported a challenge to Governor William Bradford’s leadership in 1624. Bradford’s correspondence records a strongly unfavorable opinion of him by 1625. The Billingtons received land in 1623 and shared in the 1627 cattle division.",
        "sources": [
          "billingtonmuseum",
          "billingtonrecords"
        ]
      },
      {
        "title": "John Newcomen’s killing and the 1630 trial",
        "text": "Bradford’s history identifies Newcomen, records an earlier quarrel and states that Newcomen died from a gunshot. A grand jury and trial jury found Billington guilty. Colony leaders consulted John Winthrop and others in Massachusetts Bay, who agreed on the death sentence. He was hanged in September 1630. The exact origin of the quarrel is not established: later accounts offer differing stories, and Thomas Morton, a critic of Plymouth’s leadership, portrayed Billington more sympathetically. The verdict and execution are documented, but the precise motive and details of the quarrel should not be treated as fact.",
        "sources": [
          "billingtonrecords",
          "billingtonmuseum",
          "billingtonamerican"
        ]
      },
      {
        "title": "His surviving family",
        "text": "His eldest son John died before him. Elinor and Francis survived; Elinor remarried in 1638. In 1651 Bradford recorded that Francis had married and had eight children. The proposed modern descent is through Francis, his daughter Mary and her daughter Sarah Sabin.",
        "sources": [
          "billingtonamerican",
          "billington",
          "sabin1882"
        ]
      }
    ]
  },
  {
    "id": "elinor",
    "name": "Elinor (Ellen) Billington",
    "dates": "died after 1642/43",
    "branch": "k",
    "status": "Documented",
    "bio": "Elinor sailed on the Mayflower with her husband John and their sons John and Francis. She later remarried Gregory Armstrong. Her birthplace and maiden name remain unknown; a Plymouth deed records her in 1642/43. The family remained in Plymouth after John’s execution. In 1638 she remarried Gregory Armstrong; a deed documents her in 1642/43.",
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
      "billington",
      "billingtonamerican",
      "billingtonmuseum",
      "billingtonrecords"
    ],
    "spouse": "johnbillington",
    "places": [
      "plymouth"
    ]
  },
  {
    "id": "rogermowry",
    "name": "Roger Mowry",
    "dates": "c. 1610–1666/67",
    "branch": "k",
    "status": "Documented person · ancestry lead",
    "bio": "Early New England immigrant associated with Plymouth, Salem and Providence. Church baptisms record children of Roger and Mary in Salem in the 1630s and 1640s. A 1700 deposition recalls land he sold to Emanuel Downing west of Salem, in the vicinity of modern Danvers according to a 1900 genealogy. He died decades before the Salem witch trials. There is no evidence that he participated in them.",
    "facts": [
      [
        "Salem connection",
        "Church records and historic land testimony"
      ],
      [
        "Later residence",
        "Providence, Rhode Island"
      ],
      [
        "Death",
        "5 January 1666/67 · Providence"
      ],
      [
        "Occupation and civic service",
        "Tavernkeeper; constable and surveyor (published records)"
      ]
    ],
    "sources": [
      "mowry1900",
      "mowry1685",
      "mowrymigration",
      "mowrytavern",
      "mowryfamily"
    ],
    "spouse": "maryjohnson",
    "places": [
      "salem-mowry",
      "mowry-tavern"
    ],
    "stories": [
      {
        "title": "A tavern at the center of Providence",
        "text": "Mowry’s establishment served more than drink: it was a gathering place for civic, religious and judicial life. The building survived into the twentieth century before demolition in 1900. His English birthplace is unresolved.",
        "sources": [
          "mowrytavern",
          "mowryfamily"
        ]
      }
    ]
  },
  {
    "id": "maryjohnson",
    "name": "Mary Johnson Mowry",
    "dates": "17th century–1679",
    "branch": "k",
    "status": "Documented person · ancestry lead",
    "bio": "Wife of Roger Mowry, named alongside him in Salem church baptism records. After Roger’s death she married John Kingsley of Rehoboth, according to the 1900 Mowry genealogy. She was buried in January 1679 before the witch trials. The proposed descent is through daughter Mehitable.",
    "facts": [
      [
        "First spouse",
        "Roger Mowry"
      ],
      [
        "Burial",
        "29 January 1679 · Rehoboth"
      ]
    ],
    "sources": [
      "mowry1900",
      "mowrymigration",
      "mowry1685",
      "johnsonheath",
      "mowryfamily",
      "johnwill1677",
      "eldadwill1679"
    ],
    "spouse": "rogermowry",
    "places": [
      "salem-mowry",
      "rehoboth",
      "mowry-tavern"
    ],
    "parents": [
      "johnjohnsoneng",
      "maryheath"
    ],
    "parentLead": true,
    "stories": [
      {
        "title": "The blended Kingsley and Mowry households",
        "text": "After tavernkeeper Roger Mowry died, Mary married John Kingsley. Her daughter Mehitable was married to John’s son Eldad. John’s will names wife Mary and son Eldad, and Eldad’s names wife Mehitable. Mary was John’s later wife, not the biological mother of Eldad.",
        "sources": [
          "mowryfamily",
          "johnwill1677",
          "eldadwill1679"
        ]
      }
    ]
  },
  {
    "id": "josephburgess",
    "name": "Joseph Burgess",
    "dates": "1701/02–after 1757",
    "branch": "k",
    "status": "Strongly supported",
    "bio": "Born in Yarmouth, Massachusetts, Joseph married Thankful Snow at Eastham on April 11, 1723. Their daughter Lydia married Salmon Kingsley.",
    "facts": [
      [
        "Birth",
        "26 February 1701/02 · Yarmouth"
      ],
      [
        "Marriage",
        "11 April 1723 · Eastham"
      ],
      [
        "Parents",
        "Joseph Burgess and Thomasine Bangs (heritage society)"
      ]
    ],
    "sources": [
      "hopkins5",
      "mayflowerpatriots"
    ],
    "spouse": "thankfulsnow",
    "places": [
      "cape-cod"
    ]
  },
  {
    "id": "thankfulsnow",
    "name": "Thankful Snow Burgess",
    "dates": "1701/02–after 1755",
    "branch": "k",
    "status": "Strongly supported",
    "bio": "Daughter of Nicholas Snow and Lydia Shaw of Cape Cod. The published heritage genealogy identifies her as a fourth-generation descendant of Stephen Hopkins and the mother of Lydia Burgess.",
    "facts": [
      [
        "Birth",
        "7 February 1701/02 · Harwich"
      ],
      [
        "Marriage",
        "11 April 1723 · Joseph Burgess"
      ],
      [
        "Parents",
        "Nicholas Snow and Lydia Shaw"
      ]
    ],
    "sources": [
      "hopkins4",
      "hopkins5",
      "mayflowerpatriots"
    ],
    "parents": [
      "nicholassnowjr",
      "lydiashaw"
    ],
    "spouse": "josephburgess",
    "places": [
      "cape-cod"
    ]
  },
  {
    "id": "nicholassnowjr",
    "name": "Nicholas Snow",
    "dates": "1663–1751/54",
    "branch": "k",
    "status": "Strongly supported",
    "bio": "Son of Mark Snow and Jane Prence; born in Eastham, he married Lydia Shaw and was father of Thankful Snow. His family later lived in Rochester, Massachusetts.",
    "facts": [
      [
        "Birth",
        "6 December 1663 · Eastham"
      ],
      [
        "Marriage",
        "4 April 1689 · Lydia Shaw"
      ],
      [
        "Death",
        "1751–1754 · Rochester"
      ]
    ],
    "sources": [
      "hopkins3",
      "hopkins4",
      "hopkins5"
    ],
    "parents": [
      "marksnow",
      "janeprence"
    ],
    "spouse": "lydiashaw",
    "places": [
      "cape-cod"
    ]
  },
  {
    "id": "lydiashaw",
    "name": "Lydia Shaw Snow",
    "dates": "c. 1670–1712 (reported)",
    "branch": "k",
    "status": "Strongly supported",
    "bio": "Daughter of Jonathan Shaw and Phoebe Watson, she married Nicholas Snow in 1689; their daughter Thankful continued the Mayflower descendant line.",
    "facts": [
      [
        "Marriage",
        "4 April 1689"
      ],
      [
        "Parents",
        "Jonathan Shaw and Phoebe Watson (heritage genealogy)"
      ]
    ],
    "sources": [
      "hopkins4",
      "hopkins5"
    ],
    "spouse": "nicholassnowjr",
    "places": [
      "cape-cod"
    ]
  },
  {
    "id": "marksnow",
    "name": "Mark Snow",
    "dates": "1628–1694",
    "branch": "k",
    "status": "Strongly supported",
    "bio": "Son of Constance Hopkins, a Mayflower passenger, and Nicholas Snow. Mark married first Ann Cooke and later Jane Prence. Their son Nicholas is the next generation in the proposed line.",
    "facts": [
      [
        "Birth",
        "9 May 1628 · Plymouth or Eastham"
      ],
      [
        "Marriage",
        "2 January 1660 · Jane Prence"
      ],
      [
        "Death",
        "November 1694 · Eastham"
      ]
    ],
    "sources": [
      "hopkins",
      "hopkins3",
      "hopkins4"
    ],
    "parents": [
      "nicholassnowsr",
      "constancehopkins"
    ],
    "spouse": "janeprence",
    "places": [
      "cape-cod"
    ]
  },
  {
    "id": "janeprence",
    "name": "Jane Prence Snow",
    "dates": "1637–1712",
    "branch": "k",
    "status": "Strongly supported",
    "bio": "Daughter of Plymouth Colony governor Thomas Prence and Mary Collier. Jane was Mark Snow’s second wife, and mother of Nicholas Snow. Thomas Prence’s earlier wife was a different woman; this does not by itself make Jane a Brewster descendant.",
    "facts": [
      [
        "Birth",
        "1 November 1637 · Duxbury"
      ],
      [
        "Marriage",
        "2 January 1660 · Mark Snow"
      ],
      [
        "Death",
        "28 May 1712 · Duxbury"
      ]
    ],
    "sources": [
      "hopkins3",
      "hopkins4",
      "janeprenceparents"
    ],
    "spouse": "marksnow",
    "places": [
      "cape-cod"
    ],
    "parents": [
      "thomasprence",
      "marycollier"
    ],
    "parentLead": false
  },
  {
    "id": "nicholassnowsr",
    "name": "Nicholas Snow",
    "dates": "c. 1600–1676",
    "branch": "k",
    "status": "Strongly supported",
    "bio": "Early Plymouth colonist who married Mayflower passenger Constance Hopkins around 1626. The couple had twelve children, including Mark Snow. Nicholas arrived after the Mayflower, not aboard it.",
    "facts": [
      [
        "Marriage",
        "c. 1626 · Plymouth"
      ],
      [
        "Son",
        "Mark Snow"
      ]
    ],
    "sources": [
      "hopkins",
      "hopkins3"
    ],
    "spouse": "constancehopkins",
    "places": [
      "plymouth",
      "cape-cod"
    ]
  },
  {
    "id": "constancehopkins",
    "name": "Constance Hopkins Snow",
    "dates": "1606–1677",
    "branch": "k",
    "status": "Strongly supported",
    "bio": "Crossed the Atlantic on the Mayflower in 1620 with her father Stephen, stepmother Elizabeth and siblings. About 14 years old on the voyage, she later married Nicholas Snow and settled in Eastham. Her son Mark’s descendants include Lydia Burgess Kingsley.",
    "facts": [
      [
        "Baptism",
        "11 May 1606 · Hursley, Hampshire, England"
      ],
      [
        "Voyage",
        "Mayflower, 1620"
      ],
      [
        "Marriage",
        "c. 1626 · Nicholas Snow"
      ],
      [
        "Death",
        "October 1677 · Eastham"
      ]
    ],
    "sources": [
      "hopkins",
      "hopkins3",
      "mayflowerpatriots"
    ],
    "parents": [
      "stephenhopkins",
      "marykent"
    ],
    "spouse": "nicholassnowsr",
    "places": [
      "hopkins-hursley",
      "plymouth",
      "cape-cod"
    ]
  },
  {
    "id": "stephenhopkins",
    "name": "Stephen Hopkins",
    "dates": "1581–1644",
    "branch": "k",
    "status": "Strongly supported",
    "bio": "One of the rare men with experience in both the first permanent English settlement in Virginia and the Plymouth Colony. In 1609, while traveling to Virginia on the Sea Venture, his ship was wrecked off Bermuda. He challenged the authority of the expedition’s leaders, was sentenced to death for mutiny and then pardoned. He survived the ordeal, reached Jamestown and later returned to England. In 1620 he sailed with his family on the Mayflower, signed its Compact, and helped the Plymouth colonists communicate with Indigenous people. His household received Samoset and Squanto. Later records also document legal disputes and fines. His daughter Constance is the next generation of this line.",
    "facts": [
      [
        "Baptism",
        "April 1581 · Upper Clatford, Hampshire"
      ],
      [
        "Earlier voyage",
        "Sea Venture, 1609 · Bermuda and Jamestown"
      ],
      [
        "Voyage",
        "Mayflower, 1620 · Compact signer"
      ],
      [
        "First wife",
        "Mary Kent"
      ],
      [
        "Second wife",
        "Elizabeth Fisher (not Constance’s mother)"
      ],
      [
        "Death",
        "Between June and July 1644 · Plymouth"
      ],
      [
        "Occupation and service",
        "Shopkeeper, minister’s clerk, tavernkeeper, colonial assistant"
      ]
    ],
    "sources": [
      "hopkins",
      "folgerhopkins",
      "mayflowerpatriots",
      "hopkinsengarchives",
      "hopkinsengstudy",
      "hopkinsprofileofficial",
      "hopkinsindigenous"
    ],
    "spouse": "marykent",
    "places": [
      "hopkins-clatford",
      "bermuda-seaventure",
      "jamestown",
      "plymouth",
      "norman-court",
      "pokanoket"
    ],
    "stories": [
      {
        "title": "A shipwreck that may have inspired Shakespeare",
        "text": "The wreck of the Sea Venture and the story of Stephen’s attempted rebellion have been linked by some scholars to The Tempest. The literary connection is plausible but not conclusively established. The shipwreck, his near-execution and pardon, and his later Mayflower passage are documented.",
        "sources": [
          "hopkins",
          "folgerhopkins"
        ]
      },
      {
        "title": "Diplomacy and the Wampanoag alliance",
        "text": "Stephen helped host Samoset and Tisquantum and joined Edward Winslow on a diplomatic journey to Ousamequin (Massasoit) with Indigenous assistance in 1621. This reflected mutual strategic interests, not European discovery of an empty country. Wampanoag communities had their own political structures.",
        "sources": [
          "hopkinsprofileofficial",
          "hopkinsindigenous"
        ]
      },
      {
        "title": "Public office, indenture and court convictions",
        "text": "Two indentured servants, Edward Doty and Edward Leister, traveled with the Hopkins household. Indenture was a form of bound labor distinct from hereditary chattel slavery. Stephen held public office, yet court fines followed a violent dispute with John Tisdale and repeated violations involving drink and excessive charges. The evidence reveals a complex person beyond the Mayflower story.",
        "sources": [
          "hopkinsprofileofficial"
        ]
      }
    ],
    "parents": [
      "johnhopkinseng",
      "elizabethwilliams"
    ],
    "parentLead": false
  },
  {
    "id": "marykent",
    "name": "Mary Kent Hopkins",
    "dates": "c. 1580s–before 1616",
    "branch": "k",
    "status": "Strongly supported",
    "bio": "Stephen Hopkins’ first wife and mother of Constance. She remained in England with their children when Stephen sailed for Virginia in 1609 and died before his return. She did not travel on the Mayflower.",
    "facts": [
      [
        "Marriage",
        "Before May 1604"
      ],
      [
        "Daughter",
        "Constance Hopkins, baptized 1606"
      ]
    ],
    "sources": [
      "hopkins",
      "hopkinsengstudy",
      "hopkinsengarchives"
    ],
    "spouse": "stephenhopkins",
    "places": [
      "hopkins-hursley"
    ],
    "stories": [
      {
        "title": "A Hampshire shopkeeper",
        "text": "Research on Mary’s 1613 probate inventory indicates that she and Stephen had operated a shop. He was away in Virginia, and the inventory described her as a widow; historians suggest he was presumed dead. Her own work and property records illuminate a life that otherwise often receives only a maiden name.",
        "sources": [
          "hopkinsengstudy",
          "hopkinsengarchives"
        ]
      }
    ]
  },
  {
    "id": "samueljenkins",
    "name": "Samuel H. Jenkins",
    "dates": "Born c. 1822–1827 · died c. 1890 (reported)",
    "branch": "b",
    "status": "Strongly supported · earlier ancestry lead",
    "spouse": "americajenkins",
    "bio": "An eastern Kentucky farmer, Samuel H. Jenkins married America Adkins in Morgan County on August 31, 1848. In 1850 they were enumerated next to John M. and Sarah Adkins. His real estate was valued at $300. The 1860 and 1870 censuses identify him in the same household as Amanda and her siblings; by 1870 his real estate was valued at $600, with $200 personal property. In 1880 he was 58, born Virginia, and reported his father was born North Carolina and mother Virginia. The 1850 census instead reports Kentucky and a younger age. Son John’s 1928 death certificate corroborates Samuel’s name and Virginia birthplace. The commonly reported full middle name Henry and birth/death dates remain to be confirmed.",
    "facts": [
      [
        "Birth",
        "c. 1822–1827 (ages vary); Virginia in 1860, 1870 and 1880; Kentucky in 1850"
      ],
      [
        "Occupation",
        "Farmer"
      ],
      [
        "Household",
        "Samuel, America, Amanda S., Maranda S., Benjamin F., William and Pietta Whitt"
      ],
      [
        "Name",
        "Samuel Henry is reported in a contributed tree; middle name unverified"
      ],
      [
        "Marriage",
        "August 31, 1848 · Morgan County, Kentucky (original register)"
      ],
      [
        "Property",
        "1850: $300 real estate; 1870: $600 real estate and $200 personal estate"
      ],
      [
        "Parents’ birthplaces",
        "Father North Carolina; mother Virginia (1880 census)"
      ]
    ],
    "sources": [
      "amanda1860",
      "amanda1880",
      "amandatree",
      "jenkinsmarriage1848",
      "jenkins1850",
      "jenkins1870",
      "jenkins1880",
      "johnjenkins1928",
      "henryjenkinslead"
    ],
    "note": "The 1848 marriage and census series establish this person’s identity and his strong relationship to Amanda. The earlier proposed parents Henry B. Jenkins Jr. and Sarah Peters are not linked by a verified record; leave that connection unproven.",
    "places": [
      "morgan-county",
      "elliott-county"
    ]
  },
  {
    "id": "americajenkins",
    "name": "America V. Adkins Jenkins",
    "dates": "Born c. 1827 · after 1880",
    "branch": "b",
    "status": "Strongly supported · earlier ancestry lead",
    "spouse": "samueljenkins",
    "bio": "America Adkins married Samuel H. Jenkins in Morgan County on August 31, 1848, as certified in the original marriage register. In 1850 the young couple were next to John M. and Sarah Adkins, strongly supporting the proposal that these neighbors were America’s parents. She appears in the 1860 household with Amanda at age seven, and the 1870 household lists Amanda at nineteen (wife’s name indexed as Emerine). The 1880 census records America V., 53, born Kentucky, with both parents born Kentucky. Her son John’s 1928 death certificate independently confirms her maiden name. Her exact birthplace and death date are not verified.",
    "facts": [
      [
        "Birth",
        "c. 1827 · Kentucky (1860 census)"
      ],
      [
        "Maiden name",
        "Adkins — confirmed by 1848 original marriage and son’s 1928 death certificate"
      ],
      [
        "Marriage",
        "August 31, 1848 · Morgan County, Kentucky (confirmed)"
      ],
      [
        "Parents’ birthplaces",
        "Both Kentucky, according to 1880 census; John M. Adkins recorded Virginia-born in 1850, a discrepancy"
      ]
    ],
    "sources": [
      "amanda1860",
      "amanda1880",
      "amandatree",
      "jenkinsmarriage1848",
      "jenkins1850",
      "jenkins1870",
      "jenkins1880",
      "johnjenkins1928",
      "johnadkins1823",
      "johnadkinstree"
    ],
    "note": "John and Sarah are compelling candidate parents because of the 1850 census proximity and compiled records, but the 1880 census says America’s father was born Kentucky, while John was recorded Virginia-born in 1850. This conflict and lack of explicit kinship mean the relationship remains proposed.",
    "places": [
      "morgan-county",
      "elliott-county"
    ],
    "parents": [
      "johnmadkins",
      "sarahadkins"
    ],
    "parentLead": true,
    "stories": [
      {
        "title": "A new marriage record solves a date conflict",
        "text": "The original Morgan County register distinguishes the August license entry from the marriage certification on August 31, 1848. The 1850 census shows the couple next to John and Sarah Adkins, while the 1928 certificate of their son reaffirms America’s maiden name.",
        "sources": [
          "jenkinsmarriage1848",
          "jenkins1850",
          "johnjenkins1928"
        ]
      }
    ]
  },
  {
    "id": "johnmadkins",
    "name": "John M. Adkins",
    "dates": "c. 1806–1865 (death reported)",
    "branch": "b",
    "status": "Research lead · candidate parent",
    "spouse": "sarahadkins",
    "bio": "Virginia-born farmer John M. Adkins, age 44, was recorded in 1850 with Sarah, 43, and a large family, immediately next to Samuel H. and America Jenkins. His property was valued at $1,500. A Pike County marriage return records John Adkins marrying Sary Adkins August 14, 1823. Compiled genealogy places America among their children and proposes Thomas Adkins and Olivia Morgan as John’s parents. An older woman whose name looks like Olivia Adkins, aged 70, appears in a nearby Adkins household in the 1850 census; that is a lead, not proven parentage.",
    "facts": [
      [
        "Birth",
        "c. 1806 · Virginia (1850 census)"
      ],
      [
        "Occupation",
        "Farmer"
      ],
      [
        "Property",
        "$1,500 real estate in 1850"
      ],
      [
        "Possible marriage",
        "August 14, 1823 · Pike County to Sary Adkins"
      ],
      [
        "Possible parents",
        "Thomas Adkins and Olivia Morgan (unverified compiled genealogy)"
      ],
      [
        "Death",
        "1865 in Morgan County (compiled; original pending)"
      ]
    ],
    "note": "The relationship to America is strongly suggested by proximity and submitted family history, not an explicit record. America’s 1880 report of a Kentucky-born father conflicts with John’s Virginia birthplace.",
    "places": [
      "morgan-county",
      "pike-county"
    ],
    "sources": [
      "jenkins1850",
      "johnadkins1823",
      "johnadkinstree",
      "jenkins1880"
    ]
  },
  {
    "id": "sarahadkins",
    "name": "Sarah “Sary” Adkins",
    "dates": "Born c. 1807 · died c. 1852 (reported)",
    "branch": "b",
    "status": "Research lead · candidate parent",
    "spouse": "johnmadkins",
    "bio": "Sarah Adkins, 43 and Kentucky-born, appears in the 1850 household of John M. Adkins, next to the young Jenkins couple. The original 1823 Pike County marriage return names John Adkins and Sary Adkins. The same maiden and married surname is explicitly recorded. A compiled Adkins genealogy proposes that America is their daughter.",
    "facts": [
      [
        "Birth",
        "c. 1807 · Kentucky (1850 census)"
      ],
      [
        "Possible marriage",
        "August 14, 1823 · Pike County, John Adkins and Sary Adkins"
      ],
      [
        "Residence",
        "Morgan County, Kentucky (1850)"
      ],
      [
        "Death",
        "c. 1852 reported; original not yet obtained"
      ]
    ],
    "note": "The 1823 return corroborates the names and surname, but a direct record naming America as their daughter is still sought.",
    "places": [
      "morgan-county",
      "pike-county"
    ],
    "sources": [
      "jenkins1850",
      "johnadkins1823",
      "johnadkinstree"
    ]
  },
  {
    "id": "reubenlong",
    "name": "Reuben Long",
    "dates": "c. 1730–1791/92",
    "branch": "k",
    "status": "Research lead · patriot candidate",
    "bio": "Culpeper County, Virginia landholder proposed as Mary “Polly” Harrison Long’s father. A published will abstract names his wife Mary and daughter Polly, wife of John Nash. Compiled histories cite patriotic material support for the Culpeper Battalion and DAR National Number 154379. The 1783 tax list is reported to list 16 enslaved people under Reuben; the original list and will remain to be inspected. He must not be confused with the younger Reuben Long who obtained a Continental service pension.",
    "facts": [
      [
        "Residence",
        "Culpeper County, Virginia"
      ],
      [
        "Will",
        "December 29, 1791; proved June 18, 1792 (published abstract)"
      ],
      [
        "Patriotic service",
        "Straw supplied to Culpeper Battalion, reported; DAR application reference 154379"
      ],
      [
        "Slavery",
        "16 enslaved people reported in 1783 tax list; original sought"
      ]
    ],
    "sources": [
      "longhistory",
      "longwillabstract",
      "nashmetts"
    ],
    "spouse": "maryharrison",
    "places": [
      "culpeper"
    ],
    "note": "Exact military service and current DAR patriot identification not independently verified."
  },
  {
    "id": "maryharrison",
    "name": "Mary Harrison Long",
    "dates": "18th century",
    "branch": "k",
    "status": "Research lead",
    "bio": "Proposed mother of Polly Harrison Long Nash and wife of Reuben Long, identified in the published 1791 will abstract and Long family history. Original probate records still needed.",
    "facts": [
      [
        "Spouse",
        "Reuben Long (published will abstract)"
      ],
      [
        "Daughter",
        "Polly Harrison Long Nash (proposed)"
      ]
    ],
    "sources": [
      "longhistory",
      "longwillabstract"
    ],
    "spouse": "reubenlong",
    "places": [
      "culpeper"
    ]
  },
  {
    "id": "johnkimmigrant",
    "name": "John Kingsley (immigrant)",
    "dates": "17th century–1678",
    "branch": "k",
    "status": "Documented person",
    "bio": "An early English immigrant, established at Dorchester and later at Rehoboth. He signed the Dorchester church covenant in 1636. In 1676 his appeal to Connecticut described suffering, hunger and exploitation during the colonial war. His 1677 will names wife Mary and son Eldad. His exact English birthplace remains unknown.",
    "facts": [
      [
        "Faith",
        "Dorchester church covenant signatory, 1636"
      ],
      [
        "Document",
        "1676 appeal for food relief"
      ],
      [
        "Probate",
        "1677 will names son Eldad"
      ],
      [
        "English origin",
        "Not established"
      ]
    ],
    "sources": [
      "dorchester1636",
      "johnletter1676",
      "connecticutrelief",
      "johnwill1677",
      "kingsleyhouse",
      "kingsleyhousenom",
      "awashonks1671"
    ],
    "spouse": "maryjohnson",
    "places": [
      "rehoboth",
      "kingsley-house"
    ],
    "stories": [
      {
        "title": "In his own words: hunger and relief",
        "text": "His 1676 letter denounces fellow colonists taking advantage of desperate people, asks for food and calls for organized distribution through a church deacon. It also calls Indigenous enemies “wolfish heathen,” language that reflected his religious worldview and dehumanized Native people. The letter records real civilian suffering, but must be read alongside Indigenous accounts of dispossession and resistance. His appeal includes the words “Now misery cales for mersey” and “O new ingle., when wilt thou leave opresing”. Spelling follows the published transcript.",
        "sources": [
          "johnletter1676",
          "connecticutrelief",
          "awashonks1671"
        ]
      }
    ]
  },
  {
    "id": "thomasprence",
    "name": "Governor Thomas Prence",
    "dates": "c. 1600–1673",
    "branch": "k",
    "status": "Strongly supported",
    "bio": "Immigrated aboard the Fortune in 1621 and rose from modest English origins to become a leading Plymouth official. He took part in a trade monopoly involving Indigenous peoples and a Kennebec River trading partnership. As governor, he presided over religious restrictions and increasingly coercive colonial policies toward Indigenous neighbors. He died before King Philip’s War.",
    "facts": [
      [
        "English father",
        "Thomas Prence, Lechlade carriage maker"
      ],
      [
        "Migration",
        "Fortune, 1621"
      ],
      [
        "Public service",
        "Assistant or governor, 1632–1673"
      ],
      [
        "Trade",
        "Colonial undertaker; Kennebec trade partnership"
      ],
      [
        "Daughter",
        "Jane Prence, with second wife Mary Collier"
      ]
    ],
    "sources": [
      "prenceodnb",
      "janeprenceparents",
      "prencequakers",
      "baptist1667",
      "awashonks1671",
      "plymouthgovernance",
      "wabanaki",
      "plymouthwitch",
      "swanseabaptist",
      "prence1632",
      "prence1632read",
      "prence1646",
      "prence1663deed",
      "awashonksfacsimile"
    ],
    "parents": [
      "thomasprencesr"
    ],
    "parentLead": true,
    "spouse": "marycollier",
    "places": [
      "plymouth",
      "cape-cod",
      "lechlade",
      "kennebec-trade"
    ],
    "stories": [
      {
        "title": "Quaker persecution and the Baptist case",
        "text": "Colonial officials imposed penalties on religious dissenters. Prence’s court ordered the suppression of the Rehoboth Baptist meetings in 1667, including the congregation Eldad Kingsley helped found. Quakers endured fines, physical punishment and confiscation; royal intervention in 1661 checked the persecution. Prence’s authority and the colony’s institutions both mattered.",
        "sources": [
          "prencequakers",
          "baptist1667",
          "swanseabaptist"
        ]
      },
      {
        "title": "Awashonks speaks for her people",
        "text": "In 1671 the Sakonnet Wampanoag leader Awashonks wrote to Prence. She sought to protect her community’s authority and negotiate Plymouth’s jurisdiction in the face of colonial pressure. The letter is a surviving Indigenous political voice, not simply a footnote to the governor’s biography. He died in 1673 before the war that followed.",
        "sources": [
          "awashonks1671",
          "plymouthgovernance"
        ]
      },
      {
        "title": "A Plymouth witchcraft accusation — not Salem",
        "text": "In 1661, during his administration, Goodwife Holmes was accused of witchcraft; the accuser was found liable for false allegations. The case did not establish a personal role for Prence, and was decades before the Salem trials.",
        "sources": [
          "plymouthwitch"
        ]
      },
      {
        "title": "His signature on an early colonial letter",
        "text": "On 6 February 1631/32 Bradford, Prence, Standish, Fuller and Alden signed a letter to Governor John Winthrop concerning how people could travel or take employment between the colonies. The letter distinguishes temporary workers from permanent residents, including indentured servants. The Boston Public Library manuscript is reproduced and transcribed in the 1907 Mayflower Descendant.",
        "sources": [
          "prence1632",
          "prence1632read"
        ]
      },
      {
        "title": "A letter about Shawomet and a land transfer",
        "text": "The John Carter Brown Library catalogs a 6 April 1646 letter about Shawomet signed by Prence, Bradford, Winslow and John Browne; the folder contains a transcription. Its text has not yet been obtained. The Sturgis Library separately digitizes a handwritten copy of a December 1663 land conveyance from Sachemas to Bradford and Prence. These records illuminate the intersection of colonial government and Indigenous land rights.",
        "sources": [
          "prence1646",
          "prence1663deed",
          "awashonksfacsimile"
        ]
      }
    ]
  },
  {
    "id": "marycollier",
    "name": "Mary Collier Prence",
    "dates": "Baptized 1612 · 17th century",
    "branch": "k",
    "status": "Strongly supported",
    "bio": "English-born daughter of Plymouth merchant and assistant William Collier. She married Thomas Prence in 1635, after his first wife Patience Brewster died. Jane Prence, the mother of Nicholas Snow Jr., belonged to this second marriage; no descent from William Brewster follows through Jane.",
    "facts": [
      [
        "Baptism",
        "18 February 1612 · St. Olave, Southwark (reported register)"
      ],
      [
        "Marriage",
        "1 April 1635 · Thomas Prence"
      ],
      [
        "Daughter",
        "Jane Prence"
      ]
    ],
    "sources": [
      "janeprenceparents",
      "marycolliereng",
      "colliermerchant"
    ],
    "parents": [
      "williamcollier",
      "janeclark"
    ],
    "parentLead": true,
    "spouse": "thomasprence",
    "places": [
      "st-olave-southwark"
    ]
  },
  {
    "id": "thomasprencesr",
    "name": "Thomas Prence Sr.",
    "dates": "Died c. 1630",
    "branch": "k",
    "status": "Strongly supported · English records lead",
    "bio": "A carriage maker associated with Lechlade in Gloucestershire. Oxford Dictionary of National Biography identifies him as the father of the colonial governor. His own parents and precise life dates remain unresolved.",
    "facts": [
      [
        "Trade",
        "Carriage maker"
      ],
      [
        "Location",
        "Lechlade, Gloucestershire, England"
      ]
    ],
    "sources": [
      "prenceodnb"
    ],
    "places": [
      "lechlade"
    ]
  },
  {
    "id": "williamcollier",
    "name": "William Collier",
    "dates": "c. 1585–c. 1671",
    "branch": "k",
    "status": "Strongly supported",
    "bio": "An English merchant and Plymouth investor who emigrated to New England and served as a colonial magistrate. English guild and parish records are cited in research on his marriage and trade. As an assistant he participated in proceedings that punished Quakers in 1658.",
    "facts": [
      [
        "Trade",
        "Merchant; London grocers’ guild records cited"
      ],
      [
        "Marriage",
        "16 May 1611 · St. Olave, Southwark (reported)"
      ],
      [
        "Civic office",
        "Plymouth Colony assistant"
      ],
      [
        "Religious repression",
        "Named in 1658 court proceedings"
      ]
    ],
    "sources": [
      "colliermerchant",
      "marycolliereng",
      "collier1658",
      "collier1658dec"
    ],
    "spouse": "janeclark",
    "places": [
      "plymouth",
      "st-olave-southwark"
    ],
    "stories": [
      {
        "title": "Magistrate and religious restrictions",
        "text": "The published 1658 proceedings place Collier among court assistants when punishments associated with Quaker gatherings were ordered. That demonstrates institutional participation; the records reviewed do not establish which particular penalties he advocated or administered.",
        "sources": [
          "collier1658",
          "collier1658dec"
        ]
      }
    ]
  },
  {
    "id": "janeclark",
    "name": "Jane Clark Collier",
    "dates": "17th century",
    "branch": "k",
    "status": "Research lead",
    "bio": "Reported wife of William Collier and mother of Mary. Their 1611 marriage is cited in English parish research. Original parish entry and maiden-name linkage remain to be independently checked.",
    "facts": [
      [
        "Marriage",
        "16 May 1611 · St. Olave, Southwark (reported)"
      ]
    ],
    "sources": [
      "colliermerchant",
      "marycolliereng"
    ],
    "spouse": "williamcollier",
    "places": [
      "st-olave-southwark"
    ]
  },
  {
    "id": "johnhopkinseng",
    "name": "John Hopkins of Upper Clatford",
    "dates": "16th century",
    "branch": "k",
    "status": "Strongly supported",
    "bio": "Father of Stephen Hopkins, identified in scholarly Hampshire parish research and the Mayflower Society profile. He had children by first wife Agnes Borrowe and second wife Elizabeth Williams. The Hampshire Archives identifies the Hopkins and Williams families with farming at Norman Court.",
    "facts": [
      [
        "Son",
        "Stephen, baptized 30 April 1581"
      ],
      [
        "Work context",
        "Farming families at Norman Court"
      ],
      [
        "Marriage",
        "28 July 1579 · All Saints, Upper Clatford (reported parish register)"
      ]
    ],
    "sources": [
      "hopkinsengarchives",
      "hopkinsengstudy",
      "hopkinsprofileofficial",
      "johnshopkinsname",
      "hopkins1579"
    ],
    "spouse": "elizabethwilliams",
    "places": [
      "norman-court",
      "hopkins-clatford"
    ],
    "stories": [
      {
        "title": "Not the Johns Hopkins hospital family, as far as records show",
        "text": "The founder of Johns Hopkins University and Hospital was born in 1795; his given name derives from his great-grandmother Margaret Johns, who married Gerard Hopkins in Maryland in 1700. The proposed family’s John Hopkins is the Hampshire father of Stephen, baptized in 1581. No connecting record links the two immigrant families; a distant common ancestor in England is possible but not demonstrated.",
        "sources": [
          "johnshopkinsname",
          "hopkins1579",
          "hopkinsengarchives"
        ]
      }
    ]
  },
  {
    "id": "elizabethwilliams",
    "name": "Elizabeth Williams Hopkins",
    "dates": "16th century",
    "branch": "k",
    "status": "Strongly supported",
    "bio": "Stephen Hopkins’s mother according to Christensen’s English parish research and the General Society of Mayflower Descendants. The Williams and Hopkins families were associated with farming at Norman Court in Upper Clatford. Her parents have not yet been established here.",
    "facts": [
      [
        "Son",
        "Stephen Hopkins"
      ],
      [
        "English location",
        "Upper Clatford, Hampshire"
      ],
      [
        "Marriage",
        "28 July 1579 · All Saints, Upper Clatford (reported parish register)"
      ]
    ],
    "sources": [
      "hopkinsengarchives",
      "hopkinsengstudy",
      "hopkinsprofileofficial",
      "hopkins1579"
    ],
    "spouse": "johnhopkinseng",
    "places": [
      "norman-court",
      "hopkins-clatford"
    ],
    "stories": [
      {
        "title": "The family at Norman Court",
        "text": "Local heritage research reports that John and Elizabeth married at All Saints in Upper Clatford, July 28, 1579, following the death of John’s first wife Agnes Borrowe. Stephen’s sister Susannah was baptized there in 1584. A 1553 tithe dispute and archive inquisition connect the Hopkins and Williams surnames with Norman Court, but do not yet establish Elizabeth’s own parents.",
        "sources": [
          "hopkins1579",
          "hopkinsengarchives"
        ]
      }
    ]
  },
  {
    "id": "johnjohnsoneng",
    "name": "Capt. John Johnson",
    "dates": "c. 1588–1659",
    "branch": "k",
    "status": "Strongly supported · English records lead",
    "bio": "English emigrant and colonial quartermaster, associated with the 1613 marriage of John Johnson and Mary Heath in Ware, Hertfordshire. The Mowry family research identifies him as the father of Mary Johnson. More direct parish and probate evidence should be checked.",
    "facts": [
      [
        "Marriage",
        "1613 · Ware, Hertfordshire (reported)"
      ],
      [
        "Occupation",
        "Quartermaster / colonial service (reported)"
      ]
    ],
    "sources": [
      "johnsonheath",
      "mowryfamily"
    ],
    "spouse": "maryheath",
    "places": [
      "ware-hertfordshire"
    ]
  },
  {
    "id": "maryheath",
    "name": "Mary Heath Johnson",
    "dates": "1590s–1629 (reported)",
    "branch": "k",
    "status": "Research lead",
    "bio": "Reported first wife of John Johnson and mother of Mary Johnson Mowry. Their Ware marriage and English origins are supported by published research; original parish entries remain to be independently examined.",
    "facts": [
      [
        "Marriage",
        "1613 · Ware, Hertfordshire (reported)"
      ]
    ],
    "sources": [
      "johnsonheath",
      "mowryfamily"
    ],
    "spouse": "johnjohnsoneng",
    "places": [
      "ware-hertfordshire"
    ]
  },
  {
    "id": "hansjacobruop",
    "name": "Hans Jacob Ruop",
    "dates": "17th century–before Nov. 1703",
    "branch": "k",
    "status": "Strongly supported · parish excerpt",
    "bio": "The reproduced 1703 Ötisheim parish marriage entry for daughter Ursula identifies her late father Jacob Ruop, a citizen and local gravedigger. The manuscript image and its printed transcription were inspected. His own baptism, marriage and burial entries have not yet been found.",
    "facts": [
      [
        "Occupation",
        "Gravedigger"
      ],
      [
        "Daughter",
        "Ursula Ruop, married November 6, 1703"
      ],
      [
        "Place",
        "Ötisheim, Württemberg"
      ]
    ],
    "sources": [
      "germannanote70",
      "otisheimarchion",
      "germanMarriage1703"
    ],
    "places": [
      "oetisheim"
    ]
  },
  {
    "id": "conraddurr",
    "name": "Conrad Dürr",
    "dates": "17th century",
    "branch": "k",
    "status": "Research lead · parish-register extract",
    "bio": "The 1646 Dußlingen marriage extract identifies Anna Dürr as Conrad’s daughter. His own baptism, spouse and precise dates are not established; he is a proposed new ancestor based on the published extract.",
    "facts": [
      [
        "Daughter",
        "Anna Dürr, married Martin Breyal in 1646"
      ],
      [
        "Evidence",
        "Derivative register extract; original image sought"
      ]
    ],
    "sources": [
      "germanEarlyMarriage",
      "dusslingenarchion"
    ],
    "places": [
      "dusslingen"
    ]
  },
  {
    "id": "hansschelling",
    "name": "Hans (Johannes) Schelling",
    "dates": "17th century",
    "branch": "k",
    "status": "Research lead · parish-register extract",
    "bio": "The August 1678 Dußlingen marriage extract identifies Margaretha as daughter of Hans. A published pedigree gives his name as Johannes Schelling, a common equivalent of Hans, and his wife as Agnes Dürr. His own records are still sought.",
    "facts": [
      [
        "Daughter",
        "Margaretha, married Conrad Breyel in 1678"
      ],
      [
        "Evidence",
        "Derivative register extract"
      ]
    ],
    "sources": [
      "germanEarlyMarriage",
      "germanSchelling"
    ],
    "places": [
      "dusslingen"
    ],
    "spouse": "agnesdurr"
  },
  {
    "id": "agnesdurr",
    "name": "Agnes Dürr",
    "dates": "17th century",
    "branch": "k",
    "status": "Research lead · parish-register extract",
    "bio": "The 1992 parish-based Broyles compilation identifies Agnes as mother of Margaretha Schelling. Original baptism and marriage entries for this branch have not yet been independently reviewed; no relationship to Anna Dürr is assumed.",
    "facts": [
      [
        "Daughter",
        "Margaretha Schelling (reported)"
      ],
      [
        "Evidence",
        "Published pedigree; original record sought"
      ]
    ],
    "sources": [
      "germanSchelling",
      "dusslingenarchion"
    ],
    "places": [
      "dusslingen"
    ],
    "spouse": "hansschelling"
  },
  {
    "id": "josephworley",
    "name": "Joseph A. Worley",
    "dates": "1803–1875 (reported)",
    "branch": "k",
    "status": "Documented · father of Nannie",
    "bio": "Father of Nancy Josephine “Nannie” Worley Kingsley, as established by his signed February 9, 1875 will. He held real and personal property in the Hamblen County area and instructed his executors to manage its sale. The will explicitly identifies six children and appoints son-in-law R. E. Kingsley as one of three executors. Compiled genealogy reports birth in Carter County and death in Whitesburg; his parents are not yet established by primary records. His middle initial A. is supplied by Nannie’s death record. The 1850 census records Joseph and Jane with their household; his 1841 purchase of 140 acres on Bent Creek is cited in deed book W p. 222.",
    "facts": [
      [
        "Relationship",
        "Kirby’s paternal 2× great-grandfather"
      ],
      [
        "Will",
        "February 9, 1875; codicil March 11"
      ],
      [
        "Children",
        "William L., A. G., Mariah Stuart, Amanda J. Donaldson, K. I. Haney and Nannie J. Kingsley"
      ],
      [
        "Executors",
        "W. J. Donaldson, H. S. Worley, R. E. Kingsley"
      ],
      [
        "Birth and death",
        "April 12, 1803 – June 17, 1875 (compiled dates)"
      ],
      [
        "Parents",
        "Possible John Joseph Worley and Nancy Ann Hendry; not proved"
      ]
    ],
    "stories": [
      {
        "title": "An early American inventor? A patent to investigate",
        "text": "The original U.S. patent no. 1,643 was granted on June 20, 1840 to Joseph Worley of Hawkins County, Tennessee, for a machine to cut animal feed. The name and neighboring county fit the broad geography of our Joseph; confirmation requires residence, occupation or signature comparisons. It is not treated as his patent until the inventor has been identified.",
        "sources": [
          "josephpatentlead"
        ]
      },
      {
        "title": "Federal war claims offer a new route to Joseph’s identity and family",
        "text": "Congress authorized $228 to Joseph Worley of Hamblen County in July 1876 under the 1864 Treasury claims law for military stores and subsistence supplied to the United States Army. The law had been extended to loyal citizens of Tennessee; this is strong evidence of a plausible Union-loyalty claim, not proof of military service. In December 1899 a separate congressional bill sought relief for the estate of a deceased Joseph Worley of Hamblen County. These are promising original federal records, especially if the underlying claim has affidavits and names of relatives or heirs. The claims files, outcome of the later bill, and any connection to Elizabeth remain unverified.",
        "sources": [
          "josephwarclaim1876",
          "josephwarclaim1900",
          "josephclaimlaw",
          "josephclaimsstate"
        ]
      },
      {
        "title": "Elizabeth Worley and Joseph’s parentage: evidence audit",
        "text": "Elizabeth Worley Carriger’s marriage to Elihu Embree is supported by a scholarly biography and an indexed family Bible; the Hendry wills name an Elizabeth Worley in the older family. Neither proves she was the same Elizabeth, nor identifies Joseph A. as her brother. John Worley’s 1793 tax-list entry supplies another location clue, not a parent-child record. No relationship is promoted from hypothesis; the 1815 White County will remains inconsistent with Joseph’s reported 1803 birth.",
        "sources": [
          "embreeanb",
          "embreebible",
          "hendrywills",
          "worley1793tax",
          "worleywhiteconflict",
          "josephworleywill",
          "embreefull"
        ]
      },
      {
        "title": "The original will and family estate",
        "text": "Joseph directs the disposal of land and other property and distribution among his children. His instructions expressly identify Nannie by her married name and give her and two sisters what appears to be an extra $350 each; his son-in-law Roswell is an executor. He provides for land sale terms and a subsequent codicil. The precise estate valuation and settlement are still sought.",
        "sources": [
          "josephworleywill",
          "josephworleycodicil",
          "josephworleyabstract"
        ]
      },
      {
        "title": "The Carter County parentage hypothesis — not proved",
        "text": "The contributed FamilySearch profile names John Joseph Worley and Nancy Hendry. Their association with Carter County is supported by historical references, but no record located expressly names our Joseph as their child. A different White County John’s 1815 will names son Joseph and Joseph’s already living eldest daughter Agnes; this cannot safely be the Joseph born about 1803. The 1806 Carter deed witness Joseph likewise appears to be a different person. Treat the dashed path as a hypothesis.",
        "sources": [
          "worleyelderlead",
          "worleywhiteconflict",
          "worleyjohnhistorical"
        ]
      },
      {
        "title": "The missing link — county records rather than online trees",
        "text": "No record yet names Joseph as the child of John and Nancy. A submitted tree lists him among their children with no sources on the linked profile, whereas another compiled family group omits him. Early census returns for Carter County are missing through 1820. The deed index begins in 1795; loose probate and guardian indexes begin in 1796, and surviving Carter, Frederick and Jefferson records offer a better path to his parentage.",
        "sources": [
          "worleyelderlead",
          "worleyjohnhistorical",
          "carterprobate",
          "carterdeeds",
          "carterrecordloss"
        ]
      },
      {
        "title": "A grandson who founded a women’s college",
        "text": "Joseph’s 1875 will names his daughter Mariah Stuart. Her son George Rutledge Stuart’s 1911 biography names Joseph Worley and Maria Gaines as his maternal grandparents, suggesting Joseph may have had an earlier marriage. A Methodist history recounts George working for clothing at age twelve, teaching to pay for college, changing denominations and founding Centenary College for girls in Cleveland, Tennessee, then preaching alongside Sam Jones. The maternal identity of Mariah and the possible first marriage still require records.",
        "sources": [
          "josephworleywill",
          "worleystuartbio",
          "stuartmethodist"
        ]
      },
      {
        "title": "1799 property transaction — useful, but not a birth record",
        "text": "A court-record typescript puts Mary Worley, John Powers of Frederick County, and two Henry/Humphreys-connected witnesses together in Carter County in 1799. This helps trace the older Worley–Hendry cluster but never names Joseph. The reported 1803 birthplace and his suggested parents still lack a direct link. The Carter County 1794–1847 published transcript is narrow; the search is not proof that no other relevant record survives.",
        "sources": [
          "miny1799transcript",
          "miny1799book",
          "hendrywills"
        ]
      }
    ],
    "sources": [
      "josephpatentlead",
      "josephwarclaim1876",
      "josephwarclaim1900",
      "josephclaimlaw",
      "josephclaimsstate",
      "worley1793tax",
      "embreefull",
      "josephworleywill",
      "josephworleycodicil",
      "josephworleyabstract",
      "josephworleygravelead",
      "worleystuartbio",
      "worleyelderlead",
      "nanniedeath1916",
      "worleycensus1850",
      "jacobdeedabstract",
      "worleywhiteconflict",
      "worleyjohnhistorical",
      "carterprobate",
      "carterdeeds",
      "carterrecordloss",
      "stuartmethodist",
      "miny1799transcript",
      "miny1799book",
      "hendrywills"
    ],
    "places": [
      "hamblen-worley",
      "bent-creek"
    ],
    "spouse": "janekirkpatrick",
    "parents": [
      "johnjosephworley",
      "nancyhendry"
    ],
    "parentLead": true
  },
  {
    "id": "janekirkpatrick",
    "name": "Jane Kirkpatrick Brown Worley",
    "dates": "1802–1875 (reported)",
    "branch": "k",
    "status": "Documented · mother of Nannie",
    "bio": "Nannie’s mother is explicitly named in the 1916 death record. Jane Kirkpatrick married John Brown in Jefferson County in 1823 and Jane Brown married Joseph Worley there in 1834. The census places her with Joseph and Nancy in 1850. The Jarnagin Collection and 1841 deed abstracts point to Jacob Kirkpatrick as her father; Isabella White is her likely mother. Exact birth and death dates are compiled.",
    "facts": [
      [
        "Relationship",
        "Kirby’s paternal 2× great-grandmother"
      ],
      [
        "First marriage",
        "John Brown · 1823, Jefferson County"
      ],
      [
        "Second marriage",
        "Joseph Worley · Feb 7, 1834"
      ],
      [
        "Motherhood",
        "Named on Nannie’s death certificate"
      ],
      [
        "Proposed parents",
        "Jacob Kirkpatrick and Isabel White"
      ]
    ],
    "sources": [
      "nanniedeath1916",
      "worleycensus1850",
      "janebrown1823",
      "worleybrown1834",
      "janefstree",
      "jacobdeedabstract",
      "jacobdeedcatalog"
    ],
    "parents": [
      "jacobkirkpatrick",
      "isbellwhite"
    ],
    "parentLead": true,
    "spouse": "josephworley",
    "places": [
      "bent-creek",
      "hamblen-worley"
    ],
    "stories": [
      {
        "title": "Two surnames explained",
        "text": "The first married name was Brown, not her birth name. This is evidenced by the 1823 and 1834 marriage abstracts, both in Jefferson County, and by her daughter’s death certificate.",
        "sources": [
          "janebrown1823",
          "worleybrown1834",
          "nanniedeath1916"
        ]
      }
    ]
  },
  {
    "id": "jacobkirkpatrick",
    "name": "Jacob Kirkpatrick",
    "dates": "c. 1771–1844",
    "branch": "k",
    "status": "Research lead · strong deed abstracts",
    "bio": "Several 1841 Jefferson County deed abstracts explicitly identify Jane Worley as Jacob’s daughter and Joseph Worley as his son-in-law. A 1797 deed from John Kirkpatrick to Jacob, James and Wilkins Kirkpatrick corroborates the earlier family grouping. Jacob married Isabel White in 1800 and held land around Bent Creek. The deed scans have not been independently inspected.",
    "facts": [
      [
        "Marriage",
        "9 April 1800, Greene County, Tennessee"
      ],
      [
        "Deeds",
        "Book W, pp. 215, 218–220, 222"
      ],
      [
        "Land",
        "Bent Creek and White Horn Fork"
      ],
      [
        "Possible father and mother",
        "John Kirkpatrick and Jennie Wilkins"
      ]
    ],
    "sources": [
      "jacobdeedabstract",
      "jacobdeedcatalog",
      "jacobmarriage1800",
      "kirkpatrickgood",
      "johnkirkdeeds"
    ],
    "parents": [
      "johnkirkpatrick",
      "jenniewilkins"
    ],
    "parentLead": true,
    "spouse": "isbellwhite",
    "places": [
      "bent-creek"
    ]
  },
  {
    "id": "isbellwhite",
    "name": "Isabel (Isabella) White Kirkpatrick",
    "dates": "c. 1780–1844 (reported)",
    "branch": "k",
    "status": "Research lead · marriage documented",
    "bio": "The 1800 Greene County marriage bond names Isabel White and Jacob Kirkpatrick, with David White as bondsman. Jane was born after their marriage. A family biography identifies Isabella as daughter of John White, a Baptist minister; this is not direct proof of Jane’s mother or the minister’s exact identity.",
    "facts": [
      [
        "Marriage",
        "April 9, 1800"
      ],
      [
        "Possible father",
        "Rev. John White"
      ]
    ],
    "sources": [
      "jacobmarriage1800",
      "kirkpatrickgood",
      "janefstree"
    ],
    "parents": [
      "revjohnwhite"
    ],
    "parentLead": true,
    "spouse": "jacobkirkpatrick",
    "places": [
      "bent-creek"
    ]
  },
  {
    "id": "revjohnwhite",
    "name": "Rev. John White",
    "dates": "18th century",
    "branch": "k",
    "status": "Research lead",
    "bio": "An 1887 biography of Samuel Jacob Kirkpatrick names a Baptist minister John White as Isabella’s father. Exact birthplace, service and identity are unverified; do not confuse him with other John Whites.",
    "facts": [
      [
        "Reported occupation",
        "Baptist minister"
      ]
    ],
    "sources": [
      "kirkpatrickgood"
    ]
  },
  {
    "id": "johnkirkpatrick",
    "name": "John Kirkpatrick (often called John Hugh)",
    "dates": "c. 1741–1812",
    "branch": "k",
    "status": "Research lead · deed evidence",
    "bio": "The Kirkpatrick research links John to Jane Wilkins through a 1769 deed and identifies the 1797 Bent Creek conveyance to Jacob, James and Wilkins. A Goodspeed biography of his great-grandson says he came from Scotland in 1750, but a deed-based study disputes that birthplace and identifies Hugh Kirkpatrick as the more likely father. Claimed Revolutionary service is disputed; do not count him as a verified DAR patriot.",
    "facts": [
      [
        "Land",
        "Prior Nottingham Lots property and Bent Creek"
      ],
      [
        "Revolutionary claim",
        "Disputed identity, not verified"
      ],
      [
        "Spouse",
        "Jane/Jean Wilkins"
      ]
    ],
    "sources": [
      "johnkirkdeeds",
      "kirkpatrickgood",
      "hughkirkproof",
      "kirkdeed1765"
    ],
    "parents": [
      "hughkirkpatrick"
    ],
    "parentLead": true,
    "spouse": "jenniewilkins",
    "places": [
      "bent-creek",
      "nottingham-lots"
    ],
    "stories": [
      {
        "title": "From a Penn land grant toward Bent Creek",
        "text": "The 1765 deed explicitly names John as Hugh’s son; the 1769 sale by John and Jane traces the same property. The later 1797 Tennessee deed to Jacob, James and Wilkins is a promising bridge to the next generation. The direct land evidence is more useful than repeating unsupported Scottish pedigrees.",
        "sources": [
          "kirkdeed1765",
          "hughkirkproof",
          "johnkirkdeeds"
        ]
      }
    ]
  },
  {
    "id": "jenniewilkins",
    "name": "Jane (Jean / Jennie) Wilkins Kirkpatrick",
    "dates": "18th century–c. 1820",
    "branch": "k",
    "status": "Research lead",
    "bio": "Appears as John’s wife in the 1769 land-sale research. An 1887 family biography describes her as from Pennsylvania. The deed research references her father’s property in a court petition, but more original evidence is needed before adding her parents.",
    "facts": [
      [
        "Spouse",
        "John Kirkpatrick"
      ],
      [
        "Location",
        "Pennsylvania and East Tennessee"
      ]
    ],
    "sources": [
      "johnkirkdeeds",
      "kirkpatrickgood"
    ],
    "spouse": "johnkirkpatrick",
    "places": [
      "nottingham-lots",
      "bent-creek"
    ]
  },
  {
    "id": "hughkirkpatrick",
    "name": "Hugh Kirkpatrick",
    "dates": "c. 1697–1768",
    "branch": "k",
    "status": "Research lead · early colonial deeds",
    "bio": "Independent research identifies Hugh as the man who conveyed 205 acres to his son John in 1765, with John and wife Jane selling the same tract in 1769. Hugh appears on early tax lists, petitioned for a tavern license in 1732 and reportedly became a militia captain in 1748. The Nottingham Lots lay in disputed Maryland/Pennsylvania territory. His actual birthplace is unknown; Scotland or Ireland is conjectural.",
    "facts": [
      [
        "Records",
        "1729 tax list; 1732 tavern application; 1765 deed; 1768 probate"
      ],
      [
        "Occupation",
        "Tavern license applicant; militia officer (reported)"
      ],
      [
        "Tavern petition",
        "1732 · Chester County Archives vol. 2 pp. 80, 80.5"
      ]
    ],
    "sources": [
      "hughkirkdeeds",
      "hughkirkproof",
      "kirkpatrictavern1732",
      "kirkpatrickcourt1734",
      "nottinghamchurch",
      "kirkdeed1765",
      "nottinghamlots",
      "kirkwill1768",
      "franklin1735",
      "franklin1735catalog",
      "hemphillireland",
      "hemphilllebeau",
      "kirkjohncollateral",
      "kirkbrandywine1720",
      "kirkchestergenealogy",
      "burtarchive",
      "burtsession",
      "burtchurchhistory",
      "vancesynod1735",
      "vancestavely",
      "vancefasti",
      "vancestavely1989",
      "vancewill1738",
      "vancewill1738end",
      "vancewilltranscript"
    ],
    "places": [
      "nottingham-lots",
      "west-nottingham-church",
      "burt-donegal",
      "brandywine-delaware"
    ],
    "stories": [
      {
        "title": "1732 — an innkeeper on a colonial road?",
        "text": "The Chester County Archives independently index Hugh’s 1732 tavern petition (vol. 2 pp. 80 and 80.5). Independent research locates it on the Great Road through West Nottingham. In 1733/34 he appeared in an examination referring to a man named Fulton; the reproduced record is described as testimony about stolen cloth. A tavern application is not proof of operation.",
        "sources": [
          "kirkpatrictavern1732",
          "kirkpatrickcourt1734",
          "hughkirkdeeds"
        ]
      },
      {
        "title": "Colonial conflict and religious life",
        "text": "A researcher reproduces an appointment in 1748 as militia captain during King George’s War and cites an 1865 history of the local Presbyterian congregation. That church split in 1741 during the Great Awakening-related Old Side/New Side dispute and reunited in 1792. The Presbyterian Historical Society notes early session registers are lost. Hugh’s reported eldership and military appointment should be checked against surviving records.",
        "sources": [
          "hughkirkdeeds",
          "nottinghamchurch"
        ]
      },
      {
        "title": "A deed that crosses today’s state line",
        "text": "The 1765 deed abstract traces a 490-acre Penn grant to John Richardson in 1701, which was later divided when Hugh and William Edmeston purchased it in 1726. Hugh conveyed 205 acres, bounded by marked trees and Henry Reynolds’s property, to his son John in 1765. The same land was sold in 1769 by John and Jane. The tract is likely in present-day Maryland, despite early Chester County records, and no exact lot has been proved.",
        "sources": [
          "kirkdeed1765",
          "nottinghamlots",
          "hughkirkproof"
        ]
      },
      {
        "title": "His final instructions — 1766 will, proved 1768",
        "text": "The published will abstract and estate-paper lead report that John received the remaining estate and was named executor; David received £5, while other children received one pound apiece after earlier portions. These records strengthen the Hugh–John relationship within the candidate family, but establishing that John is the same man who later lived at Bent Creek still matters. Hugh’s wife and European birthplace remain unknown.",
        "sources": [
          "kirkwill1768",
          "hughkirkdeeds",
          "hughkirkproof"
        ]
      },
      {
        "title": "A possible Irish kinship — printed by Benjamin Franklin in 1735",
        "text": "Hugh’s reported older brother John (d. 1772) appears in the early Lower Brandywine church history by 1720. Gayley’s 1865 Nottingham history identifies elder John as brother-in-law of the Rev. Patrick Vance; a researcher cites James Vance’s 1738 Delaware will naming Hannah Killpatrick, wife of John. Franklin’s 1735 pamphlet defending the Rev. Samuel Hemphill identifies a letter sent by a northern Irish minister Vance to his brother-in-law J. Kilpatrick in Pennsylvania. The Irish biographical dictionary confirms Vance’s objection to Hemphill’s theology and identifies Vance as minister of Ray, Co. Donegal. Franklin supported the controversial preacher. The contemporary pamphlet, colonial church history and later research create a strong collateral lead; whether elder John was definitely Hugh’s brother and whether he was the letter recipient still need record-level proof. John is not the younger John who received Hugh’s land. No evidence shows Hugh met Franklin. The published records of the Irish synod (Dungannon, June 17, 1735, pp. 208–209) independently show Vance acknowledging the letter and defending his motivation; the digitized OCR has been located.",
        "sources": [
          "franklin1735",
          "franklin1735catalog",
          "hemphillireland",
          "hemphilllebeau",
          "kirkjohncollateral",
          "kirkbrandywine1720",
          "kirkchestergenealogy",
          "vancesynod1735"
        ]
      },
      {
        "title": "Ireland and Scotland — a real search, not a royal pedigree",
        "text": "Hugh’s earliest reported Delaware land grant dates from 1722/23. The 1676–1719 Burt church book survives in Belfast; its searchable baptism and marriage extracts contain Vance names but no exact Kirkpatrick or Kilpatrick hits. Patrick Vance ministered at Ray, so Burt is only one possible record set. Nothing here identifies Hugh’s own parents or baptism. A Scottish surname and an Irish in-law connection cannot establish a birthplace or descent from a particular Scottish clan.",
        "sources": [
          "kirkchestergenealogy",
          "burtarchive",
          "burtsession",
          "burtchurchhistory",
          "hemphillireland"
        ]
      },
      {
        "title": "A new Vance trail from Donegal into Scottish religious records",
        "text": "Independent Irish biography and the Reformed Presbyterian ministerial register identify William Stavely as a grandson of Patrick Vance of Ray. His mother, Vance’s daughter, married Aaron Stavely in 1741 according to a 1989 historical study; William was born near Kells, Antrim, studied in Glasgow, and later trained at Paisley. His sisters reportedly emigrated to America. This establishes a separate family trail around the minister named in Franklin’s 1735 pamphlet, not Hugh’s Scottish birth, the identity of Hugh’s parents, or descent from a clan. The original 1738 Delaware will of James Vance now independently documents Hannah’s marriage to John of Nottingham; the original Vance-to-Kilpatrick letter has not been found.",
        "sources": [
          "vancestavely",
          "vancefasti",
          "vancestavely1989",
          "hemphillireland",
          "franklin1735"
        ]
      },
      {
        "title": "Breakthrough: James Vance’s original 1738 will located",
        "text": "The actual signed probate packet, film 104429236, images 511 and 512, is now located and examined. On the first leaf James calls Hanah Killpattrick his cousin, identifies her husband as John Killpattrick of Nottingham, and leaves her a feather bed and blanket. A separate transcript reports bequests to relatives in Londonderry, a minister near Donegal, and cousins in Pennsylvania. Franklin’s 1735 pamphlet had identified J. Kilpatrick as the brother-in-law of an Irish minister Vance; the 1738 will ties Hannah and John specifically to the Vance network. Together with Gayley’s 1865 church history, this makes the identification of elder John very compelling. It does not prove Hugh and elder John were brothers, Hannah’s exact relationship to Rev. Patrick Vance, or Hugh’s European birthplace. Those links still need independent evidence.",
        "sources": [
          "vancewill1738",
          "vancewill1738end",
          "vancewilltranscript",
          "franklin1735",
          "hemphillireland",
          "kirkjohncollateral"
        ]
      }
    ]
  },
  {
    "id": "johnjosephworley",
    "name": "John Worley (often called John Joseph)",
    "dates": "c. 1754–after 1806",
    "branch": "k",
    "status": "Research lead · Joseph’s father unproved",
    "bio": "A Carter County historical compilation identifies John as an early juror in 1796 and associates his wife Nancy with the Hendry estate. The proposed relationship to Joseph A. Worley remains unverified. Do not assign the White County 1815 will or its date of death to this man without evidence.",
    "facts": [
      [
        "Reported home",
        "Turkeytown, Carter County, Tennessee"
      ],
      [
        "Parentage",
        "Nathan Worley and Abigail Lott (compiled hypothesis)"
      ],
      [
        "Critical gap",
        "No direct record naming Joseph A. as son"
      ]
    ],
    "sources": [
      "worley1793tax",
      "embreefull",
      "worleyelderlead",
      "worleyjohnhistorical",
      "worleywhiteconflict",
      "worloldfamily",
      "carterdeeds",
      "miny1799transcript",
      "miny1799book",
      "hendrywills",
      "embreegenealogy",
      "embreebible",
      "embreeemancipator",
      "embreenancy"
    ],
    "parents": [
      "nathanworley",
      "abigaillott"
    ],
    "parentLead": true,
    "spouse": "nancyhendry",
    "places": [
      "carter-worley"
    ],
    "stories": [
      {
        "title": "1793 — a tax-list entry prior to Carter County’s creation",
        "text": "Washington County Archives’ transcription names John Worley, 100 acres, and one white taxable poll. The Black taxable-poll column has no number. This is a new location clue corroborating an early Worley presence; identity, family relationships and the full history of enslaved people cannot be inferred from this one entry.",
        "sources": [
          "worley1793tax",
          "worleyjohnhistorical",
          "hendrywills"
        ]
      },
      {
        "title": "The first years of Carter County",
        "text": "A county history quoted in family research includes John among jurors in the newly organized county in 1796. He is reported to have witnessed a 1805 agricultural apprenticeship indenture and conveyed land to James I. Tipton in 1806, witnessed by an older Joseph Worley. Verify the originals; this witness cannot readily be Nannie’s father born about 1803.",
        "sources": [
          "worleyjohnhistorical",
          "carterdeeds"
        ]
      },
      {
        "title": "Miny — the 1799 sale located in a court-record transcript",
        "text": "On July 13, 1799, John Powers of Frederick County, Virginia, sold a girl named Miny to Mary Worley of Carter County for $133.33. This transaction purported to transfer ownership of Miny and her future children. Mary Humphreys and Abe Henry witnessed it; Abraham Henry proved it in court that August, and George Williams recorded it August 22. The actual microfilmed typescript of the court book was inspected, not merely a family-tree claim. The witness names are compatible with the Hendry family network: Deborah’s will names a daughter Mary associated with Humphries and a son Abraham. Their exact identities, purchaser Mary’s identity, Miny’s later life and our Joseph’s parentage are not established. The original handwritten page remains to be located.",
        "sources": [
          "miny1799transcript",
          "miny1799book",
          "hendrywills"
        ]
      }
    ]
  },
  {
    "id": "nancyhendry",
    "name": "Nancy (Ann) Hendry Worley",
    "dates": "c. 1756–after 1799",
    "branch": "k",
    "status": "Research lead · relations to Hendrys well supported",
    "bio": "George Hendry’s will proved in 1782 names Nancy Worly as a daughter. Deborah’s 1796 will names Nancy and her daughters Elizabeth and Mary. A 1799 Carter County power of attorney concerns Nancy’s inheritance from her brother George. These records substantiate Nancy’s Hendry origins, but do not identify Nannie’s father Joseph as Nancy’s child.",
    "facts": [
      [
        "Parents",
        "George Hendry and Deborah Borden (will abstracts)"
      ],
      [
        "1799",
        "Carter County power of attorney regarding inherited Virginia land"
      ],
      [
        "Proposed son",
        "Joseph A. Worley; not established"
      ]
    ],
    "sources": [
      "embreepaulpapers",
      "nancyarchiveguide",
      "embree1820cases",
      "carriger1844lead",
      "embreejeforycourt",
      "embreejeforymason",
      "nancy1830index",
      "embreenancy",
      "nancyfreedom2026",
      "embreewill1820",
      "embreeadmission1820",
      "embreefull",
      "carriger1932hathi",
      "hendrywills",
      "worleyjohnhistorical",
      "worleyelderlead",
      "carterdeeds",
      "miny1799transcript",
      "embreegenealogy",
      "embreebible",
      "embreeanb",
      "embreeemancipator",
      "embreewriting",
      "embreewillindex",
      "embreewill1820end",
      "cartermarriageinventory"
    ],
    "parents": [
      "georgehendry",
      "deborahborden"
    ],
    "parentLead": true,
    "spouse": "johnjosephworley",
    "places": [
      "carter-worley",
      "frederick-hendry",
      "jonesborough-embree"
    ],
    "stories": [
      {
        "title": "After the will: an estate agent and county freedom records",
        "text": "Joseph M. Paul, a Quaker merchant and abolitionist in Philadelphia, acted as an agent for Elihu Embree’s estate. His collection at the Historical Society of Pennsylvania contains around 50 items, including correspondence and accounts with the Embree brothers through 1825. Letters after 1820, county estate accountings, the agreement with the Carriger executors, and the surviving freedom petitions and emancipation bonds are high-priority records. None has yet proved what became of Nancy or her children.",
        "sources": [
          "embreepaulpapers",
          "nancyarchiveguide",
          "embree1820cases",
          "carriger1844lead"
        ]
      },
      {
        "title": "1806–1807: abuse of Jefory and Jane",
        "text": "The county archive’s own case index identifies two proceedings involving Elihu Embree: Jefory, a Black apprentice, sued him over unlawful beating in 1806 (box 37); State v. Elihue Embree, 1806–1807 (box 38), concerns unlawful beating of Jefory and Jane, a free Black woman. A historian who saw related records reports that Embree admitted the beatings. The underlying case files and any verdict or sentence have not yet been examined. These records independently complicate his later public narrative and recognize the two people harmed by the allegations.",
        "sources": [
          "embreejeforycourt",
          "embreejeforymason"
        ]
      },
      {
        "title": "Nancy and her children: a possible free household in 1830",
        "text": "Nancy was about 25 in 1809; her children then recorded were Frank (9), William (7), Abigail (4), and Sophia (six weeks). The 1820 will names Francis, Abigail, Sophia, Moriah and John. Frank may be Francis; William’s absence from the later will is unresolved. Historian Anne G’Fellers Mason identified a free household headed by Nancy Embree in Sullivan County in 1830, with five other free people of color. The surname index independently points to stamped page 300, NARA M19 roll 175. The original image has not been inspected, and Nancy’s identity, legal emancipation and the identities of all household members remain unproved. A June 2026 interview with Heritage Alliance confirms the fate is still an open research question.",
        "sources": [
          "nancy1830index",
          "embreenancy",
          "nancyfreedom2026",
          "embreewill1820"
        ]
      },
      {
        "title": "August 31, 1820 — the editor admits he owned enslaved people",
        "text": "The newspaper’s actual printed page 80 was located and checked against the scan. Responding to a reader who questioned his behavior, Embree acknowledged marrying a woman who owned enslaved people, purchasing another family, transferring their members to repay debt, then allowing several people to live free. In the same published statement he acknowledged legal emancipation was not yet achieved. This is his own contemporary testimony, independent of later biographical summaries; it must be read critically and does not establish what Nancy’s family actually experienced or whether they attained legal freedom.",
        "sources": [
          "embreeadmission1820",
          "embreefull",
          "embreewill1820",
          "embreenancy"
        ]
      },
      {
        "title": "All seven issues of The Emancipator, April–October 1820",
        "text": "The family archive now has searchable first-pass OCR of the 111 pages available in the University of Tennessee’s digitization of the 1932 facsimile, linked to original scans. The June issue has only 15 scans; printed page 48 is missing. The October masthead confirms October 31. This is historical context for a possible collateral connection, never evidence of Elizabeth’s or Joseph’s parentage. Embree’s will directs emancipation of Nancy and her children subject to resolution of a debt. New court-file references offer a route to investigate the estate; an 1844 Carriger estate-dispute lead may identify heirs.",
        "sources": [
          "embreefull",
          "embreewill1820",
          "embreenancy",
          "embree1820cases",
          "carriger1844lead",
          "carriger1932hathi"
        ]
      },
      {
        "title": "The Virginia inheritance followed her to Tennessee",
        "text": "The 30 June 1799 power-of-attorney abstract identifies Nancy Worley in Carter County and authorizes George Hendry to act on inherited Virginia land. Her parents’ wills identify her by married name and give bequests to daughters Elizabeth and Mary. They do not name Joseph A. Worley as her son. Because her mother died before Joseph’s reported birth, her will would not necessarily name him.",
        "sources": [
          "worleyjohnhistorical",
          "hendrywills",
          "carterdeeds"
        ]
      },
      {
        "title": "A family-cluster clue in a sale of a child",
        "text": "The 1799 recorded sale of Miny names a Mary Worley as purchaser, and Mary Humphreys and Abraham Henry as witnesses. Deborah’s will and related records name a daughter Mary Humphries and son Abraham Hendry. Those similar names and the Carter–Frederick geographic connection warrant testing; they do not establish the witnesses’ identities, the purchaser’s relationship, or Joseph’s parents. The child Miny and her descendants deserve further research.",
        "sources": [
          "miny1799transcript",
          "hendrywills"
        ]
      },
      {
        "title": "A possible daughter married an abolitionist who also enslaved people",
        "text": "Contributed genealogies identify Elizabeth Worley Carriger as the daughter Elizabeth named in the Hendry family. The marriage of Elizabeth Worley to Elihu Embree in 1808 is documented in a scholarly biography and a DAR-indexed family Bible, but the identity of her parents must be confirmed. If the link to Joseph is established, Elizabeth would be his sister and Elihu a relative by marriage. He ran the pioneering antislavery newspaper The Emancipator in Jonesborough in 1820. Elizabeth brought enslaved people from her earlier marriage; the historian Anne G’Fellers Mason describes an 1809 deed of trust naming Nancy and four children — Frank, William, Abigail and Sophia — pledged as collateral. Embree later became an abolitionist, yet some people remained legally enslaved when he died. His will sought to release Nancy and her children, with provision for their housing and education. Their eventual fate still needs original records. Do not conflate the enslaved Nancy with Nancy Hendry, or identify Miny as one of these people without evidence.",
        "sources": [
          "embreegenealogy",
          "embreebible",
          "embreeanb",
          "embreeemancipator",
          "embreewriting",
          "embreenancy",
          "embreewillindex",
          "hendrywills"
        ]
      },
      {
        "title": "1820 — the actual Embree will and Nancy’s family",
        "text": "Both consecutive filmed pages of Elihu Embree’s 1820 testament were located and examined. His instructions explicitly identify Nancy and her children, provide for legal emancipation after a Carriger estate claim was resolved, and discuss money, housing and education. This complicates the abolitionist narrative: Nancy and her children remained legally enslaved when he wrote the will. Their actual freedom and later lives require probate settlements and manumission records. This Nancy was a different person from Nancy Hendry. There is still no original record establishing that Elizabeth Worley Carriger Embree was Joseph A. Worley’s sister.",
        "sources": [
          "embreewill1820",
          "embreewill1820end",
          "embreenancy",
          "embreeemancipator"
        ]
      },
      {
        "title": "What still needs to connect Elizabeth and Joseph",
        "text": "The published Hendry probate transcription names Nancy’s daughters Elizabeth and Mary, while the DAR Bible index identifies Elizabeth Worley Carriger as Elihu Embree’s 1808 bride. Neither record as presently available proves that these Elizabeths are the same woman, and neither names Joseph as her brother. Carter County’s early marriage bonds (TSLA film 59) and original Carriger probate files are the next documentary targets. Joseph’s 1875 will proves his daughter Nannie, not his own birth family.",
        "sources": [
          "cartermarriageinventory",
          "embreebible",
          "hendrywills"
        ]
      }
    ]
  },
  {
    "id": "nathanworley",
    "name": "Nathan Worley",
    "dates": "c. 1730–unknown",
    "branch": "k",
    "status": "Research lead",
    "bio": "Compiled accounts place Nathan in Pennsylvania and later Virginia, propose his marriage to Abigail Lott and name John among his possible sons. His Revolutionary service is reported, but identity and parent-child links need original records.",
    "facts": [
      [
        "Possible father",
        "Francis Worley"
      ],
      [
        "Reported service",
        "Captain Reinhard Boot’s company"
      ]
    ],
    "sources": [
      "worloldfamily"
    ],
    "parents": [
      "francisworley",
      "charityruth"
    ],
    "parentLead": true,
    "spouse": "abigaillott"
  },
  {
    "id": "abigaillott",
    "name": "Abigail Lott Worley",
    "dates": "18th century",
    "branch": "k",
    "status": "Research lead",
    "bio": "Proposed wife of Nathan Worley in compiled family groups. No independent marriage or parentage record has been verified.",
    "facts": [
      [
        "Possible spouse",
        "Nathan Worley"
      ]
    ],
    "sources": [
      "worloldfamily"
    ],
    "spouse": "nathanworley"
  },
  {
    "id": "francisworley",
    "name": "Francis Worley Jr.",
    "dates": "before 1700–1768 (reported)",
    "branch": "k",
    "status": "Research lead",
    "bio": "Compiled research reports a 1768 will in Manchester Township, York County, Pennsylvania, and identifies his son Nathan in the family group. Francis appears in accounts of land disputes in the Pennsylvania–Maryland border region, but the primary will and identity require verification.",
    "facts": [
      [
        "Will lead",
        "17 June 1768, proved 10 August 1768, York County"
      ],
      [
        "Colonial protest and warrant",
        "11 August and 21 October 1736; Maryland council records"
      ]
    ],
    "sources": [
      "worloldfamily",
      "worleyprotest1736",
      "cresapwar",
      "worleywarrant1736",
      "worleyreward1736"
    ],
    "spouse": "charityruth",
    "stories": [
      {
        "title": "11 August 1736 — a protest against colonial Maryland",
        "text": "A published transcription of the letter to Maryland’s governor includes Francis Worley Jr. among the signers. The residents allege abusive treatment and announce they will obey Pennsylvania’s government unless a lawful decision places the land in Maryland. The dispute became known as Cresap’s War. No claim can yet be made that this signer participated in fighting or is a proven ancestor.",
        "sources": [
          "worleyprotest1736",
          "cresapwar"
        ]
      },
      {
        "title": "21 October 1736 — wanted by the governor",
        "text": "The Maryland State Archives’ published council proceedings identify Francis Worley Jr. among the people for whom warrants were ordered. Governor Samuel Ogle’s proclamation offered £10 for each of numerous named persons including Francis. The outcome of the warrant is unknown. This is an official historical record, not evidence of a conviction; the genealogy to Nannie remains conditional.",
        "sources": [
          "worleywarrant1736",
          "worleyreward1736"
        ]
      }
    ]
  },
  {
    "id": "charityruth",
    "name": "Charity Ruth Worley",
    "dates": "early 1700s",
    "branch": "k",
    "status": "Research lead",
    "bio": "Proposed spouse of Francis Worley and mother of Nathan in compiled research. No original record independently established.",
    "facts": [
      [
        "Possible spouse",
        "Francis Worley Jr."
      ]
    ],
    "sources": [
      "worloldfamily"
    ],
    "spouse": "francisworley"
  },
  {
    "id": "georgehendry",
    "name": "George Hendry",
    "dates": "c. 1725–1782",
    "branch": "k",
    "status": "Research lead · historical person with probate",
    "bio": "His will dated 18 February 1782 and proved 1 October names wife Deborah and daughter Nancy Worly. The will describes an earlier disputed deed and confinement in Winchester; it directs distribution of his estate among children. This is a historical person with documentary support, but descent through Joseph is conditional.",
    "facts": [
      [
        "Will",
        "Frederick County, Virginia; proved 1 October 1782"
      ],
      [
        "Spouse",
        "Deborah Borden"
      ]
    ],
    "sources": [
      "hendrywills",
      "hendrydeed1798",
      "bordengenealogy",
      "hendryquaker1770"
    ],
    "spouse": "deborahborden",
    "places": [
      "frederick-hendry",
      "borden-great-spring"
    ],
    "stories": [
      {
        "title": "A jailer and a disputed 360 acres",
        "text": "George’s 1782 will and Deborah’s subsequent will describe the claim that Winchester jailer Captain Thomas Campbell used his confinement and impaired capacity to obtain a deed to 360 acres. Deborah left her claim to two daughters and a granddaughter. This is an accusation preserved in family probate records, not an independently verified court finding.",
        "sources": [
          "hendrywills"
        ]
      },
      {
        "title": "1752 — part of Borden’s Marsh",
        "text": "A published abstract of Frederick County deed book 3 pp. 10–11 records a December 1752 lease and release from Benjamin Borden to George and Deborah Henry (formerly Deborah Borden). Their parcel, half of the 608-acre lot, came from his deceased father’s 3,143-acre Borden’s Marsh tract. Later, in 1798 Deborah conveyed 100 acres of the Well place to son Abraham.",
        "sources": [
          "hendrywills",
          "hendrydeed1798"
        ]
      }
    ]
  },
  {
    "id": "deborahborden",
    "name": "Deborah Borden Hendry",
    "dates": "c. 1720s–1799",
    "branch": "k",
    "status": "Research lead · historical person with probate",
    "bio": "The 1796 will names Nancy Worley and granddaughters Elizabeth and Mary. A deed in 1798 conveys 100 acres to son Abraham and refers to land given to George and Deborah by Benjamin Borden in 1752. Her father’s will and the 1750 correspondence support her Borden origins. A county history also describes her religious prosecution alongside her mother and sister.",
    "facts": [
      [
        "Will",
        "24 September 1796; proved 2 July 1799, Frederick County, WB 6 p. 469"
      ],
      [
        "Land",
        "Well place, 100-acre grant to Abraham"
      ],
      [
        "Letter",
        "19 February 1750, pressing for estate settlement"
      ],
      [
        "Manuscript lead",
        "Augusta chancery 015-1834-041; 3,093 pages, exact letter page unknown"
      ]
    ],
    "sources": [
      "hendrywills",
      "hendrydeed1798",
      "bordenwill1742",
      "bordenreligion",
      "bordengenealogy",
      "bordenletter1750",
      "bordencase1834",
      "bordencasefinding",
      "bordencase1804",
      "bordenappeal1829",
      "bordenmortonslavery",
      "bordenjuniorwill",
      "hopewell1746",
      "hendryquaker1770"
    ],
    "parents": [
      "benborden1675",
      "zeruiahwinter"
    ],
    "parentLead": true,
    "spouse": "georgehendry",
    "places": [
      "frederick-hendry",
      "borden-grant",
      "borden-great-spring",
      "thorn-hill-bowyer"
    ],
    "stories": [
      {
        "title": "19 February 1750 — a letter in Deborah’s own words",
        "text": "Six years after her father’s death, Deborah wrote affectionately to her brother but urged him to return by March and settle the estate. The 1899 Borden genealogy quotes her: “Brother Joseph has chosen him a guardian, and I and my brothers are great sufferers by its [the estate’s] not being divided sooner.” She closes by urging an end to the delay. Source is a published excerpt from the Staunton chancery records, not the original manuscript. The original-edition scan of Hattie Borden Weld’s book, p. 78, credits W. A. Obenchain. The likely archive is the Augusta chancery composite 015-1834-041 (3,093 pages). Exact page not yet located.",
        "sources": [
          "bordenletter1750",
          "bordencase1834",
          "bordencasefinding"
        ]
      },
      {
        "title": "1790 — testimony against her brother",
        "text": "Morton’s 1920 county history reports Deborah testified that her brother had treated Mrs. Worthington cruelly in words and conduct. Her own 1750 letter and 1796 will show that the legacy was a lifelong problem. Her brother Benjamin Jr. served in colonial government but was also convicted in 1748 of issuing false receipts for quit-rents; other witnesses defended his reputation. The depositions themselves remain to be examined.",
        "sources": [
          "bordenmortonslavery",
          "bordencase1834"
        ]
      },
      {
        "title": "1796 — a graveyard, a saddle, and a family quarrel",
        "text": "In her will Deborah directed that her burial ground be kept for herself and her heirs forever. She left Nancy her saddle, clothing to Nancy and granddaughters Elizabeth and Mary, and only five shillings each to daughters Betty and Rebecca, expressing disapproval of their conduct. She also set out the claim to recover 360 acres allegedly lost when her husband was jailed, and provided for her brother Joseph to pursue the unpaid inheritance from her father. These are paraphrases of the published probate transcription.",
        "sources": [
          "hendrywills",
          "bordencase1834"
        ]
      },
      {
        "title": "Smallpox and slavery in her brother’s household",
        "text": "Deborah’s brother Benjamin Jr. died during a smallpox epidemic in 1753. Morton reports that children, his brother Joseph and enslaved members of the household fell ill, with one or two of his children dying. The 1753 will abstract names Moll, an enslaved woman; the published estate appraisal values Roger at £40 and another person, transcribed as Mill, at £30, plus other enslaved persons. These are people, not merely assets. The precise original names, ages, family relationships and subsequent lives remain to be researched. Benjamin Jr. was Deborah’s brother, not her father.",
        "sources": [
          "bordenjuniorwill",
          "bordenmortonslavery",
          "bordencase1834"
        ]
      },
      {
        "title": "1746 — religious dissent before a colonial grand jury",
        "text": "On 7 May 1746, Frederick County’s grand jury reportedly presented Zeruiah and her daughters Deborah and Mercy for remarks opposing the religious rite of baptism. The charge comes from a published church history quoting county records. The outcome and exact religious affiliations are not settled.",
        "sources": [
          "hopewell1746",
          "bordenreligion"
        ]
      },
      {
        "title": "1770 — a wedding links the Borden and Hendry households",
        "text": "A published genealogy, citing the Hopewell Friends marriage record, places Deborah and George Hendry among the family witnesses at the marriage of Deborah’s nephew Thomas Fernly and Martha Mellson at Crooked Run on December 12, 1770. The meeting record is a promising check on the family relationships and religious associations; attendance does not establish their denomination.",
        "sources": [
          "hendryquaker1770",
          "hopewell1746"
        ]
      }
    ]
  },
  {
    "id": "benborden1675",
    "name": "Benjamin Borden (Virginia land speculator)",
    "dates": "c. 1675–1743",
    "branch": "k",
    "status": "Research lead · historical person with probate",
    "bio": "Benjamin Borden was a major colonial Virginia land promoter. His will of 1742, proved 1743, names daughter Deborah and wife Zeruiah. A historical study describes a 92,100-acre grant in the Shenandoah/James River valley and recruitment of settler families as Indigenous peoples were pushed west. His will does not mention enslaved people; this alone does not establish that he never held any. A scholarly Dictionary of Virginia Biography account explicitly identifies his parents as Benjamin Borden and Abigail Grover; this strengthens that historical relationship independently, but not the missing link to Joseph Worley.",
    "facts": [
      [
        "Grant",
        "92,100 acres, Borden’s Grant"
      ],
      [
        "Will",
        "3 April 1742; proved 9 Dec 1743, Frederick County, book 1 p. 4"
      ],
      [
        "Proposed older parents",
        "Benjamin Borden and Abigail Grover; identity to prove"
      ],
      [
        "Home tract",
        "3,143 acres · Great Spring, present Clarke County; adjacent to Greenway Court"
      ]
    ],
    "sources": [
      "bordenwill1742",
      "bordenland",
      "bordenfamilygroup",
      "bordenreligion",
      "bordenhistorian",
      "bordenmap",
      "bordenappeal1829",
      "bordencase1834",
      "bordencasefinding",
      "greenwaycourt",
      "bordenwlu",
      "bordenjuniorwill",
      "bordenmortonslavery",
      "bordencase1903"
    ],
    "parents": [
      "benborden1649",
      "abigailgrover"
    ],
    "parentLead": true,
    "spouse": "zeruiahwinter",
    "places": [
      "borden-grant",
      "borden-great-spring"
    ],
    "stories": [
      {
        "title": "The grant, 92,100 acres, and an old legend",
        "text": "Historian Warren Hofstra documents the 1734 Great Spring patent (3,143 acres), tobacco farming, judicial appointment, 1735 grant authorization and 6 November 1739 patent for 92,100 acres. The story that a buffalo calf won him Governor Gooch’s favor is legend, not established fact. Recruitment promoted immigration but also expanded settler control over Indigenous homelands. In 1786 Rockbridge settlers complained that enormous grants favored monopolists and imposed unfair land prices.",
        "sources": [
          "bordenhistorian",
          "bordenland",
          "bordenmap"
        ]
      },
      {
        "title": "A dispute outliving the American Revolution",
        "text": "The Virginia Court of Appeals decision Harvey v. Branson (1829) recounts the elder Borden’s bequests of 1,000 acres to each of five daughters and disputes involving the next generations. An 1820 decree computed $75,524.73 in distributable land-sale funds as of 1818. The larger chancery collection runs to 3,093 pages and contains property plats, separate wills and testimony; the scholarly biography reports disputes persisted until 1885. The family’s apparent financial success did not accrue equally to every child.",
        "sources": [
          "bordenappeal1829",
          "bordencase1834",
          "bordencasefinding",
          "bordenhistorian"
        ]
      },
      {
        "title": "Where the home plantation stood",
        "text": "The 1734 Great Spring tract lay next to Lord Fairfax’s Greenway Court in present Clarke County. The local history places Borden’s home near the later Federal Hill. It is not the same as his much larger Rockbridge grant or the younger Borden’s estate near Lexington. The surviving Fairfax land office is a useful landmark, not Borden’s house.",
        "sources": [
          "bordenhistorian",
          "bordenreligion",
          "greenwaycourt",
          "bordenwlu"
        ]
      },
      {
        "title": "Slavery in the estate records — precise attribution matters",
        "text": "The elder Benjamin’s published will does not name enslaved people. His son’s 1753 will names Moll and the county history gives valuations for Roger and a second person whose name is uncertain. The composite 1834 case index names China, Hannibal, Jack, Moses and Tom, and a separate related 1903 index identifies additional enslaved people. The indexes do not establish their enslavers. Individual records are the next target; neither absence of names in the elder’s will nor the presence of names in a composite index settles whether he held enslaved people.",
        "sources": [
          "bordenjuniorwill",
          "bordenmortonslavery",
          "bordencase1834",
          "bordencase1903"
        ]
      }
    ]
  },
  {
    "id": "zeruiahwinter",
    "name": "Zeruiah Winter Borden",
    "dates": "c. 1680s–1750s",
    "branch": "k",
    "status": "Research lead · historic probate evidence",
    "bio": "Named as Benjamin’s wife in his will. A Clarke County history reports that she and daughters Deborah and Mercy faced prosecution for remarks opposing baptism. Exact original court record, dates and her parents are not yet verified.",
    "facts": [
      [
        "Spouse",
        "Benjamin Borden"
      ],
      [
        "Religious history",
        "Reported colonial court prosecution"
      ]
    ],
    "sources": [
      "bordenwill1742",
      "bordenreligion",
      "bordengenealogy",
      "hopewell1746",
      "bordenletter1750",
      "bordenmortonslavery"
    ],
    "spouse": "benborden1675",
    "places": [
      "borden-grant",
      "borden-great-spring"
    ],
    "stories": [
      {
        "title": "Religious dissent and smallpox",
        "text": "Hopewell Friends history dates the grand jury presentment to May 7, 1746. The 1899 genealogy reports that she and her son Benjamin Jr. died of smallpox in 1753, with her death just before his; this date conflicts with some compiled trees and awaits contemporary confirmation.",
        "sources": [
          "hopewell1746",
          "bordenletter1750",
          "bordenmortonslavery"
        ]
      }
    ]
  },
  {
    "id": "benborden1649",
    "name": "Benjamin Borden of Rhode Island / New Jersey",
    "dates": "1649–early 1700s",
    "branch": "k",
    "status": "Research lead",
    "bio": "A published Borden pedigree identifies Benjamin as child of Richard Borden and Joan Fowle, married to Abigail Grover. A compiled list identifies their son Benjamin born 1675. The son’s identification with the Virginia landholder still needs verification. The Dictionary of Virginia Biography’s account of the Virginia land promoter explicitly identifies this couple as his parents, corroborating the compiled family histories. The chain back to Richard Borden and through Joseph Worley remains provisional.",
    "facts": [
      [
        "Born",
        "May 1649, Portsmouth, Rhode Island"
      ],
      [
        "Marriage",
        "22 September 1670, Abigail Grover"
      ]
    ],
    "sources": [
      "bordenpedigree",
      "bordenfamilygroup",
      "bordenhistorian"
    ],
    "parents": [
      "richardborden",
      "joanfowle"
    ],
    "parentLead": true,
    "spouse": "abigailgrover",
    "places": [
      "portsmouth-ri"
    ]
  },
  {
    "id": "abigailgrover",
    "name": "Abigail Grover Borden",
    "dates": "17th century",
    "branch": "k",
    "status": "Research lead",
    "bio": "Spouse of Benjamin Borden in the published Richard Borden pedigree. The connection to the Virginia Borden generation is provisional. Warren Hofstra’s scholarly biography independently identifies her as the mother of Benjamin Borden of Virginia.",
    "facts": [
      [
        "Marriage",
        "22 September 1670"
      ]
    ],
    "sources": [
      "bordenpedigree",
      "bordenfamilygroup",
      "bordenhistorian"
    ],
    "spouse": "benborden1649"
  },
  {
    "id": "richardborden",
    "name": "Richard Borden",
    "dates": "1595/96–1671",
    "branch": "k",
    "status": "Research lead · English records cited",
    "bio": "The published Borden pedigree cites Richard’s baptism at Headcorn, Kent, marriage to Joan Fowle in 1625, emigration to Rhode Island in 1637–38, surveying, colonial public offices and 1671 probate. The possible connection to this family rests on the still-unproved Joseph-to-John link.",
    "facts": [
      [
        "Baptism",
        "22 February 1595/96, Headcorn, Kent"
      ],
      [
        "Marriage",
        "28 September 1625"
      ],
      [
        "Migration",
        "1637–38 to Portsmouth, Rhode Island"
      ]
    ],
    "sources": [
      "bordenpedigree"
    ],
    "parents": [
      "matthewborden",
      "joanborden"
    ],
    "parentLead": true,
    "spouse": "joanfowle",
    "places": [
      "headcorn",
      "portsmouth-ri"
    ]
  },
  {
    "id": "joanfowle",
    "name": "Joan Fowle Borden",
    "dates": "early 1600s–1688",
    "branch": "k",
    "status": "Research lead · English records cited",
    "bio": "Married Richard Borden in 1625 at Headcorn, Kent, and moved with him to Rhode Island. A family pedigree discusses a Cranbrook property inheritance. Full connection to this family is provisional.",
    "facts": [
      [
        "Marriage",
        "28 September 1625"
      ],
      [
        "Death",
        "1688, Rhode Island (published pedigree)"
      ]
    ],
    "sources": [
      "bordenpedigree"
    ],
    "spouse": "richardborden",
    "places": [
      "headcorn",
      "portsmouth-ri"
    ]
  },
  {
    "id": "matthewborden",
    "name": "Matthew Borden",
    "dates": "16th century–1620",
    "branch": "k",
    "status": "Research lead · will abstract",
    "bio": "A 1620 English will abstract names Joan as wife and Richard as son, leaving Richard houses and land at Headcorn. Matthew was a yeoman; the pedigree also names farms in Smarden and Headcorn. The potential family connection is contingent on several earlier links, especially Joseph’s parentage.",
    "facts": [
      [
        "Will",
        "26 Sept 1620, proved 27 Oct (Arch. Cant., book 63, folio 134)"
      ],
      [
        "Home",
        "Headcorn, Kent, England"
      ]
    ],
    "sources": [
      "bordenpedigree"
    ],
    "spouse": "joanborden",
    "places": [
      "headcorn"
    ]
  },
  {
    "id": "joanborden",
    "name": "Joan Borden (birth surname unknown)",
    "dates": "16th–17th century",
    "branch": "k",
    "status": "Research lead · will abstract",
    "bio": "Matthew’s 1620 will names his wife Joan and provides rents and household goods. No reliable maiden name has been established in the cited source.",
    "facts": [
      [
        "Spouse",
        "Matthew Borden"
      ]
    ],
    "sources": [
      "bordenpedigree"
    ],
    "spouse": "matthewborden",
    "places": [
      "headcorn"
    ]
  }
];
const journal=[
  {
    "title": "Kemp / Camp family: Sarah Reed and the Calhoun tragedy",
    "text": "New candidate maternal branch: compiled genealogy identifies Frances Reed’s parents as Jacob Reed and Sarah Kemp. Paget’s archived descendant genealogy names Sarah, Mildred and Elizabeth as sisters; the 1789 deed abstract locates Jacob and Sarah on Broadmouth Creek. A 1923 bulletin and Vandiver’s 1928 history preserve the Calhoun family tragedy under several surnames. Aaron Broyles and Judge J. P. Reed are associated with the later accounts. Cemetery A235 and the Brown family property history offer targeted research avenues. The exact relationship of the deceased family to Sarah remains unknown.",
    "next": "Obtain originals of Anderson deed A:66–68 and Cobb estate roll 114; search Pendleton estate packets, guardianships and grant/deed chains under Kemp, Camp, Smith, Callahan, Reed/Reid, and Brown. Request the Sally Reed A235 cemetery survey and Judge J. P. Reed’s manuscript, and check the citations in Frost’s 2022 genealogy. Do not add victim names, parentage or North Carolina origins without evidence.",
    "link": "https://www.andersoncounty.scgen.org/library/family%20collections/fc-004.pdf#page=57",
    "label": "Read Paget’s archived family genealogy, p. 55"
  },
  {
    "title": "Eight wartime letters",
    "text": "First-pass manual transcriptions exist for all seventeen located images, arranged into eight candidate 1863 letter groups (seven dated and one undated signed fragment). Expanded abstracts are available in the Archive, without needing a genealogy account. One torn March letter cannot be recovered in full from the copy; the undated fragment may belong to another letter.",
    "next": "Request directly from the original Tennessee custodian a fresh pension 5576 copy and written permission for online transcriptions and any chosen images. Compare page sequence, check uncertain readings and include complete verified texts after permissions are clear.",
    "link": "https://sos-prod.tnsosgovfiles.com/s3fs-public/document/ss-2236.pdf",
    "label": "Official pension-copy request form"
  },
  {
    "title": "The Flying Feather tradition",
    "text": "Two Elliott County birth indexes name Amanda S. Jenkins; a 1915 original death certificate of her daughter corroborates the maiden name. The 1860 and 1870 census series finds Amanda with Samuel and America Jenkins; Amanda is 19 in 1870, 29 in 1880. The original August 31, 1848 marriage register confirms Samuel H. Jenkins married America Adkins. Their son’s 1928 death certificate independently identifies both parents. John M. and Sarah Adkins are compelling candidate parents of America; they appear in the next 1850 household, although her 1880 recorded father’s birthplace conflicts with John’s. Dawes card 3212 names a different Amanda. Flying Feather and Cherokee ancestry remain unverified.",
    "next": "Obtain John Phipps’s full Union pension and Inness’s death certificate; locate documents explicitly naming Amanda’s parents, the Adkins heirs, and Samuel’s parents. Explore Guion Miller Eastern Cherokee applications without assuming a match.",
    "link": "https://www.familysearch.org/ark:/61903/3:1:S3HY-6953-3QC?view=index&personArk=%2Fark%3A%2F61903%2F1%3A1%3AMX7B-1Y1&action=view&cc=1438024&lang=en",
    "label": "Original 1870 census — Amanda, age 19"
  },
  {
    "title": "The Blanton bourbon question",
    "text": "A significant advance: James H. Blanton’s original 1919 death certificate identifies John Blanton and Sally Simpson. In 1850 and 1860 James appears with John N. Blanton, born in Tennessee. An 1880 Kentucky census places a William A. Blanton, aged nine, with parents James and Lear; the middle initial conflicts with William Benjamin, so that final identification is not proved. The Kentucky–Tennessee line has grown stronger, but no documented common ancestor with Albert Bacon Blanton of Frankfort has been found.",
    "next": "Find William Benjamin’s adult death certificate or another record naming his parents, verify John N.’s parents, and separately trace Albert Bacon Blanton through Benjamin Harrison and Harrison Blanton.",
    "link": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C9TF-LSTH-8?view=index&lang=en",
    "label": "Original 1919 James H. Blanton death certificate"
  },
  {
    "title": "Additional family branches",
    "text": "Rosa Nell’s death certificate names C. C. Cantwell and Martha Smith, giving us the first lead on her parents. The Cantwell and Craig branches have not yet been fully traced. The proposed Kingsley–Broyles line now reaches early seventeenth-century Württemberg in a specialist genealogy citing parish registers and wills. UT’s archival biography names Roswell’s parents, and the 1846 land deeds identify him as a minor heir of Chester; Emeline’s parentage and some earlier connections still require primary proof. The original estate petition establishes that Cain was a son of Aaron.",
    "next": "Search census schedules, marriage registers, vital certificates, land records, and cemetery registers. Add people only when their identity is supported.",
    "link": "https://www.sos.mo.gov/images/archives/deathcerts/1939/1939_00011362.PDF",
    "label": "Start with Roy's death certificate"
  },
  {
    "title": "Slavery and family history",
    "text": "Original Anderson District probate records prove the 1845 appraisal and sale of enslaved people from Aaron Broyles’s estate. Our working reading counts 34 people and names many, including children. Page 90 explicitly records Cain’s purchase of Sam, his wife and child for $500. The 1850 Greene County slave schedule lists six unnamed enslaved people under Cain. There is no verified record of Roswell personally owning enslaved people. Aaron’s equity petition also directly identifies Cain as his son. Emeline’s parentage and the full Broyles-to-Kingsley connection still need direct evidence.",
    "next": "Review ambiguous names with another reader; search Cain’s probate, tax and slave schedules, postwar records and Freedmen’s Bureau records for Sam and his family. Preserve and share the names responsibly; do not assume identities or fate.",
    "link": "https://www.familysearch.org/ark:/61903/3:1:939L-FFSC-VY?view=fullText&lang=en",
    "label": "Review original Cain purchase and certification"
  },
  {
    "title": "25 Kingsley letters at the University of Tennessee",
    "text": "The MS-0003 finding aid inventories all 25 letters across four folders, from 1850 to 1885. It names Roswell’s parents as Chester and Emeline. The originals are stored offsite; full manuscript services resume January 19, 2027. The catalog includes prewar, wartime and postwar family correspondence, including his marriage request.",
    "next": "Ask the archive for scans, total page count, reuse terms, quote and availability (full services scheduled January 19, 2027). Compare with widow pension letters and transcribe the original manuscripts when obtained.",
    "link": "https://scout.lib.utk.edu/repositories/2/resources/150",
    "label": "Official collection finding aid"
  },
  {
    "title": "Mayflower descent — evidence audit",
    "text": "The Mayflower Society’s October 9, 2025 patriot compilation (printed p. 255) explicitly traces Nathan Kingsley to John Billington through Salmon, Ezra, Sarah Sabin, Mary Billington and Francis; and to Stephen Hopkins through Lydia Burgess, Thankful Snow, Nicholas Snow, Mark Snow and Constance. In 1835 Wareham swore that Lieutenant Nathan was his father; two affidavits independently corroborate the relationship. The SAR index records a separately approved application through Wareham. The 1878 and 1913 histories call Chester B. Wareham’s son and say he moved south, consistent with the 1928 Anderson biography. Chester’s 1846 court deeds name Erasmus R. among his minor heirs. Roy and Worley’s death certificates and Kirby’s obituary support the later generations. The remaining key linkage is the northern Chester B. to the South Carolina Chester; still strong but secondary evidence. No formal Mayflower membership application has been approved for this family. The statewide Connecticut probate index was manually checked: no Wareham appears between Walter and Willet Kingsley. This narrows the search but does not settle the relationship.",
    "next": "Search Luzerne/Bradford County deeds, New Milford land and church records, family Bibles or correspondence for a contemporary Chester-to-Wareham relationship. Obtain the Society’s cited Silver Books; privately document living generations for formal application.",
    "link": "https://themayflowersociety.org/wp-content/uploads/2025/10/Patriots-to-Passengerst-9-Oct.-2025-26-sept.pdf#page=255",
    "label": "Mayflower Society patriot pedigree, p. 255"
  },
  {
    "title": "Original plantation plats found",
    "text": "The 1847–48 Anderson equity petition identifies three tracts totaling 1,080 acres, and original 1846 surveys of the 493-acre Home Place and 175-acre Calhoun tract have been located. The Home Place map depicts roads, creeks, a church and academy; a later bond names James Madison Gambrell as a buyer. Calhoun corresponds to modern Shady Grove, about four miles east of Belton. The plantation footprint remains unverified. See Aaron’s profile or Family Places for the details and links.",
    "next": "Use the survey bearings, neighboring owners, the 1850 Gambrell bond and county deed grantor/grantee indices to trace later conveyances and match modern parcel boundaries. Seek historical church records and maps.",
    "link": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C34X-J94Q-T?view=fullText&lang=en",
    "label": "1846 Home Place survey"
  },
  {
    "title": "Betty’s maternal Adkins branch",
    "text": "The 1940 census names Bertha as Warnie’s wife, and a Kentucky birth index supports her maiden name Adkins. Her reported dates and Phoenix burial need corroboration; her parents are not yet identified.",
    "next": "Find the 1924 marriage certificate, earlier Kentucky households, death record and burial register.",
    "link": "https://www.familysearch.org/ark:/61903/1:1:QKH5-R7DF",
    "label": "Kentucky birth record index"
  },
  {
    "title": "Chester’s minor heirs and land inheritance",
    "text": "A second landmark discovery: November 1846 Anderson District land conveyances name Erasmus R. Kingsley, Eugene, and Frances E. Kingsley as the minor heirs of Chester. Their guardian O. R. Broyles received payments from the estate through 1855. The separate 1846 Brock tract conveyance specifies 281 acres on Cherokee Creek; the Trussell tract was 32 acres, half owned by Chester. These records establish Roswell’s father and give direct geographic details of Chester’s land.",
    "next": "Trace the original partition case for all numbered parcels, look for the 1835 Rhodam Trussell survey, and search for direct evidence identifying Emeline’s parents and Chester’s northern family.",
    "link": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSKW-V3Z7-J?view=fullText&lang=en",
    "label": "1846 equity conveyance naming the minor heirs"
  },
  {
    "title": "Salem, Massachusetts — early family connection",
    "text": "The Mowry ancestors of the proposed Kingsley line lived in Salem before 1692. Roger and Mary both died before the witch trials. No direct participant has been identified; the geographic connection does not establish involvement.",
    "next": "Locate the original 1685 Providence deed, Rehoboth birth record and Salem land records; trace collateral Mowry and Johnson branches against the court documents.",
    "link": "https://salem.lib.virginia.edu/",
    "label": "Explore the Salem Witch Trials Documentary Archive"
  },
  {
    "title": "Two Mayflower routes, one Patriot ancestor",
    "text": "The published pedigree gives two distinct passenger lines that converge at Nathan, through his father Salmon (Billington) and his mother Lydia (Hopkins). This would make John and Elinor Billington and Stephen Hopkins five Mayflower passenger ancestors in total when counting their children Francis and Constance. The modern descent remains conditional on the Chester–Wareham identification.",
    "next": "Check the underlying cited Silver Book pages; request any existing documented descendant application through Wareham.",
    "link": "https://themayflowersociety.org/wp-content/uploads/2025/10/Patriots-to-Passengerst-9-Oct.-2025-26-sept.pdf#page=255",
    "label": "Mayflower Society published pedigree"
  },
  {
    "title": "Blanton family: 1922 and 1958–60 court history",
    "text": "Newspaper reports place William and his son Warnie in the 1922 Carter County tragedy. Accounts report Harrison killing Paul Herron after Herron’s acquittal, and accessory allegations against Warnie and Erna. A much later Ohio appellate case concerns a Warnie Blanton whose age, former Ashland police occupation and Phoenix residence fit the family; a manslaughter conviction was affirmed. The indexed June 30, 1966 Arizona Republic death notice names Betty Kingsley, Bertha and eight children; the court also identifies a Phoenix resident and father of eight. The identity is now very strongly supported; actual imprisonment and motives for moving are not established. No family member is assigned guilt on the basis of an accusation. A separate original 1922 certificate documents 15-year-old William Blanton’s October death from typhoid fever; it names the Blanton–Phipps parents and Warnie was the informant.",
    "next": "Seek Carter County court dockets for the 1922 prosecutions, the original 1966 Arizona Republic page, city directories (1950 census located in Redmond, Oregon), and Ohio prison records for the final disposition and actual time served.",
    "link": "https://openjurist.org/111/ohioapp/111/state-v-blanton",
    "label": "Read the 1960 judicial opinion"
  },
  {
    "title": "John Martin Phipps — Union pension trail",
    "text": "The original VA master index and 1890 veterans schedule confirm his Union Army service. The VA card gives XC 2678543 and WC 646831, which may identify the consolidated pension and widow files. This is independent evidence of his service and a promising route to the family’s earlier marriages and children.",
    "next": "Locate the complete military pension file through NARA. Compare the original marriage testimony, birth records and applications with the family’s known relationships.",
    "link": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C3MS-43QF-5?view=index&personArk=%2Fark%3A%2F61903%2F1%3A1%3A7BLH-ZRZM&action=view&cc=2968245&lang=en",
    "label": "Original VA pension index card"
  },
  {
    "title": "Jenkins–Adkins ancestry — 1848 marriage and 1850 neighbors",
    "text": "Samuel H. Jenkins and America Adkins married August 31, 1848 according to the officiant’s certificate in the original register. The 1850 census shows their household immediately before John M. and Sarah Adkins, proposed parents of America. The original 1823 Pike County register records John Adkins marrying Sary Adkins. Other nearby Adkins households include an older woman who appears to be Olivia Adkins. These records make the earlier ancestry worth targeting, but do not independently establish every relationship.",
    "next": "Look for deeds, estate distributions, marriage bonds and collateral children’s death certificates for the proposed Adkins relationships. Verify the Kentucky versus Virginia parental birthplace discrepancy.",
    "link": "https://www.familysearch.org/ark:/61903/3:1:S3HT-68DS-STG?view=index&personArk=%2Fark%3A%2F61903%2F1%3A1%3AM65F-1F6&action=view&lang=en",
    "label": "1850 census — adjacent Jenkins and Adkins households"
  },
  {
    "title": "Pennsylvania deed index — early Kingsley land transactions",
    "text": "The original Luzerne County grantor index, film 008036867, p. 46 (image 250), lists early Nathan Kingsley transactions. Chester and Wareham were not seen on that page. The search does not exclude other indexes, alternate spellings, grantee records, or records in Bradford County. The original deeds may help distinguish the men and identify their properties.",
    "next": "Search Connecticut-title land transfers in Pennsylvania State Archives MG-344, along with Luzerne grantee records, Bradford probate and family correspondence. The reported sale to Keeler and Bradshaw gives named grantees.",
    "link": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSX1-6QST-F?cat=228810&view=explore&lang=en&groupId=TH-909-67483-106709-63",
    "label": "Kingsley grantor deed index, p. 46"
  },
  {
    "title": "DAR eligibility — two established Kingsley patriot IDs",
    "text": "Nathan Kingsley (A065077) and Salmon Kingsley Sr. (A065211) appear in the Mayflower Society’s 2025 patriot publication and a DAR chapter’s patriot list. An Ohio History Connection register also cites DAR national member 70498, Lineage Book 71:180–181, for Nathan. A biological descendant could apply once the line is proved. The major historical gap remains Chester’s relationship to Wareham. DAR’s live research database returned a server timeout on December 18, 2026; approved lineage applications have not been reviewed.",
    "next": "When DAR’s GRS is accessible, search ancestor numbers and descendants Chester B. Kingsley and Roswell Erasmus Kingsley. Request registrar guidance on existing lineage evidence; verify vital records generation by generation. No member applications have been purchased.",
    "link": "https://www.dar.org/research/genealogy-resources/using-genealogical-research-system-grs",
    "label": "DAR Genealogical Research System guidance"
  },
  {
    "title": "Nash family — a second Revolutionary lineage route",
    "text": "John Nash’s signed will dated 20 October 1794 (Abbeville Box 70, packet 1720, film 007705265, image 85) names daughter Lusinda and wife Polly Harrison. The Metts family history cites a family Bible and 1876 genealogy supporting Lusinda’s marriage to Cain Broyles. The July 1795 estate inventory names four enslaved people. This route avoids the Chester–Wareham gap but requires proof that Emeline was Cain and Lucinda’s daughter and verification of John’s service. Reuben Long, Polly’s proposed father, is another patriot candidate.",
    "next": "Seek Cain and Lucinda estate records in Whitfield/Murray County, Georgia, Greene County, Tennessee and Anderson County, South Carolina; locate Reuben Long’s will and John Nash’s military record and land grants. Investigate what happened to the people named in the Nash estate inventory.",
    "link": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C9YY-T41Z?view=fullText&searchForm=advanced&lang=en",
    "label": "Original signed John Nash will"
  },
  {
    "title": "German parish facsimiles inspected",
    "text": "Four photographed original register excerpts in Stephen H. Broyles’s 1992 study were opened and inspected: Johannes’s May 1679 baptism, Conrad’s October 1703 burial, Johannes and Ursula’s November 1703 marriage, and Hans Jacob and Conrad’s March 1705 twin baptism. They provide direct parent–child evidence in Germany. Earlier derivative extracts identify the 1646 and 1678 marriages and 1652 Conrad baptism. The full archive folios and Emeline-to-Cain link remain unresolved.",
    "next": "Obtain full-register folio references, check the earlier dates and the Virginia probate transition. Continue researching the Schelling and Dürr families; do not assume same-surname relationships.",
    "link": "https://www.directlinesoftware.com/BroylesBriles/GermanOrigins.pdf#page=8",
    "label": "View parish facsimiles and transcriptions, pp. 8–12"
  },
  {
    "title": "Two original Kingsley wills, 1677 and 1679",
    "text": "John’s will names his son Eldad; Eldad’s names wife Mehitable and his minor son John. Original probate images 479 and 500 (vol. 4 part 1, pp. 4 and 42) were inspected directly. The reported 1665 birth entry supports the younger John’s identification; its original image is still sought. This materially improves the early Kingsley line but cannot resolve Chester’s parentage two centuries later.",
    "next": "Compare the subsequent Windham probate and land records with the 1665 birth and 1679 will; continue searching Pennsylvania and South Carolina for a contemporary Chester–Wareham link.",
    "link": "https://www.familysearch.org/ark:/61903/3:1:3QS7-997D-V3DL?cc=2018320",
    "label": "Eldad’s original will"
  },
  {
    "title": "English ancestry: Hampshire, Gloucestershire, London and Hertfordshire",
    "text": "Hampshire Archives published images of the 1581 Stephen Hopkins baptism and his children’s parish entries; the Mayflower Society identifies his parents John Hopkins and Elizabeth Williams. Scholarly biographical research identifies Governor Prence’s father, a Lechlade carriage maker. Published research locates the Collier family in Southwark and the Johnson–Heath marriage in Ware. The original Collier and Johnson–Heath registers have not yet been independently inspected.",
    "next": "Find and inspect surviving parish, probate and guild records before extending beyond the named generations. Do not attach speculative English pedigrees for the immigrant John Kingsley.",
    "link": "https://hampshirearchivesandlocalstudies681882241.wordpress.com/the-hopkins-family/",
    "label": "Hampshire Archives exhibit"
  },
  {
    "title": "Religious persecution, colonization and Indigenous voices",
    "text": "The 1667 court order against the Baptists places Governor Prence and a congregation founded by Eldad Kingsley on opposite sides of colonial religious enforcement. A 1671 letter of Sakonnet leader Awashonks addresses Prence; John Kingsley’s 1676 letter reveals settler hunger, exploitation and hostility toward Native people. The connections to the modern family remain contingent on the unresolved downstream links.",
    "next": "Review more original court volumes and Indigenous-authored records, including the complete Prence correspondence. Investigate Indigenous land transfers without assuming every settler had the same role.",
    "link": "https://www.historysource.org/history-source-sets/dawnland-war",
    "label": "Massachusetts Historical Society source collection"
  },
  {
    "title": "Arizona and Oregon: the Blanton family’s moves",
    "text": "The 1966 Arizona Republic death-notice index explicitly names Betty Kingsley, Bertha and all eight children. The 1950 Redmond census records the couple with matching age, birthplace, wife and two daughters; Warnie is indexed as Warren H. They worked at Ken-Mar Auto Court; Bertha reported 1949 residence in Phoenix. The 1958 homicide took place well after the first recorded Arizona residence. Family recollections of abrupt moves are important but no evidence of flight or fugitive status has been discovered.",
    "next": "Search 1940s and 1950s Phoenix and Redmond directories, motel licensing and conveyance records, Betty’s marriage record, and 1922 court and 1959–60 prison commitment/release records. Obtain original 1966 newspaper scan.",
    "link": "https://www.familysearch.org/ark:/61903/1:1:6XVB-YYCV",
    "label": "1950 census and 1949 Phoenix residence"
  },
  {
    "title": "Chester–Wareham: Connecticut-title records",
    "text": "The 1878 Pike Township history identifies a 330-acre Connecticut-title sale from Wareham to Elisha Keeler and another to John Bradshaw. Pennsylvania State Archives MG-344 contains deeds and grant abstracts for these claims; the original sale and a contemporary Chester parentage record have not yet been found.",
    "next": "Search Liber C (1778–1795) and Liber I (1786–1796); examine grantee records and estates of collateral Kingsleys.",
    "link": "https://www.phmc.state.pa.us/bah/dam/mg/mg344.htm",
    "label": "MG-344 official finding aid"
  },
  {
    "title": "Seventeenth-century letters",
    "text": "The 1631/32 Bradford–Prence letter is available in a 1907 facsimile/transcript edition and a reading copy; the 1646 letter concerning Shawomet, signed by Prence and three other colonists, is cataloged with a transcription at John Carter Brown Library. The 1671 Awashonks letter and 1676 John Kingsley letter supply different perspectives on colonial conflicts.",
    "next": "Request the Shawomet manuscript and check the full Winthrop Papers for additional Prence correspondence.",
    "link": "https://www.riamco.org/render?eadid=US-RPJCB-MSAmer&view=inventory",
    "label": "John Carter Brown Library collection inventory"
  },
  {
    "title": "Worley branch — both parents documented; two older lines investigated",
    "text": "Nannie’s 1916 North Carolina death record names Joseph A. Worley and Jane Kirkpatrick. The 1850 census records Nancy aged eight with Joseph and Jane. The 1823 marriage of Jane Kirkpatrick and John Brown and 1834 marriage of Jane Brown and Joseph Worley explain the surnames. Four 1841 deed abstracts identify Jane as Jacob Kirkpatrick’s daughter; Jacob married Isabel White in 1800. The deed film is cataloged but has no online viewing link. Deed research identifies earlier John and Hugh Kirkpatrick candidates, with conflicting Revolutionary claims. Joseph’s suggested parents John Worley and Nancy Hendry remain unproved; an apparently conflated 1815 White County will names an adult Joseph with a daughter. Nancy’s Hendry and Borden connections have separate historical evidence, but every step beyond Joseph is provisional. The conditional Borden branch reaches sixteenth-century Kent.",
    "next": "Obtain Jefferson County deed book W pp. 215, 218–220, 222 (film 968324 / DGS 8478662), 1823 and 1834 marriage originals, 1797 deed book E and 1765/1769 Nottingham deeds. Seek Carter County estate, guardianship, deed and church records linking the specific Joseph to John and Nancy. Do not confuse the White County household. Obtain the original 1916 certificate and validate dates and informant.",
    "link": "https://www.familysearch.org/ark:/61903/1:1:F34T-BBV",
    "label": "Nannie’s 1916 death record"
  },
  {
    "title": "Borden and Kirkpatrick: original archive targets, 1736 protest, slavery and family stories",
    "text": "Found Weld’s original-edition 1899 printed excerpt of Deborah’s 19 February 1750 letter and corresponding likely composite Augusta chancery archive with 3,093 pages. Identified the 1829 Virginia appellate decision, named enslaved people Moll and Roger in published 1753 probate records, and distinct case-index names needing attribution. A scholarly biography corroborates the elder Benjamin’s parents. Chester County’s official records independently index Hugh’s 1732 tavern application and 1733/34 examination. Maryland State Archives names Francis Worley Jr. in 1736 warrants and a £10 reward after a protest. Added maps, estates, church history and biographies. Joseph Worley’s parentage remains unresolved.",
    "next": "Request from Library of Virginia Archives Reference Services (archdesk@lva.virginia.gov): exact image/page of Deborah Borden’s 19 February 1750 letter to her brother, 1790 deposition about Worthington, 1753 estate inventory and named enslaved persons; 015-1834-041 and related 015-1804-114 / 015-1903-119. Search Carter deed index reel 104, probate B-154, guardian B-154, wills B-158 and Jefferson deeds for Joseph’s parentage. Check 1765 and 1769 Kirkpatrick deeds and original will. Do not presume multiple similarly named Worleys are the same person.",
    "link": "https://old.lva.virginia.gov/chancery/case_detail.asp?CFN=015-1834-041",
    "label": "Open 3,093-page Borden chancery case"
  },
  {
    "title": "The Carter County evidence — Miny, the parentage gap, and the Embree lead",
    "text": "The actual microfilmed typescript records the July 1799 sale of Miny. Abraham Henry proved the bill in court; Mary Humphreys also witnessed. This adds detail and a network clue but not proof of Joseph’s parents. Elizabeth Worley’s 1808 marriage to the future abolitionist Elihu Embree is supported by a DAR Bible index and scholarly biography; her identity as Nancy’s daughter is unverified. The 1820 will is indexed by Washington County Archives.",
    "next": "Obtain the original recorded sale (p. 19), Carter County loose estates, guardian registers, 1795 onward deed index, the Carriger estate, and Embree 1809 trust/1820 will; obtain actual DAR Bible transcript TN:S1:V71 p. 64 and marriage bonds. Do not equate the 1806 Joseph witness or White County 1815 Joseph with Nannie’s father.",
    "link": "https://www.familysearch.org/ark:/61903/3:2:77TV-TJ63?wc=M6Q7-429%3A179632401%2C179932001%26cc%3D1909088&cc=1909088&lang=en&i=4&groupId=1909088",
    "label": "Carter County transcript, image 5"
  },
  {
    "title": "Kirkpatrick origins — an Irish link in Franklin’s 1735 pamphlet",
    "text": "Franklin’s contemporary pamphlet names J. Kilpatrick as northern Irish minister Vance’s brother-in-law. Gayley’s later church history reportedly identifies elder John as Patrick Vance’s brother-in-law. The Dictionary of Irish Biography identifies Vance as minister of Ray. Cresswell’s Burt session-book extracts cover 1676–1719; Vance is present but no exact Kirkpatrick or Kilpatrick match was found. No verified European generation is added. Located the printed 1735 synod minutes: Vance acknowledges his letter and argues he wrote to protect the American church. Original 1738 will now inspected: James Vance names cousin Hannah, wife of John Kilpatrick of Nottingham.",
    "next": "Recover the 1722/23 Hugh land survey, other Vance estate papers, Gayley 1865 pp. 10 and relevant sibling entries, and compare the digitized Irish General Synod vol. 2 pp. 208–209 with pp. 215–223. Test variants in Ray and adjacent parishes and Scottish records only with identifying evidence.",
    "link": "https://www.dib.ie/biography/hemphill-samuel-a3919",
    "label": "Dictionary of Irish Biography"
  },
  {
    "title": "The 1750 letter — original search status",
    "text": "Weld’s 1899 publication reproduces a passage of Deborah’s letter dated February 19, 1750. Augusta Chancery 015-1834-041 is the promising archive of related litigation (3,093 scanned pages). The archive bulk download returned a server error during this pass; the manuscript page has not been identified or examined. The smaller related case and other published indexes remain useful.",
    "next": "Ask Library of Virginia Archives Reference Services (archdesk@lva.virginia.gov) to identify exhibit or page containing the original letter from Deborah to Benjamin Borden Jr., and the 1790 testimony, in 015-1834-041 or related Borden v. Bowyer / Peck v. Borden files. Request an image number or scan and publication terms. No archive inquiry has been sent.",
    "link": "https://old.lva.virginia.gov/chancery/case_detail.asp?CFN=015-1834-041",
    "label": "Official chancery case index"
  },
  {
    "title": "Embree’s will located; the Elizabeth–Joseph bridge remains open",
    "text": "Washington County will book 1, film images 83–84, contains Elihu Embree’s January 10, 1820 testament. Direct inspection confirms his plan to emancipate Nancy and her family once the Carriger claim was resolved. This confirms the documented history of the Embree household, but does not establish a sibling relationship between Elizabeth and Joseph or a direct connection to this family.",
    "next": "Find Carter County marriage bonds (1790–1829, TSLA film 59), the earlier Carriger estate records, the actual Embree Bible transcription (DAR TN:S1:V71 p. 64) and original Frederick County Will Book 6 p. 469. Seek a signed record explicitly identifying Joseph’s parents or siblings; also follow Nancy and her children through subsequent emancipation and probate proceedings.",
    "link": "https://www.familysearch.org/ark:/61903/3:1:3QSQ-2TMQ-S9",
    "label": "Open the first page of the will"
  },
  {
    "title": "Patrick Vance’s Irish and Scottish family network",
    "text": "Franklin’s 1735 printed pamphlet identifies Vance and J. Kilpatrick as brothers-in-law, and Irish Synod minutes document Vance’s response. The Dictionary of Irish Biography and Reformed Presbyterian Fasti identify his grandson William Stavely. His Scottish education and the Ray/Kells family trail are concrete geographical evidence but are not a Kirkpatrick ancestry record. The 1738 James Vance original will (film 104429236, images 511–512) now directly proves his cousin Hannah was John Kilpatrick’s wife in Nottingham.",
    "next": "Check the 1738 will’s other Irish relatives against surviving records; follow the Nottingham deeds and John’s probate to confirm Hugh’s relationship to elder John. Search Ray ministerial and Glasgow matriculation records for Patrick. No original 1735 letter, or Scottish birth record for Hugh, was located.",
    "link": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSR9-HVPK?lang=en&i=510",
    "label": "Read original Hannah bequest, image 511"
  }
];
const places=[
  {
    "id": "reed-broadmouth",
    "label": "Jacob and Sarah Reed’s 1789 Broadmouth Creek land",
    "region": "Former Pendleton District · near Belton / Honea Path, South Carolina",
    "precision": "Recorded 199-acre deed; precise modern boundaries unresolved",
    "query": "Broadmouth Creek, Anderson County, South Carolina",
    "note": "A published deed abstract records Jacob and Sarah Reed’s conveyance of 199 acres to John Cobb. Its historic plat is reproduced in the January 2023 Old Pendleton District Messenger. The map link is a general area, not the exact historic parcel or proof of ownership of the former Kemp land.",
    "persons": [
      "jacobreed",
      "sarahkemp",
      "fanny",
      "aaron"
    ],
    "sources": [
      "reed1789deed",
      "reed1790census"
    ]
  },
  {
    "id": "sally-reed-cemetery",
    "label": "Sally Reed Cemetery (A235) / Kemp family burial tradition",
    "region": "East of Belton, Anderson County, South Carolina",
    "precision": "Cemetery directory gives approximate area; exact coordinates unverified",
    "query": "Sally Reed Cemetery, Belton, Anderson County, South Carolina",
    "note": "The county cemetery directory cross-references the Kemp family cemetery to Sally Reed A235, about three miles east of Belton. Vandiver identifies the settler family’s burial ground here; individual identities and graves have not been confirmed. Verify location and access before visiting; do not assume this is the Shady Grove Cemetery.",
    "persons": [
      "sarahkemp",
      "jacobreed",
      "aaron"
    ],
    "sources": [
      "kempgrave",
      "kempgraveholdings",
      "kemp1923",
      "kemp1928"
    ]
  },
  {
    "id": "shady-grove",
    "label": "Shady Grove Cemetery and family plot",
    "region": "Anderson County, South Carolina",
    "precision": "Mapped cemetery",
    "query": "34.537050,-82.437899",
    "note": "The Broyles–Horton–Kingsley family plot sits east of Belton, near Shady Grove Baptist Church. The topographic cemetery point is distinct from the adjacent church. It is a burial site, not the plantation. Local history identifies this area as the former Calhoun settlement, and an 1846 Broyles home survey describes a nearby Baptist meeting house and academy. The precise church and home footprint have not been conclusively matched.",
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
      "creekhistory",
      "calhounroad",
      "shadychurch",
      "broyleshomeplat"
    ]
  },
  {
    "id": "calhoun",
    "label": "Aaron Broyles Home Place — historic Calhoun",
    "region": "Shady Grove area, east of Belton, Anderson County, SC",
    "precision": "Historic tract surveyed; modern footprint unresolved",
    "query": "Shady Grove Baptist Church, 1201 Shady Grove Road, Belton, SC",
    "note": "The estate petition describes the 493-acre Home Place, 175-acre Gambrell/Calhoun tract and 412-acre Campbell tract. Joseph Cox’s February 12, 1846 survey shows a road to Hamburg, Baptist meeting house, academy and adjoining land. Calhoun is now the Shady Grove area; the map points to the modern church as a geographic anchor, not the exact plantation home or boundaries. The 1850 sale bond names James Madison Gambrell. Total three described tracts: 1,080 acres.",
    "persons": [
      "aaron",
      "fanny",
      "emeline"
    ],
    "sources": [
      "aaronland",
      "aaronequity",
      "broylespartition",
      "broyleshomeplat",
      "broylescalhounplat",
      "broylesgambrellbond",
      "calhounroad",
      "shadychurch",
      "shady1833",
      "reedcalhoun"
    ]
  },
  {
    "id": "creek-fork",
    "label": "Chester Kingsley’s residence — Hencoop and Cherokee creeks",
    "region": "Anderson County, South Carolina",
    "precision": "Historical site; precise parcel unverified",
    "query": "34.4537206,-82.4976279",
    "note": "In 1928 a local history described an old house built by Chester at the fork of Hencoop and Cherokee creeks. Cherokee Creek is officially listed as a tributary of Hencoop. Map opens a mapped creek feature, NOT a verified residence or parcel. The house’s modern status is unknown. A November 1846 estate deed also identifies Chester’s 281-acre Brock tract on Cherokee Creek, sold to Joshua S. Acker for $662. This does not establish where the house sat within that or another tract.",
    "persons": [
      "chester",
      "emeline",
      "roswell"
    ],
    "sources": [
      "creekhistory",
      "creekgeog",
      "cherokee",
      "chesterbrock",
      "chesterheirs"
    ]
  },
  {
    "id": "dusslingen",
    "label": "Dußlingen, Württemberg",
    "region": "Baden-Württemberg, Germany",
    "precision": "Mapped town",
    "query": "Dußlingen, Baden-Württemberg, Germany",
    "note": "The reproduced 1679 baptism and 1703 burial show the Breyel family here. Parish extracts identify the 1646 Martin–Anna and 1678 Conrad–Margaretha marriages. The exact houses and the family mill are still unlocated.",
    "persons": [
      "conrad",
      "margaretha",
      "martin",
      "annadurr",
      "hans",
      "johannes",
      "conraddurr",
      "hansschelling",
      "agnesdurr"
    ],
    "sources": [
      "dusslingen",
      "conrad",
      "martin",
      "hans",
      "germanBaptism1679",
      "germanBurial1703",
      "germanEarlyMarriage"
    ]
  },
  {
    "id": "oetisheim",
    "label": "Ötisheim, Württemberg",
    "region": "Baden-Württemberg, Germany",
    "precision": "Mapped town",
    "query": "Ötisheim, Baden-Württemberg, Germany",
    "note": "The 1703 marriage entry and 1705 twin baptism have now been examined as photographed excerpts in a 1992 study. The exact house and original folio are still unknown.",
    "persons": [
      "johannes",
      "ursula",
      "jacob",
      "hansjacobruop"
    ],
    "sources": [
      "johannes",
      "jacob",
      "germanna",
      "germanMarriage1703",
      "germanTwins1705"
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
    "note": "The compiled Broyles genealogy places Aaron’s 1767 birth here and traces earlier Virginia records. Historic county boundaries changed. Culpeper is also the reported Revolutionary-era home of John Nash and Reuben Long.",
    "persons": [
      "aaron",
      "adam",
      "jacob",
      "catharina",
      "johnnash",
      "marylong",
      "reubenlong",
      "maryharrison"
    ],
    "sources": [
      "aaronland",
      "adam",
      "jacob",
      "nashmetts",
      "longhistory",
      "longwillabstract"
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
      "storeledger",
      "nathanSpringfield",
      "warehamKeeler",
      "susquehanna344"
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
      "ezra",
      "johnkimmigrant"
    ],
    "sources": [
      "billington",
      "panejoyce",
      "kingsleygenealogy",
      "johnwill1677",
      "johnletter1676"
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
      "marybillington",
      "stephenhopkins",
      "constancehopkins",
      "nicholassnowsr"
    ],
    "sources": [
      "billington",
      "hopkins"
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
  },
  {
    "id": "campbell-broyles",
    "label": "Campbell tract — 412 acres",
    "region": "Broadmouth Creek watershed, Anderson County, South Carolina",
    "precision": "Historic watershed location; parcel not located",
    "query": "Broad Mouth Creek, Anderson County, South Carolina",
    "note": "The equity petition places the Campbell tract at the fork of the Middle and North forks of Broadmouth Creek. Neighboring landowners included Telford, Horton, Gambrell heirs, Wyatt and Cox. The map is a watershed search, not a verified parcel.",
    "persons": [
      "aaron"
    ],
    "sources": [
      "broylespartition"
    ]
  },
  {
    "id": "salem-mowry",
    "label": "Salem and present-day Danvers",
    "region": "Essex County, Massachusetts",
    "precision": "Historical town area · no verified parcel",
    "query": "Danvers, Massachusetts",
    "note": "Roger and Mary Mowry were recorded in Salem decades before 1692. A later land deposition describes former Mowry property west of Salem, identified in a 1900 genealogy as near present-day Danvers. The tract has not been mapped and no involvement in the witch trials has been established.",
    "persons": [
      "rogermowry",
      "maryjohnson",
      "mehitable"
    ],
    "sources": [
      "mowry1900",
      "mowrymigration"
    ]
  },
  {
    "id": "hopkins-clatford",
    "label": "All Saints Church, Upper Clatford",
    "region": "Hampshire, England",
    "precision": "Historic parish church",
    "query": "All Saints Church Upper Clatford Hampshire England",
    "note": "Stephen Hopkins’s 1581 baptism is recorded at Upper Clatford. This is a church location, not a verified family dwelling.",
    "persons": [
      "stephenhopkins",
      "johnhopkinseng",
      "elizabethwilliams"
    ],
    "sources": [
      "hopkins",
      "hopkinsengarchives",
      "hopkinsengstudy"
    ]
  },
  {
    "id": "hopkins-hursley",
    "label": "Hursley",
    "region": "Hampshire, England",
    "precision": "Historic parish",
    "query": "Hursley Hampshire England",
    "note": "Constance Hopkins was baptized in Hursley in 1606, before emigrating to Plymouth. The specific family house has not been identified.",
    "persons": [
      "constancehopkins",
      "marykent"
    ],
    "sources": [
      "hopkins"
    ]
  },
  {
    "id": "bermuda-seaventure",
    "label": "Bermuda — Sea Venture shipwreck",
    "region": "Bermuda",
    "precision": "Island and historical event vicinity",
    "query": "St George Bermuda",
    "note": "The 1609 hurricane damaged the Sea Venture and brought its passengers to Bermuda. Stephen Hopkins was among the survivors. Map shows St. George’s area, not an asserted exact wreck coordinate.",
    "persons": [
      "stephenhopkins"
    ],
    "sources": [
      "hopkins",
      "folgerhopkins"
    ]
  },
  {
    "id": "jamestown",
    "label": "Historic Jamestowne",
    "region": "Virginia",
    "precision": "Historical settlement",
    "query": "Historic Jamestowne Virginia",
    "note": "After the Bermuda shipwreck, Hopkins reached the English settlement in Virginia. His earlier experience helped shape his role at Plymouth.",
    "persons": [
      "stephenhopkins"
    ],
    "sources": [
      "hopkins"
    ]
  },
  {
    "id": "cape-cod",
    "label": "Eastham, Harwich and Cape Cod",
    "region": "Barnstable County, Massachusetts",
    "precision": "Historic town area",
    "query": "Eastham Massachusetts",
    "note": "The Snow and Burgess families lived here in the 1600s and 1700s; multiple births and marriages appear in the Hopkins genealogy. Map points to Eastham, not verified family land.",
    "persons": [
      "constancehopkins",
      "nicholassnowsr",
      "marksnow",
      "janeprence",
      "nicholassnowjr",
      "lydiashaw",
      "thankfulsnow",
      "josephburgess",
      "lydiaburgess"
    ],
    "sources": [
      "hopkins",
      "hopkins3",
      "hopkins4",
      "hopkins5"
    ]
  },
  {
    "id": "grayson",
    "label": "Grayson and Wilson Creek",
    "region": "Carter County, Kentucky",
    "precision": "Historical locality",
    "query": "Grayson Kentucky",
    "note": "Newspapers connect this area with the 1922 death of William Blanton and subsequent Herron case. The precise Wilson Creek location is not yet mapped.",
    "persons": [
      "william",
      "warnie"
    ],
    "sources": [
      "blanton1922",
      "blanton1922scan"
    ]
  },
  {
    "id": "morgan-county",
    "label": "West Liberty and Elk Fork",
    "region": "Morgan County, Kentucky",
    "precision": "County / historical district",
    "query": "West Liberty, Morgan County, Kentucky",
    "note": "1860 Jenkins household, West Liberty post office, District 1; John Phipps’s 1890 veterans schedule at Elk Fork. The marker is approximate, not a surveyed household location. Samuel and America married here in 1848, were enumerated next to John and Sarah Adkins in 1850, and their son John died here in 1928.",
    "persons": [
      "amanda",
      "samueljenkins",
      "americajenkins",
      "john",
      "johnmadkins",
      "sarahadkins"
    ],
    "sources": [
      "amanda1860",
      "john1890",
      "jenkinsmarriage1848",
      "jenkins1850",
      "johnjenkins1928"
    ]
  },
  {
    "id": "elliott-county",
    "label": "Elliott County",
    "region": "Kentucky",
    "precision": "County",
    "query": "Elliott County, Kentucky",
    "note": "John M. Phipps and Amanda S. Jenkins recorded births of daughters in 1874 and 1875. Exact birth locations are unverified. The 1870 census records Amanda, age 19, in the Jenkins household here.",
    "persons": [
      "amanda",
      "john",
      "samueljenkins",
      "americajenkins"
    ],
    "sources": [
      "amanda1874",
      "amanda1875",
      "jenkins1870"
    ]
  },
  {
    "id": "pike-county",
    "label": "Pike County",
    "region": "Kentucky",
    "precision": "County",
    "query": "Pike County, Kentucky",
    "note": "The August 14, 1823 original marriage return records John Adkins and Sary Adkins here; proposed parents of America, relationship still under investigation.",
    "persons": [
      "johnmadkins",
      "sarahadkins"
    ],
    "sources": [
      "johnadkins1823",
      "johnadkinstree"
    ]
  },
  {
    "id": "abbeville",
    "label": "Abbeville County — Nash home tract and estate",
    "region": "South Carolina (historic Ninety-Six District)",
    "precision": "County only; precise home site unknown",
    "query": "Abbeville County, South Carolina",
    "note": "John Nash’s signed 1794 will names his home tract and nine children. The July 1795 estate inventory lists four enslaved people by name. Historic county boundaries differ from modern boundaries; land grants and plats are needed to locate the actual parcel.",
    "persons": [
      "johnnash",
      "marylong",
      "lucinda"
    ],
    "sources": [
      "nashwill1794",
      "nashinventory1795",
      "nashmetts"
    ]
  },
  {
    "id": "kingsley-house",
    "label": "Kingsley House · 96 Davis Street",
    "region": "Rehoboth, Massachusetts",
    "precision": "Historic identified property · private",
    "query": "96 Davis Street, Rehoboth, Massachusetts",
    "note": "National Register site associated with John and Eldad Kingsley and the rebuilding of the town following King Philip’s War. Exterior/site only; respect private property.",
    "persons": [
      "johnkimmigrant",
      "eldad"
    ],
    "sources": [
      "kingsleyhouse",
      "kingsleyhousenom"
    ]
  },
  {
    "id": "swansea-baptist",
    "label": "First Baptist Church in Swansea",
    "region": "Swansea, Massachusetts",
    "precision": "Historic congregation / present church",
    "query": "First Baptist Church, Swansea, Massachusetts",
    "note": "Congregation founded in 1663; Eldad Kingsley was one of its original members. The surviving church building is later than the foundation.",
    "persons": [
      "eldad"
    ],
    "sources": [
      "swanseabaptist",
      "baptist1667"
    ]
  },
  {
    "id": "lechlade",
    "label": "Lechlade",
    "region": "Gloucestershire, England",
    "precision": "Town",
    "query": "Lechlade-on-Thames, Gloucestershire, England",
    "note": "Oxford’s biographical reference identifies this as the home of Thomas Prence’s carriage-making father. The exact workshop and residence are unknown.",
    "persons": [
      "thomasprencesr",
      "thomasprence"
    ],
    "sources": [
      "prenceodnb"
    ]
  },
  {
    "id": "st-olave-southwark",
    "label": "St. Olave parish, Southwark",
    "region": "London, England",
    "precision": "Historic parish site",
    "query": "St Olave Church, Tooley Street, Southwark, London",
    "note": "Reported 1611 Collier marriage and 1612 Mary baptism. Historic parish, original building no longer survives; current record location and original images must be checked.",
    "persons": [
      "williamcollier",
      "janeclark",
      "marycollier"
    ],
    "sources": [
      "marycolliereng",
      "colliermerchant"
    ]
  },
  {
    "id": "norman-court",
    "label": "Norman Court farm area · Upper Clatford",
    "region": "Hampshire, England",
    "precision": "Village / historic farm association",
    "query": "Upper Clatford, Hampshire, England",
    "note": "Hampshire Archives identifies the Hopkins and Williams families in connection with Norman Court farm and references inquisition 29M82/371. Exact historic or modern parcel not established.",
    "persons": [
      "johnhopkinseng",
      "elizabethwilliams",
      "stephenhopkins"
    ],
    "sources": [
      "hopkinsengarchives"
    ]
  },
  {
    "id": "ware-hertfordshire",
    "label": "Ware",
    "region": "Hertfordshire, England",
    "precision": "Town",
    "query": "Ware, Hertfordshire, England",
    "note": "Reported 1613 parish marriage of John Johnson and Mary Heath. Original marriage entry still to be independently reviewed.",
    "persons": [
      "johnjohnsoneng",
      "maryheath"
    ],
    "sources": [
      "johnsonheath"
    ]
  },
  {
    "id": "kennebec-trade",
    "label": "Kennebec River trading region",
    "region": "Maine",
    "precision": "Approximate river region",
    "query": "Fort Western, Augusta, Maine",
    "note": "Plymouth partners including Prence traded with Wabanaki peoples on the Kennebec. Fort Western is a modern geographic reference near historic Cushnoc, not an assertion of the exact trading post or ownership boundary.",
    "persons": [
      "thomasprence"
    ],
    "sources": [
      "prenceodnb",
      "wabanaki"
    ]
  },
  {
    "id": "pokanoket",
    "label": "Pokanoket / Sowams region",
    "region": "Rhode Island",
    "precision": "Historic Wampanoag homeland · region only",
    "query": "Warren, Rhode Island",
    "note": "The 1621 diplomacy involving Hopkins was conducted within the homeland of Ousamequin’s people, not on unclaimed land. Exact meeting point is not asserted.",
    "persons": [
      "stephenhopkins"
    ],
    "sources": [
      "hopkinsindigenous",
      "hopkinsprofileofficial"
    ]
  },
  {
    "id": "mowry-tavern",
    "label": "Former Roger Mowry tavern area",
    "region": "Providence, Rhode Island",
    "precision": "Historic intersection · demolished",
    "query": "North Main Street and Abbott Street, Providence, Rhode Island",
    "note": "Historic tavern and community meeting site; building demolished in 1900.",
    "persons": [
      "rogermowry",
      "maryjohnson"
    ],
    "sources": [
      "mowrytavern",
      "mowryfamily"
    ]
  },
  {
    "id": "hebron-church",
    "label": "Hebron Lutheran Church",
    "region": "Madison County, Virginia",
    "precision": "Surviving historic church",
    "query": "Hebron Lutheran Church, Madison, Virginia",
    "note": "1740 church of the congregation formed by the Second Germanna Colony. Individual Broyles membership entries remain to be checked.",
    "persons": [
      "johannes",
      "ursula"
    ],
    "sources": [
      "hebronlutheran",
      "germannanote70"
    ]
  },
  {
    "id": "phoenix-area",
    "label": "Phoenix, Arizona — Blanton residence",
    "region": "Maricopa County, Arizona",
    "precision": "Mapped city; exact residences unknown",
    "query": "Phoenix, Arizona",
    "note": "Bertha reported living in Phoenix in 1949 in the 1950 census. The 1960 Ohio opinion identifies Warnie as a Phoenix resident during 1958; his death notice was published there in 1966. Family recollection places Betty in Arizona at an undetermined date. Exact residences and motives for migration are unknown.",
    "persons": [
      "warnie",
      "bertha",
      "betty"
    ],
    "sources": [
      "warnie1966notice",
      "betty1966notice",
      "blanton1960",
      "oregon1950bertha"
    ]
  },
  {
    "id": "stevensville-pike",
    "label": "Stevensville and Pike Township",
    "region": "Bradford County, Pennsylvania",
    "precision": "Historic locality; deed boundaries unlocated",
    "query": "Stevensville, Bradford County, Pennsylvania",
    "note": "A county history reports Wareham’s Connecticut-title conveyances to early settlers here. Elisha Keeler bought 330 acres. The precise tract is not yet located; MG-344 is the next archival lead.",
    "persons": [
      "wareham"
    ],
    "sources": [
      "warehamKeeler",
      "susquehanna344"
    ]
  },
  {
    "id": "redmond-oregon",
    "label": "Ken-Mar Auto Court, Redmond",
    "region": "Deschutes County, Oregon",
    "precision": "Mapped town; historic motel location not yet verified",
    "query": "Redmond, Oregon",
    "note": "The April 18, 1950 federal census identifies the Blantons at the Ken-Mar Auto Court. The number 350 is recorded, but no verified street name or present-day property location has been established. An independent 1954 newspaper report confirms the motor court’s existence.",
    "persons": [
      "warnie",
      "bertha"
    ],
    "sources": [
      "oregon1950warnie",
      "oregon1950bertha",
      "oregon1950image",
      "oregon1950nara",
      "kenmar1954"
    ]
  },
  {
    "id": "hamblen-worley",
    "label": "Hamblen County and Whitesburg",
    "region": "Tennessee",
    "precision": "County and reported locality; exact land not yet located",
    "query": "Whitesburg, Hamblen County, Tennessee",
    "note": "Joseph’s original 1875 will is preserved in Hamblen County. Compiled records report he died at Whitesburg; the estate properties and burial require verification.",
    "persons": [
      "josephworley"
    ],
    "sources": [
      "josephworleywill",
      "josephworleygravelead"
    ]
  },
  {
    "id": "bulls-gap",
    "label": "Bulls Gap",
    "region": "East Tennessee",
    "precision": "Town and vicinity",
    "query": "Bulls Gap, Tennessee",
    "note": "Nannie’s historical obituary transcription says she was raised in the vicinity. No specific childhood home has been located.",
    "persons": [
      "nannie"
    ],
    "sources": [
      "nannieobit1916"
    ]
  },
  {
    "id": "providence-nc",
    "label": "Providence Township, Mecklenburg County",
    "region": "North Carolina",
    "precision": "Township; exact residence unknown",
    "query": "Providence Township, Mecklenburg County, North Carolina",
    "note": "Nannie died here June 14, 1916 according to the death certificate index. Her body was returned to Greeneville.",
    "persons": [
      "nannie"
    ],
    "sources": [
      "nanniedeath1916"
    ]
  },
  {
    "id": "bent-creek",
    "label": "Bent Creek and Whitesburg",
    "region": "East Tennessee",
    "precision": "Creek and town; deed tracts not yet surveyed",
    "query": "Bent Creek, Whitesburg, Tennessee",
    "note": "Jacob Kirkpatrick’s 1841 deeds name the Bent Creek tracts and transfer acreage to Joseph. The 1797 deed references a junction with White Horn. Historic parcels require plat reconstruction.",
    "persons": [
      "nannie",
      "josephworley",
      "janekirkpatrick",
      "jacobkirkpatrick",
      "isbellwhite",
      "johnkirkpatrick",
      "jenniewilkins"
    ],
    "sources": [
      "jacobdeedabstract",
      "johnkirkdeeds"
    ]
  },
  {
    "id": "nottingham-lots",
    "label": "West Nottingham / Rising Sun",
    "region": "Cecil County, Maryland and historic Chester County, Pennsylvania",
    "precision": "Historic disputed boundary region",
    "query": "Rising Sun, Maryland",
    "note": "Hugh’s land was in the historic Nottingham Lots where colonial boundary claims overlapped. A 1765-to-1769 deed chain is the key candidate proof.",
    "persons": [
      "hughkirkpatrick",
      "johnkirkpatrick",
      "jenniewilkins"
    ],
    "sources": [
      "hughkirkdeeds",
      "hughkirkproof",
      "kirkdeed1765",
      "nottinghamlots"
    ]
  },
  {
    "id": "carter-worley",
    "label": "Carter County / Turkeytown vicinity",
    "region": "East Tennessee",
    "precision": "County and reported settlement",
    "query": "Elizabethton, Tennessee",
    "note": "Historic research describes John Worley’s presence as a juror and Nancy’s 1799 power of attorney. No precise household or land ownership identification for Joseph proved.",
    "persons": [
      "johnjosephworley",
      "nancyhendry"
    ],
    "sources": [
      "worleyjohnhistorical",
      "carterdeeds",
      "carterprobate",
      "carterrecordloss"
    ]
  },
  {
    "id": "frederick-hendry",
    "label": "Frederick County Hendry estate",
    "region": "Virginia",
    "precision": "Historic county; Well place exact footprint unknown",
    "query": "Frederick County, Virginia",
    "note": "George and Deborah Hendry’s wills and deeds concern land in Frederick County. The family may connect to the Carter Worleys; Joseph’s descent remains unproved.",
    "persons": [
      "nancyhendry",
      "georgehendry",
      "deborahborden"
    ],
    "sources": [
      "hendrywills",
      "hendrydeed1798"
    ]
  },
  {
    "id": "borden-grant",
    "label": "Borden’s 92,100-acre Grant (Irish Tract)",
    "region": "Rockbridge County and vicinity, Virginia",
    "precision": "Historic grant and general region; no exact home footprint",
    "query": "Rockbridge County, Virginia",
    "note": "Patented 6 November 1739. This is distinct from the Great Spring home tract in Clarke County. Parcel maps are available through Virginia Genealogical Society and Washington and Lee University; no individual parcel is yet established for Deborah.",
    "persons": [
      "benborden1675",
      "deborahborden",
      "zeruiahwinter"
    ],
    "sources": [
      "bordenland",
      "bordenreligion",
      "bordenhistorian",
      "bordenmap",
      "bordenwlu",
      "bordencasefinding"
    ]
  },
  {
    "id": "headcorn",
    "label": "Headcorn, Kent",
    "region": "England",
    "precision": "Parish and village",
    "query": "Headcorn, Kent, England",
    "note": "Borden pedigree cites Richard’s baptism and marriage plus Matthew’s 1620 will. All links to this family are contingent on the Worley parentage hypothesis.",
    "persons": [
      "richardborden",
      "joanfowle",
      "matthewborden",
      "joanborden"
    ],
    "sources": [
      "bordenpedigree"
    ]
  },
  {
    "id": "portsmouth-ri",
    "label": "Portsmouth",
    "region": "Rhode Island",
    "precision": "Historic town",
    "query": "Portsmouth, Rhode Island",
    "note": "Richard and Joan Borden migrated here in 1637–38; Benjamin born in 1649 is reported among their children. Descent uncertain.",
    "persons": [
      "richardborden",
      "joanfowle",
      "benborden1649"
    ],
    "sources": [
      "bordenpedigree"
    ]
  },
  {
    "id": "borden-great-spring",
    "label": "Borden’s Great Spring / Borden’s Marsh tract",
    "region": "Clarke County, Virginia",
    "precision": "Historic tract near Greenway Court; exact home site uncertain",
    "query": "Greenway Court, White Post, Virginia",
    "note": "Home plantation of Benjamin Borden Sr., 3,143 acres; George and Deborah received part of the tract in 1752. Greenway Court belonged to Lord Fairfax, not Borden. A local history places the original Borden home near Federal Hill.",
    "persons": [
      "benborden1675",
      "zeruiahwinter",
      "georgehendry",
      "deborahborden"
    ],
    "sources": [
      "bordenhistorian",
      "bordenreligion",
      "hendrywills",
      "greenwaycourt"
    ]
  },
  {
    "id": "thorn-hill-bowyer",
    "label": "Thorn Hill — later Bowyer estate",
    "region": "Rockbridge County, Virginia",
    "precision": "Historic registered property, private residence",
    "query": "Thorn Hill, Lexington, Virginia",
    "note": "Near site of Benjamin Borden Jr.’s household; the surviving Georgian house was built in the 1790s by John Bowyer. Not the elder Benjamin’s home. See historic register photos.",
    "persons": [
      "deborahborden"
    ],
    "sources": [
      "thornhill",
      "bowyerbio",
      "bordenmortonslavery"
    ]
  },
  {
    "id": "west-nottingham-church",
    "label": "West Nottingham Presbyterian Church",
    "region": "Colora, Cecil County, Maryland",
    "precision": "Historic congregation; present church site from 1800",
    "query": "West Nottingham Presbyterian Church, Colora, Maryland",
    "note": "Congregation attested by 1724; split in 1741 and reunited in 1792. Hugh’s possible role in the early congregation merits further research; current site is not the original meetinghouse.",
    "persons": [
      "hughkirkpatrick"
    ],
    "sources": [
      "nottinghamchurch",
      "hughkirkdeeds"
    ]
  },
  {
    "id": "burt-donegal",
    "label": "Burt Presbyterian Church (European research lead)",
    "region": "Carrownamaddy, Burt, County Donegal, Ireland",
    "precision": "Congregation · historical context only",
    "query": "Burt Presbyterian Church, Carrownamaddy, County Donegal, Ireland",
    "note": "Founded 1673. The 1676–1719 Kirk Session Book is held at Gamble Library in Belfast. No exact Kirkpatrick/Kilpatrick match in the published extracts; not an established family home. The minister Patrick Vance associated with elder John served at Ray, not necessarily Burt.",
    "persons": [
      "hughkirkpatrick"
    ],
    "sources": [
      "burtarchive",
      "burtsession",
      "burtchurchhistory",
      "hemphillireland"
    ]
  },
  {
    "id": "brandywine-delaware",
    "label": "Lower Brandywine Presbyterian Church",
    "region": "New Castle County, Delaware",
    "precision": "Historical congregation · original building site not verified",
    "query": "Lower Brandywine Presbyterian Church, Wilmington, Delaware",
    "note": "Published church history identifies John Kirkpatrick among early Presbyterians in 1720. The elder John’s alleged relationship to Hugh is under investigation. Modern church location is not necessarily the original 1720 site.",
    "persons": [
      "hughkirkpatrick"
    ],
    "sources": [
      "kirkbrandywine1720",
      "kirkjohncollateral"
    ]
  },
  {
    "id": "jonesborough-embree",
    "label": "Jonesborough — The Emancipator",
    "region": "Washington County, Tennessee",
    "precision": "Town · collateral research lead",
    "query": "Historic Downtown Jonesborough, Tennessee",
    "note": "Embree published in Jonesborough in 1820. His 1808 marriage to Elizabeth Worley is documented, but her identity as Nancy Hendry’s daughter and the broader family link remain unproved.",
    "persons": [
      "nancyhendry"
    ],
    "sources": [
      "embreeemancipator",
      "embreeanb",
      "embreegenealogy"
    ]
  }
];
const themes=[
  {
    "id": "faith",
    "title": "Religion: belief, dissent and persecution",
    "period": "1636–2025",
    "intro": "Faith runs through the written record, but the family’s proposed branches did not share one denomination or one attitude toward religious freedom.",
    "entries": [
      {
        "title": "1636–1667 · From Puritan church to Baptist dissent",
        "text": "John Kingsley signed the Dorchester church covenant associated with Richard Mather in 1636. His son Eldad helped establish the Baptist congregation at Rehoboth in 1663. In July 1667, Governor Thomas Prence’s court fined three leaders and ordered those involved to stop meeting in Rehoboth. The congregation continued in Swansea. If both proposed descent lines hold, the family descends from people on both sides of this religious dispute. The order does not say Eldad himself was personally fined.",
        "persons": [
          "johnkimmigrant",
          "eldad",
          "thomasprence"
        ],
        "sources": [
          "dorchester1636",
          "swanseabaptist",
          "baptist1667",
          "johnwill1677"
        ]
      },
      {
        "title": "1658–1661 · Quakers under colonial government",
        "text": "Prence’s government enacted punitive restrictions on Quakers. The primary court minutes identify William Collier among assistants at two 1658 sittings involving anti-Quaker orders. Religious dissent could cost people money, personal safety and property. The crown intervened in 1661. This is a documented institutional history, not a claim that Collier personally carried out a particular physical punishment. The 1661 Plymouth witchcraft accusation against Goodwife Holmes also occurred during Prence’s governorship, but the accuser was punished for libel. There is no established relationship to the 1692 Salem trials.",
        "persons": [
          "thomasprence",
          "williamcollier",
          "rogermowry"
        ],
        "sources": [
          "prencequakers",
          "collier1658",
          "collier1658dec",
          "plymouthwitch"
        ]
      },
      {
        "title": "1717–1740 · German Lutheran migration",
        "text": "The Breyel/Broyles line is associated with Württemberg’s Protestant parish records and the Second Germanna Colony. Its congregation sought religious continuity in Virginia, eventually building Hebron Lutheran Church in 1740. The photographed 1679, 1703 and 1705 German parish excerpts have now been inspected; the full folios and later Virginia church entries are still to be verified; community membership does not establish every person’s faith.",
        "persons": [
          "johannes",
          "ursula",
          "jacob"
        ],
        "sources": [
          "germannanote70",
          "hebronlutheran",
          "germanBaptism1679",
          "germanMarriage1703",
          "germanTwins1705"
        ]
      },
      {
        "title": "1871–2025 · Church, family and mutual aid",
        "text": "Nannie’s 1871 correspondence catalog includes church activities at Mars Hill; the letter itself remains to be acquired. Much later, Betty participated in Family Worship Center, Women’s Aglow and community volunteer work. These are specific documented examples, not evidence of a continuous denomination across every generation.",
        "persons": [
          "nannie",
          "betty"
        ],
        "sources": [
          "ut3",
          "betty"
        ]
      },
      {
        "title": "1700s · Religious dissent in the possible Hendry–Borden branch",
        "text": "A Clarke County historical account describes a colonial prosecution of Zeruiah Borden and her daughters Deborah and Mercy for speaking against baptism. Separately, an 1887 Kirkpatrick biography describes Isabel White’s father as a Baptist minister. The exact records and the older lineage links remain under investigation.",
        "persons": [
          "deborahborden",
          "zeruiahwinter",
          "revjohnwhite"
        ],
        "sources": [
          "bordenreligion",
          "kirkpatrickgood"
        ]
      },
      {
        "title": "1741 and 1884 · Presbyterian and Methodist lives",
        "text": "Nottingham Presbyterian congregation split during the Old Side/New Side controversy. In Tennessee Joseph Worley’s apparent grandson George Rutledge Stuart changed from Presbyterianism to Methodism and founded a college for girls in 1884. These records add context without assigning denominations to every family member.",
        "persons": [
          "hughkirkpatrick",
          "josephworley"
        ],
        "sources": [
          "nottinghamchurch",
          "worleystuartbio",
          "stuartmethodist"
        ]
      },
      {
        "title": "1735 · Franklin, Vance and the Kilpatrick letter",
        "text": "Benjamin Franklin defended Samuel Hemphill in an early religious dispute and named the Irish minister Vance’s brother-in-law J. Kilpatrick in his pamphlet. A later Nottingham history connects elder John Kirkpatrick to Patrick Vance. Hugh’s exact birthplace and sibling relationship remain provisional. The 1735 Irish synod minutes record Vance acknowledging that he wrote the letter and explaining his reasons. The available printed minutes have been located. The original 1738 will of James Vance now names his cousin Hannah as the wife of John Kilpatrick of Nottingham, reinforcing the identification of the pamphlet’s recipient.",
        "persons": [
          "hughkirkpatrick"
        ],
        "sources": [
          "franklin1735",
          "franklin1735catalog",
          "hemphillireland",
          "hemphilllebeau",
          "kirkjohncollateral",
          "vancesynod1735",
          "vancewill1738",
          "vancewill1738end"
        ]
      },
      {
        "title": "1770 · Quaker wedding witnesses",
        "text": "A published history of the Mackey family cites the Quaker marriage record of Thomas Fernly and Martha Mellson, naming Deborah and George Hendry in the family witness column. Meeting attendance does not prove membership; original certificate still sought.",
        "persons": [
          "deborahborden",
          "georgehendry"
        ],
        "sources": [
          "hendryquaker1770",
          "hopewell1746"
        ]
      },
      {
        "title": "1735 · An Irish church dispute reaches Benjamin Franklin",
        "text": "Franklin reports that Reverend Vance of northern Ireland sent a letter to his brother-in-law J. Kilpatrick in Pennsylvania. The Irish synod minutes and historical biography identify the controversy with Rev. Samuel Hemphill and the minister Patrick Vance of Ray. A later church history connects elder John Kirkpatrick to Vance, but the reported relationship of elder John to Hugh and descent to the modern family remain conditional. The original letter itself has not been located. The original 1738 will of James Vance now names his cousin Hannah as the wife of John Kilpatrick of Nottingham, reinforcing the identification of the pamphlet’s recipient.",
        "persons": [
          "hughkirkpatrick"
        ],
        "sources": [
          "franklin1735",
          "vancesynod1735",
          "hemphillireland",
          "vancestavely",
          "vancewill1738",
          "vancewill1738end"
        ]
      }
    ]
  },
  {
    "id": "work",
    "title": "Work, property and everyday life",
    "period": "1500s–2000s",
    "intro": "Occupations are tied to named records and scholarly descriptions, including the often-overlooked work of women.",
    "entries": [
      {
        "title": "English farming, shops and trades",
        "text": "The Hampshire Archives associates the Hopkins and Williams families with Norman Court farm in Upper Clatford. Mary Hopkins’s 1613 inventory indicates that she and Stephen operated a shop. A carriage maker in Lechlade was father of Governor Prence, and William Collier’s English guild records are evidence of his trade. German parish scholarship reports millers and a weaver; the photographed marriage entry names Jacob Ruop as a gravedigger and Conrad’s burial entry identifies him as a farmer. These occupations illuminate an ordinary working background, rather than a speculative claim of nobility.",
        "persons": [
          "johnhopkinseng",
          "elizabethwilliams",
          "marykent",
          "thomasprencesr",
          "williamcollier",
          "martin",
          "conrad",
          "johannes",
          "hansjacobruop"
        ],
        "sources": [
          "hopkinsengarchives",
          "hopkinsengstudy",
          "prenceodnb",
          "colliermerchant",
          "germannanote70",
          "germanMarriage1703",
          "germanBurial1703"
        ]
      },
      {
        "title": "Seventeenth-century business and government",
        "text": "Hopkins worked as a minister’s clerk and later operated a tavern in Plymouth. Two indentured servants accompanied his family on the Mayflower. He held colonial office, but was also fined for violence and for tavern and pricing offenses. Roger Mowry’s Providence tavern served social and civic purposes, and he held local offices. Prence rose to leadership through colonial trade and government, including exclusive rights to trade with Native communities.",
        "persons": [
          "stephenhopkins",
          "rogermowry",
          "thomasprence"
        ],
        "sources": [
          "hopkinsprofileofficial",
          "mowrytavern",
          "mowryfamily",
          "prenceodnb"
        ]
      },
      {
        "title": "Kentucky farming and domestic labor",
        "text": "Samuel Jenkins farmed, with property values reported in the 1850 and 1870 enumerations. Amanda’s 1870 census occupation was keeping house: a record of household labor rather than evidence of a specific paid profession. The Kentucky census, marriage and vital records preserve names and family relationships that are missing from many older accounts.",
        "persons": [
          "samueljenkins",
          "amanda",
          "john"
        ],
        "sources": [
          "jenkins1850",
          "jenkins1870",
          "jenkinsmarriage1848",
          "maretta1915"
        ]
      },
      {
        "title": "War, business, dentistry and civic work",
        "text": "Roswell’s letters include postwar Dallas business correspondence (catalog descriptions, not complete manuscripts); Worley’s death certificate identifies a retired merchant. Kirby trained and served as a Navy dental technician, studied dentistry and practiced in St. Joseph. Betty led community organizations and participated in the dental auxiliary, school PTA and a local musical group. Warnie’s police work and the later associated court record show the need to examine abuses as well as contributions.",
        "persons": [
          "roswell",
          "worley",
          "kirby",
          "betty",
          "warnie"
        ],
        "sources": [
          "ut1",
          "ut2",
          "worley",
          "kirby",
          "betty",
          "blanton1922",
          "blanton1960"
        ]
      },
      {
        "title": "1732–1768 · Tavern petition, militia and land on the border",
        "text": "Hugh Kirkpatrick’s 1732 petition and court examination are indexed by Chester County. An illustrated research study reports a militia commission in 1748 and documents his 205-acre deed to John in 1765. The 1768 probate date and 1769 same-property sale anchor the candidate lineage in the disputed Pennsylvania–Maryland border country.",
        "persons": [
          "hughkirkpatrick",
          "johnkirkpatrick"
        ],
        "sources": [
          "kirkpatrictavern1732",
          "kirkpatrickcourt1734",
          "kirkdeed1765",
          "kirkwill1768",
          "nottinghamlots"
        ]
      }
    ]
  },
  {
    "id": "indigenous",
    "title": "Indigenous relations, colonization and expansion",
    "period": "1621–1800s",
    "intro": "The story includes Indigenous governments and people with their own histories, not just their encounters with settlers. Evidence of particular relatives’ actions is distinguished from the broader history.",
    "entries": [
      {
        "title": "1621 · Diplomacy in Wampanoag country",
        "text": "Samoset and Tisquantum stayed at Stephen Hopkins’s house, and Hopkins participated in the diplomatic mission to Ousamequin (Massasoit). Early alliance involved strategic choices by Indigenous leaders. It did not make the land unoccupied or erase existing Native sovereignty. Hopkins also served on the settler government.",
        "persons": [
          "stephenhopkins"
        ],
        "sources": [
          "hopkinsprofileofficial",
          "hopkinsindigenous"
        ]
      },
      {
        "title": "1620s–1671 · Trading power and pressure on sovereignty",
        "text": "Thomas Prence was one of eight undertakers who accepted colonial debt in exchange for exclusive rights to trade with Indigenous peoples; he later participated in the Kennebec partnership with Wabanaki trading communities. The 1671 letter from Sakonnet Wampanoag leader Awashonks to Prence demonstrates not only colonial coercion but Indigenous efforts to defend political authority. Prence died in 1673, before King Philip’s War. The sources do not specify that he personally enslaved Native people.",
        "persons": [
          "thomasprence"
        ],
        "sources": [
          "prenceodnb",
          "wabanaki",
          "awashonks1671",
          "plymouthgovernance"
        ]
      },
      {
        "title": "1676 · A settler’s letter from a time of war",
        "text": "John Kingsley’s surviving 1676 letter relates illness, food shortages, property destruction and profiteering by other settlers and appeals for food assistance. It condemns the exploitation of neighbors yet also employs the hostile expression “wolfish heathen” for Indigenous enemies. The war was bound up with colonial expansion and Native resistance; the letter must not be mistaken for an impartial account. Connecticut appealed to other communities for relief.",
        "persons": [
          "johnkimmigrant",
          "eldad"
        ],
        "sources": [
          "johnletter1676",
          "connecticutrelief",
          "awashonks1671",
          "kingsleyhousenom"
        ]
      },
      {
        "title": "1717 onward · Moving through the colonial frontier",
        "text": "The Germanna migration and later movement from Virginia to South Carolina, Tennessee and Kentucky formed part of a wider process of settlement on Indigenous homelands. This provides context, not proof that a named Broyles, Nash or Blanton ancestor took part in a particular removal, treaty or attack. The exact land ownership and transfer history needs more documentary work.",
        "persons": [
          "johannes",
          "adam",
          "johnnash",
          "cain",
          "newton"
        ],
        "sources": [
          "germannahistory",
          "nashwill1794",
          "nashmetts",
          "broylespartition"
        ]
      },
      {
        "title": "Flying Feather · the family’s oral history",
        "text": "The family remembers Amanda Jenkins as Flying Feather. The censuses and vital records establish a coherent Jenkins–Phipps family. Dawes card 3212 refers to a different woman; the 1880 enumeration reports Amanda as white, which is neither proof nor disproof of distant ancestry. No tribal affiliation or Native ancestry has yet been demonstrated by independent records. Native nation citizenship is distinct from descent or family tradition.",
        "persons": [
          "amanda",
          "samueljenkins",
          "americajenkins",
          "iness"
        ],
        "sources": [
          "dawes",
          "jenkinsmarriage1848",
          "jenkins1870",
          "amanda1880",
          "maretta1915"
        ]
      },
      {
        "title": "1739 · Borden’s land grant and colonial settlement",
        "text": "The 92,100-acre patent brought new settlers into the Shenandoah Valley in the larger process of colonial displacement. The grant’s later economic history included 1786 complaints over concentrated landownership. No direct encounter by Deborah or Hugh is established.",
        "persons": [
          "benborden1675"
        ],
        "sources": [
          "bordenhistorian",
          "bordenland",
          "bordenmap"
        ]
      },
      {
        "title": "Calhoun settler deaths — the Kemp / Camp connection under review",
        "text": "The 1923 county bulletin and 1928 local history preserve a family tragedy involving Indigenous people, with competing surnames and an allegation of Loyalist instigation. The family reportedly enslaved people; a young Black child survived. The accounts came through a settler community engaged in colonial expansion into Indigenous land; their terminology and perspective are not a neutral record. Aaron Broyles and Judge Reed reportedly transmitted variants of the story. Archived family genealogy names Sarah Kemp as the judge’s grandmother, but the victims’ identities, exact kinship and the Indigenous participants’ identities remain unverified.",
        "persons": [
          "sarahkemp",
          "jacobreed",
          "fanny",
          "aaron"
        ],
        "sources": [
          "kemp1923",
          "kemp1928",
          "kempsisters",
          "kempgrave",
          "frostreader"
        ]
      }
    ]
  },
  {
    "id": "power",
    "title": "Slavery, law, war and public responsibility",
    "period": "1730s–1960s",
    "intro": "",
    "entries": [
      {
        "title": "1795 · John Nash’s estate",
        "text": "The original probate inventory records four enslaved people: Edmond, Palliss (reading provisional), Carroline and Hannah. Their names and approximate ages are recoverable; the actual site of Nash’s roughly 401-acre home tract and the people’s later lives remain unknown. Revolutionary service and slaveholding can coexist in one life.",
        "persons": [
          "johnnash",
          "lucinda"
        ],
        "sources": [
          "nashwill1794",
          "nashinventory1795",
          "nashmetts"
        ]
      },
      {
        "title": "1845–1850 · Aaron and Cain Broyles",
        "text": "Aaron Broyles’s estate appraisal and sale list enslaved people as valuable property. Cain purchased Sam, his wife and their child for $500. The 1850 slave census lists six unnamed individuals under Cain. We cannot assert their identities or individual treatment without additional evidence. The archive gives the names recovered from the 1845 manuscript and explains its uncertainties.",
        "persons": [
          "aaron",
          "cain",
          "emeline"
        ],
        "sources": [
          "broylesapp",
          "broyles90",
          "cainslave"
        ]
      },
      {
        "title": "1860s · Ancestors on opposing sides",
        "text": "Roswell Erasmus Kingsley served in the Confederate cavalry, fighting for a government founded in defense of slavery. Individual motives beyond the available records should not be invented. John Martin Phipps served in a Union Kentucky regiment. The letters and pension records document the family’s experiences and provide an avenue for further investigation.",
        "persons": [
          "roswell",
          "nannie",
          "john"
        ],
        "sources": [
          "war",
          "pension",
          "johnva",
          "john1890"
        ]
      },
      {
        "title": "1922 and 1960 · Warnie Blanton and the courts",
        "text": "Newspapers identify Warnie as a deputy sheriff in the family dispute surrounding his father’s death and the later Herron case. An arrest or accusation is not a conviction. An Ohio appellate opinion affirmed a manslaughter conviction involving a same-name man with a closely matching background; a 1966 Phoenix death notice links the man to Betty and Bertha and corroborates eight children, making the identification very strongly supported. The actual time served remains unknown. The individual profile provides the separate evidence and cautions.",
        "persons": [
          "warnie",
          "william"
        ],
        "sources": [
          "blanton1922",
          "blanton1922scan",
          "blanton1960",
          "warnie1966notice"
        ]
      },
      {
        "title": "1753 and 1799 · Moll, Roger and Miny",
        "text": "A 1753 will abstract names Moll in Benjamin Borden Jr.’s household and a published appraisal names Roger and others. A microfilmed Carter County transcript records the 1799 sale of Miny by John Powers to Mary Worley for $133.33, including a claim to Miny’s future children. Names Mary Humphreys and Abraham Henry link this transaction to an important family-cluster investigation. The Borden chancery indexes separately name enslaved persons whose enslavers remain to be established. The proposed Worley–Hendry parentage and Mary’s identity are not proved.",
        "persons": [
          "deborahborden",
          "benborden1675",
          "johnjosephworley"
        ],
        "sources": [
          "bordenjuniorwill",
          "bordenmortonslavery",
          "worleyjohnhistorical",
          "bordencase1834",
          "bordencase1903",
          "miny1799transcript",
          "miny1799book"
        ]
      },
      {
        "title": "1808–1820 · abolitionism and continued enslavement",
        "text": "Elihu Embree, husband of Elizabeth Worley, published The Emancipator in 1820. Elizabeth’s ownership of enslaved people and the constraints surrounding Nancy and her children reveal a complicated history. Elizabeth’s proposed relationship to John and Nancy Worley is not proved; neither is the older generation’s link to Joseph. All seven issues can be browsed in the newspaper reader with searchable OCR of 111 available pages; printed page 48 is missing from the UT digital edition.",
        "persons": [
          "nancyhendry",
          "johnjosephworley"
        ],
        "sources": [
          "embreegenealogy",
          "embreebible",
          "embreefull",
          "embreeemancipator",
          "embreewriting",
          "embreenancy",
          "embreewillindex"
        ]
      }
    ]
  },
  {
    "id": "earlyletters",
    "title": "Early letters and parish documents",
    "period": "1579–1750",
    "intro": "Open the surviving documents and published transcriptions behind the earliest profiles. These are historical records about people in proposed lines; not every descendant connection is yet verified.",
    "entries": [
      {
        "title": "1581 · Stephen Hopkins’s baptism",
        "text": "Hampshire Archives publishes original parish images for Stephen and his children. John Hopkins married Elizabeth Williams in 1579, according to local heritage research. The Johns Hopkins hospital founder belongs to a separately documented Maryland family; no lineage link is established.",
        "persons": [
          "johnhopkinseng",
          "elizabethwilliams",
          "stephenhopkins",
          "constancehopkins"
        ],
        "sources": [
          "hopkinsengarchives",
          "hopkins1579",
          "johnshopkinsname"
        ]
      },
      {
        "title": "1631/32 · Bradford and Prence to Winthrop",
        "text": "A surviving letter co-signed by Prence discusses migration and employment across colonial boundaries. The 1907 journal reproduces the original and a transcription; a modern-spelling reading copy is also linked.",
        "persons": [
          "thomasprence"
        ],
        "sources": [
          "prence1632",
          "prence1632read"
        ]
      },
      {
        "title": "1646 · Shawomet correspondence",
        "text": "The John Carter Brown Library catalog identifies the original document, four signers, and a transcription in Box 1, Folder 2. The content has not yet been examined.",
        "persons": [
          "thomasprence"
        ],
        "sources": [
          "prence1646"
        ]
      },
      {
        "title": "1663–1671 · Indigenous land and diplomacy",
        "text": "The Sturgis Library holds a later copy of Sachemas’s 1663 conveyance to Bradford and Prence. In 1671 Awashonks wrote to the governor about peace and political authority under colonial pressure. The first is a deed and the second a letter.",
        "persons": [
          "thomasprence"
        ],
        "sources": [
          "prence1663deed",
          "awashonks1671",
          "awashonksfacsimile"
        ]
      },
      {
        "title": "1676 · John Kingsley’s plea for food",
        "text": "John Kingsley wrote to Connecticut for food relief during King Philip’s War, criticizing settlers who exploited the desperate but also using dehumanizing language about Indigenous opponents. A published transcript is linked.",
        "persons": [
          "johnkimmigrant"
        ],
        "sources": [
          "johnletter1676",
          "connecticutrelief"
        ]
      },
      {
        "title": "1679–1705 · The German parish handwriting",
        "text": "Photographic excerpts show Johannes’s baptism, Conrad’s burial, the marriage of Johannes and Ursula and twins Hans Jacob and Conrad. Earlier derivative extracts name Hans, Martin, Conrad Dürr and Hans Schelling; the original earlier folios remain to be checked.",
        "persons": [
          "johannes",
          "jacob",
          "conrad",
          "ursula",
          "hansjacobruop",
          "martin",
          "margaretha",
          "annadurr"
        ],
        "sources": [
          "germanBaptism1679",
          "germanBurial1703",
          "germanMarriage1703",
          "germanTwins1705",
          "germanEarlyMarriage"
        ]
      },
      {
        "title": "1736 · The Worley protest against Maryland",
        "text": "A letter signed by Francis Worley Jr. and other settlers protests Maryland government and declares allegiance to Pennsylvania. Official Maryland records name Francis in an arrest warrant and £10 reward. The proposed relationship is conditional.",
        "persons": [
          "francisworley"
        ],
        "sources": [
          "worleyprotest1736",
          "worleywarrant1736",
          "worleyreward1736"
        ]
      },
      {
        "title": "1750 · Deborah asks her brother for justice",
        "text": "Weld’s 1899 genealogy preserves a fragment of Deborah’s 19 February 1750 letter concerning her father’s unsettled estate. The manuscript is sought in the Augusta County chancery collection 015-1834-041.",
        "persons": [
          "deborahborden",
          "benborden1675"
        ],
        "sources": [
          "bordenletter1750",
          "bordencase1834",
          "bordencasefinding"
        ]
      },
      {
        "title": "1735 · a transatlantic religious controversy",
        "text": "A contemporary Franklin pamphlet refers to Vance’s letter to his brother-in-law in Pennsylvania. This is a reference to correspondence, not the original letter. The Irish General Synod minutes, vol. 2 pp. 208–209 and 215–223, are a priority for recovering more of the record. The 1735 Irish synod minutes record Vance acknowledging that he wrote the letter and explaining his reasons. The available printed minutes have been located.",
        "persons": [
          "hughkirkpatrick"
        ],
        "sources": [
          "franklin1735",
          "hemphillireland",
          "hemphilllebeau",
          "vancesynod1735"
        ]
      }
    ]
  }
];
const noteworthy = [
  {
    "id": "kirby",
    "person": "kirby",
    "name": "Dr. Kirby Kingsley",
    "tags": [
      "Military service",
      "Medicine & education",
      "Work & enterprise"
    ],
    "title": "Dentistry and World War II Navy service",
    "text": "Served as a Navy dental technician during World War II, studied dentistry at UMKC, and practiced in St. Joseph for 33 years.",
    "sources": [
      "kirby"
    ],
    "caution": ""
  },
  {
    "id": "betty",
    "person": "betty",
    "name": "Betty Jean Blanton Kingsley",
    "tags": [
      "Community service",
      "Religion & clergy",
      "Arts & culture",
      "Migration & settlement"
    ],
    "title": "A community leader and musician",
    "text": "Led volunteer efforts in the dental auxiliary and school PTA, performed in the Moila Moppettes kitchen band, and participated in church and Women’s Aglow. Family remembers her Arizona years.",
    "sources": [
      "betty",
      "oregon1950bertha"
    ],
    "caution": "The precise dates and reasons for the Arizona moves remain open."
  },
  {
    "id": "warnie",
    "person": "warnie",
    "name": "Warnie Hager Blanton",
    "tags": [
      "Law & crime",
      "Work & enterprise",
      "Migration & settlement"
    ],
    "title": "Deputy sheriff, motel manager and manslaughter case",
    "text": "A 1922 newspaper places him in county law enforcement during the dispute in which his father died. The 1950 census places him and Bertha at the Ken-Mar Auto Court in Oregon. A 1960 Ohio appellate decision upheld a manslaughter conviction of a same-name man with matching age, police background, Phoenix residence and family details.",
    "sources": [
      "blanton1922",
      "oregon1950image",
      "blanton1960",
      "warnie1966notice"
    ],
    "caution": "Identification very strongly supported; later prison record not obtained. 1922 charges against Warnie were allegations, not proof of conviction."
  },
  {
    "id": "bertha",
    "person": "bertha",
    "name": "Bertha M. Adkins Blanton",
    "tags": [
      "Work & enterprise",
      "Migration & settlement"
    ],
    "title": "From Phoenix to an Oregon motel",
    "text": "The 1950 federal census records her 1949 Phoenix residence and motel work in Redmond, Oregon, with her husband, both reporting extraordinarily long hours.",
    "sources": [
      "oregon1950bertha",
      "oregon1950warnie",
      "oregon1950image"
    ],
    "caution": "The census does not identify why they moved or establish property ownership."
  },
  {
    "id": "william",
    "person": "william",
    "name": "William Benjamin Blanton",
    "tags": [
      "Law & crime",
      "Family tragedy"
    ],
    "title": "The 1922 Carter County family tragedy",
    "text": "Newspapers describe William’s death following a dispute involving his deputy-sheriff son Warnie; the man tried for his death was acquitted. A separate 1922 certificate records the death of William’s teenage son from typhoid fever.",
    "sources": [
      "blanton1922",
      "blanton1922scan",
      "williamjr1922"
    ],
    "caution": "Adult William’s original death certificate and subsequent case dispositions are not yet located."
  },
  {
    "id": "john",
    "person": "john",
    "name": "John Martin Phipps",
    "tags": [
      "Union service",
      "Civil War",
      "Military service"
    ],
    "title": "Union veteran in the 45th Kentucky Mounted Infantry",
    "text": "John’s VA index card and 1890 veterans schedule identify his service in Company D, 45th Kentucky Mounted Infantry. The full pension application may reveal more about his marriage and children.",
    "sources": [
      "johnva",
      "john1890"
    ],
    "caution": ""
  },
  {
    "id": "amanda",
    "person": "amanda",
    "name": "Amanda S. “Mandy” Jenkins",
    "tags": [
      "Indigenous history & family lore",
      "Family records"
    ],
    "title": "“Flying Feather” — a family tradition under investigation",
    "text": "Several generations remember the name Flying Feather. Kentucky census and vital records support Amanda Jenkins’s identity and family context, but the particular Cherokee Dawes entry previously suggested does not match her age.",
    "sources": [
      "amanda1860",
      "amanda1880",
      "maretta1915",
      "dawes",
      "guionmiller"
    ],
    "caution": "Indigenous ancestry and the nickname are not independently documented."
  },
  {
    "id": "roswell",
    "person": "roswell",
    "name": "Roswell Erasmus Kingsley",
    "tags": [
      "Confederate service",
      "Civil War",
      "Military service",
      "Letters & testimony",
      "Work & enterprise"
    ],
    "title": "Confederate captain, husband and letter writer",
    "text": "Roswell’s archived 1863 wartime correspondence and official records identify a Confederate captain. Court records also identify him as a minor heir of Chester; UT’s separate collection catalogs his courtship, travel and business correspondence.",
    "sources": [
      "war",
      "pension",
      "ut1",
      "ut2",
      "chesterheirs"
    ],
    "caution": ""
  },
  {
    "id": "nannie",
    "person": "nannie",
    "name": "Nancy Josephine “Nannie” Worley",
    "tags": [
      "Civil War",
      "Letters & testimony",
      "Family records",
      "Religion & clergy"
    ],
    "title": "The widow who preserved the letters",
    "text": "Her own correspondence describes family responsibilities and church activities. In 1914 she used Roswell’s wartime letters as evidence for a Confederate widow’s pension, preserving them for future generations.",
    "sources": [
      "ut3",
      "pension",
      "nannieletter"
    ],
    "caution": ""
  },
  {
    "id": "worley",
    "person": "worley",
    "name": "Worley Roswell Kingsley",
    "tags": [
      "Work & enterprise",
      "Family records"
    ],
    "title": "Merchant and the crucial family certificate",
    "text": "The retired Missouri merchant’s death certificate establishes his parents, Roswell Kingsley and Nannie Worley, providing the bridge back to the Confederate correspondence.",
    "sources": [
      "worley"
    ],
    "caution": ""
  },
  {
    "id": "chester",
    "person": "chester",
    "name": "Chester B. Kingsley",
    "tags": [
      "Work & enterprise",
      "Migration & settlement",
      "Family records"
    ],
    "title": "Cabinetmaking, migration and three orphaned children",
    "text": "South Carolina history remembers the Northeastern cabinetmaker at the fork of Hencoop and Cherokee creeks. His estate’s original property conveyances and guardian receipts name Erasmus and his siblings as heirs.",
    "sources": [
      "chesterhistory",
      "chesterheirs",
      "chesterpayments"
    ],
    "caution": "The link from Chester to Wareham remains strongly supported by two histories, not yet proven by a contemporary record."
  },
  {
    "id": "wareham",
    "person": "wareham",
    "name": "Wareham Kingsley",
    "tags": [
      "Revolutionary patriot",
      "Military service",
      "Letters & testimony"
    ],
    "title": "Revolutionary service and sworn pension testimony",
    "text": "He described serving as his father Nathan’s attendant during the Revolution, later serving in the War of 1812 and suffering a hand and wrist injury. His 1835 declaration and witnesses name his father. His pension was denied and a later relief bill proposed.",
    "sources": [
      "warehampension",
      "warehamwitness",
      "warehamreview",
      "warehambil"
    ],
    "caution": "The Chester-to-Wareham descent link remains unresolved. Revolutionary attendant service did not qualify for the pension."
  },
  {
    "id": "nathan",
    "person": "nathan",
    "name": "Nathan Kingsley",
    "tags": [
      "Revolutionary patriot",
      "Military service",
      "Civic leadership",
      "Migration & settlement",
      "Indigenous history & family lore"
    ],
    "title": "Revolutionary lieutenant, captive and county judge",
    "text": "A military lieutenant in the Revolution, Nathan experienced wartime captivity and family displacement. He returned to Wyalusing and was appointed one of Luzerne County’s early judges in 1787.",
    "sources": [
      "nathanhistory",
      "nathanbench",
      "warehampension",
      "darnathan70498"
    ],
    "caution": "A strong historical patriot candidate; this family’s line still depends on the Chester-to-Wareham connection."
  },
  {
    "id": "roccelana",
    "person": "roccelana",
    "name": "Roccelana Wareham Kingsley",
    "tags": [
      "Family tragedy",
      "Migration & settlement",
      "Indigenous history & family lore"
    ],
    "title": "Displaced by the Revolutionary War",
    "text": "County histories describe the separation and losses of Nathan’s family and Roccelana’s eventual return to Wyalusing.",
    "sources": [
      "bradford",
      "nathanhistory"
    ],
    "caution": "Older family and descent links remain conditional."
  },
  {
    "id": "aaron",
    "person": "aaron",
    "name": "Major Aaron Broyles",
    "tags": [
      "Slavery & emancipation",
      "Land & property",
      "Work & enterprise"
    ],
    "title": "Plantation wealth and the 1845 sale of enslaved people",
    "text": "Probate records document the appraisal and sale of people, including Sam, Ezekiel, Polly, Emeline, Martha and many others. The 1846 plats identify the 493-acre Home Place and other tracts. The working count is 34 enslaved people.",
    "sources": [
      "broylesapp",
      "broyles87",
      "broyles89",
      "broyles90",
      "broyleshomeplat"
    ],
    "caution": "The estate’s documented enslavement is distinct from the remaining family-link evidence; no exact modern footprint is established."
  },
  {
    "id": "cain",
    "person": "cain",
    "name": "Major Cain Broyles",
    "tags": [
      "Slavery & emancipation",
      "Land & property",
      "Family records"
    ],
    "title": "Purchased Sam, his wife and their child",
    "text": "Aaron’s original 1845 sale bill records Cain buying Sam and his family for $500. A transcribed 1850 slave schedule lists six people under Cain in Tennessee. The 1850 household also includes young Erasmus Kingsley.",
    "sources": [
      "broyles90",
      "cainslave",
      "broylespartition"
    ],
    "caution": "The fate of Sam’s family is unknown. Cain’s link to Roswell through Emeline is still provisional."
  },
  {
    "id": "johnnash",
    "person": "johnnash",
    "name": "John Nash",
    "tags": [
      "Slavery & emancipation",
      "Revolutionary patriot",
      "Family records"
    ],
    "title": "A possible patriot whose estate enslaved four people",
    "text": "The 1795 inventory identifies Edmond, Palliss (reading uncertain), Carroline and Hannah. His 1794 will names daughter Lusinda. Compiled military and lineage histories suggest Revolutionary service.",
    "sources": [
      "nashinventory1795",
      "nashwill1794",
      "nashmetts"
    ],
    "caution": "Slaveholding is documented; precise Revolutionary service and descent need separate verification."
  },
  {
    "id": "reubenlong",
    "person": "reubenlong",
    "name": "Reuben Long",
    "tags": [
      "Revolutionary patriot",
      "Slavery & emancipation",
      "Land & property"
    ],
    "title": "Patriot candidate and reported slaveholding",
    "text": "Published family history attributes material support during the Revolution and a 1783 tax listing of sixteen enslaved people to Reuben. A will abstract names a daughter Polly, wife of John Nash.",
    "sources": [
      "longhistory",
      "longwillabstract",
      "nashmetts"
    ],
    "caution": "Original probate and tax list remain to be examined; the patriotic identification and family connection are provisional."
  },
  {
    "id": "johannes",
    "person": "johannes",
    "name": "Johannes Broyle (Breyel)",
    "tags": [
      "Migration & settlement",
      "Religion & clergy",
      "Work & enterprise"
    ],
    "title": "Weaver who emigrated from Württemberg in 1717",
    "text": "The reproduced 1679 Dußlingen baptism, 1703 Ötisheim marriage and 1705 baptisms of twins link the German household. Germanna research documents immigration to Virginia and Lutheran community origins.",
    "sources": [
      "germanBaptism1679",
      "germanMarriage1703",
      "germanTwins1705",
      "germannahistory",
      "hebronlutheran"
    ],
    "caution": "German records identify the historical family; earlier links in the American descent still need confirmation."
  },
  {
    "id": "conrad",
    "person": "conrad",
    "name": "Conrad Breyel",
    "tags": [
      "Work & enterprise",
      "Family tragedy",
      "Family records"
    ],
    "title": "A farmer’s death recorded in a German parish",
    "text": "The reproduced 1703 Dußlingen burial record describes a fatal farming-era accident involving a fall from a crabapple tree and a broken back. It also identifies Conrad as a citizen and farmer.",
    "sources": [
      "germanBurial1703",
      "germanBaptism1679"
    ],
    "caution": "Older descent remains provisional."
  },
  {
    "id": "hansjacobruop",
    "person": "hansjacobruop",
    "name": "Hans Jacob Ruop",
    "tags": [
      "Work & enterprise",
      "Family records"
    ],
    "title": "Citizen and gravedigger in Ötisheim",
    "text": "The 1703 parish marriage record describes the deceased father of Ursula as Jacob Ruop, citizen and local gravedigger.",
    "sources": [
      "germanMarriage1703",
      "germannanote70"
    ],
    "caution": "Older descent remains provisional."
  },
  {
    "id": "johnbillington",
    "person": "johnbillington",
    "name": "John Billington",
    "tags": [
      "Mayflower",
      "Law & crime",
      "Migration & settlement"
    ],
    "title": "Mayflower Compact signer convicted of murder",
    "text": "He arrived with his wife and sons in 1620. In 1630 he was convicted of murdering fellow colonist John Newcomen and executed at Plymouth.",
    "sources": [
      "billington",
      "billingtonamerican",
      "billingtonrecords"
    ],
    "caution": "Mayflower ancestry is a strong proposed path through Chester and Wareham, not a certified lineage."
  },
  {
    "id": "elinor",
    "person": "elinor",
    "name": "Elinor (Ellen) Billington",
    "tags": [
      "Mayflower",
      "Family tragedy",
      "Migration & settlement"
    ],
    "title": "Mayflower passenger who remained after her husband’s execution",
    "text": "Elinor crossed the Atlantic in 1620 with her family, and later remarried Gregory Armstrong. A Plymouth deed documents her in 1642/43.",
    "sources": [
      "billington",
      "billingtonamerican",
      "billingtonrecords"
    ],
    "caution": "Her maiden name is unknown; descent is conditional."
  },
  {
    "id": "francis",
    "person": "francis",
    "name": "Francis Billington",
    "tags": [
      "Mayflower",
      "Family records",
      "Migration & settlement"
    ],
    "title": "Mayflower child and a surviving English record",
    "text": "He came to Plymouth with his parents in 1620, and a 1650 English manor survey independently identifies him as John Billington’s son. He married Christian Penn Eaton in 1634.",
    "sources": [
      "billington",
      "billingtonrecords"
    ],
    "caution": "The family’s proposed descent remains conditional on Chester and Wareham."
  },
  {
    "id": "stephenhopkins",
    "person": "stephenhopkins",
    "name": "Stephen Hopkins",
    "tags": [
      "Mayflower",
      "Migration & settlement",
      "Indigenous history & family lore",
      "Law & crime"
    ],
    "title": "Jamestown survivor, Mayflower passenger and interpreter",
    "text": "Survived the 1609 Sea Venture wreck in Bermuda and a death sentence for mutiny, then traveled to Plymouth aboard the Mayflower. His experience in Virginia helped him participate in early Plymouth relations with Indigenous peoples.",
    "sources": [
      "hopkins",
      "folgerhopkins",
      "hopkinsindigenous",
      "hopkinsengarchives"
    ],
    "caution": "Strong proposed ancestry through Nathan Kingsley, not yet certified."
  },
  {
    "id": "constancehopkins",
    "person": "constancehopkins",
    "name": "Constance Hopkins Snow",
    "tags": [
      "Mayflower",
      "Migration & settlement",
      "Family records"
    ],
    "title": "A teenage passenger aboard the Mayflower",
    "text": "About fourteen during the 1620 crossing, she later married Nicholas Snow and settled at Eastham. Her son Mark leads into the proposed Hopkins line.",
    "sources": [
      "hopkins",
      "hopkins3",
      "mayflowerpatriots"
    ],
    "caution": "Proposed descent, not a certified lineage."
  },
  {
    "id": "thomasprence",
    "person": "thomasprence",
    "name": "Governor Thomas Prence",
    "tags": [
      "Religion & clergy",
      "Civic leadership",
      "Indigenous history & family lore",
      "Letters & testimony"
    ],
    "title": "Governor, religious restrictions and Indigenous diplomacy",
    "text": "In Plymouth’s court records Prence presided over restrictions on Quakers and Baptist gatherings. The archive preserves colonial correspondence, including a 1671 diplomatic letter from Sakonnet leader Awashonks and a 1632 letter co-signed with Governor Bradford.",
    "sources": [
      "prencequakers",
      "baptist1667",
      "awashonks1671",
      "prence1632"
    ],
    "caution": "The older Mayflower-era descent remains conditional."
  },
  {
    "id": "williamcollier",
    "person": "williamcollier",
    "name": "William Collier",
    "tags": [
      "Civic leadership",
      "Religion & clergy",
      "Work & enterprise"
    ],
    "title": "Merchant, magistrate and anti-Quaker proceedings",
    "text": "A Plymouth investor and colonial magistrate, Collier sat on court proceedings involving punishments and restrictions on Quakers.",
    "sources": [
      "colliermerchant",
      "collier1658",
      "collier1658dec"
    ],
    "caution": "Older descent remains conditional."
  },
  {
    "id": "johnkimmigrant",
    "person": "johnkimmigrant",
    "name": "John Kingsley (immigrant)",
    "tags": [
      "Religion & clergy",
      "Letters & testimony",
      "Migration & settlement",
      "Indigenous history & family lore"
    ],
    "title": "A 1636 church covenant and a 1676 appeal for relief",
    "text": "He signed the Dorchester church covenant and later wrote about hunger and suffering during the colonial war; his letter also reflects contemporary colonial attitudes. His 1677 will names Eldad.",
    "sources": [
      "dorchester1636",
      "johnletter1676",
      "johnwill1677"
    ],
    "caution": "Older descent remains conditional."
  },
  {
    "id": "eldad",
    "person": "eldad",
    "name": "Eldad Kingsley",
    "tags": [
      "Religion & clergy",
      "Community service",
      "Family records"
    ],
    "title": "Baptist founding member under colonial religious restrictions",
    "text": "Helped organize the Baptist church at Rehoboth in 1663. In 1667 Prence’s court ordered the group to stop meeting there; the congregation continued at Swansea.",
    "sources": [
      "swanseabaptist",
      "baptist1667",
      "eldadwill1679"
    ],
    "caution": "The order does not say Eldad was personally fined; the older descent remains conditional."
  },
  {
    "id": "rogermowry",
    "person": "rogermowry",
    "name": "Roger Mowry",
    "tags": [
      "Work & enterprise",
      "Migration & settlement",
      "Religion & clergy"
    ],
    "title": "A Salem settler and Providence tavern keeper",
    "text": "Records place Roger and his family in early Salem and later Providence. His land west of Salem was recalled in a 1700 deposition.",
    "sources": [
      "mowry1900",
      "mowrytavern",
      "mowrymigration"
    ],
    "caution": "He died before the Salem witch trials; there is no documented participation. The proposed descent remains conditional."
  },
  {
    "id": "josephworley",
    "person": "josephworley",
    "name": "Joseph A. Worley",
    "tags": [
      "Land & property",
      "Family records"
    ],
    "title": "The signed will that establishes Nannie’s father",
    "text": "Joseph’s 1875 will names Nannie by her married name, Nannie J. Kingsley, and appoints Roswell as one executor.",
    "sources": [
      "josephworleywill",
      "josephworleycodicil",
      "nanniedeath1916"
    ],
    "caution": "His own parents and the possible sister Elizabeth are still unproved."
  },
  {
    "id": "joseph-worley-war-claims",
    "person": "josephworley",
    "name": "Joseph A. Worley",
    "tags": [
      "Letters & testimony",
      "Civic leadership",
      "Work & enterprise"
    ],
    "title": "Postwar federal compensation records",
    "text": "The U.S. Congress authorized $228 for a Joseph Worley of Hamblen County in 1876 under a claims law for military supplies; a later bill for the estate of a deceased Joseph Worley of Hamblen County was referred to the House war claims committee in December 1899. Claim files and testimony may help establish the family and wartime allegiances.",
    "sources": [
      "josephwarclaim1876",
      "josephwarclaim1900",
      "josephclaimlaw",
      "josephclaimsstate"
    ],
    "caution": "Name and county fit the ancestor, but identity, original case records and the 1899 bill’s outcome still need verification. Not proof of military service."
  },
  {
    "id": "janekirkpatrick",
    "person": "janekirkpatrick",
    "name": "Jane Kirkpatrick Brown Worley",
    "tags": [
      "Family records",
      "Land & property"
    ],
    "title": "Two marriages and an identified daughter",
    "text": "The 1823 and 1834 marriage abstracts explain Jane’s surname Brown. The 1850 census and 1916 death certificate identify her in Nannie’s family. An 1841 deed abstract names her as Jacob Kirkpatrick’s daughter.",
    "sources": [
      "janebrown1823",
      "worleybrown1834",
      "nanniedeath1916",
      "jacobdeedabstract"
    ],
    "caution": "The original 1841 deed still needs inspection."
  },
  {
    "id": "hughkirkpatrick",
    "person": "hughkirkpatrick",
    "name": "Hugh Kirkpatrick",
    "tags": [
      "Work & enterprise",
      "Land & property",
      "Religion & clergy"
    ],
    "title": "Tavern application and 1765 land conveyance",
    "text": "The Chester County Archives index independently records a 1732 tavern application. Deed research identifies a 205-acre conveyance to son John in 1765 and a 1766 will.",
    "sources": [
      "kirkpatrictavern1732",
      "kirkdeed1765",
      "kirkwill1768"
    ],
    "caution": "Hugh’s birthplace and earlier ancestry are unknown; descent to Jane remains proposed."
  },
  {
    "id": "franklin-vance",
    "person": "hughkirkpatrick",
    "name": "John Kilpatrick and Rev. Patrick Vance",
    "tags": [
      "Letters & testimony",
      "Religion & clergy",
      "Migration & settlement"
    ],
    "title": "A 1735 religious dispute in Franklin’s pamphlet, corroborated by a 1738 will",
    "text": "Franklin’s pamphlet refers to a letter sent by Irish minister Vance to his brother-in-law J. Kilpatrick in Pennsylvania. The original two-page 1738 will of James Vance names his cousin Hannah, wife of John Kilpatrick of Nottingham, and leaves her a feather bed and blanket. Irish Synod records document the Hemphill controversy; later the Vance family’s Scottish religious training is independently recorded.",
    "sources": [
      "franklin1735",
      "vancewill1738",
      "vancewill1738end",
      "vancesynod1735",
      "kirkjohncollateral",
      "hemphillireland",
      "vancefasti"
    ],
    "caution": "The will confirms Hannah’s marriage and Vance kinship, not that elder John was Hugh’s brother or that Hannah was the minister’s sister. The original 1735 letter and proof of the complete family connection are still missing."
  },
  {
    "id": "johnkirkpatrick",
    "person": "johnkirkpatrick",
    "name": "John Kirkpatrick (often called John Hugh)",
    "tags": [
      "Land & property",
      "Migration & settlement"
    ],
    "title": "Early land deeds from Pennsylvania to Tennessee",
    "text": "Research correlates 1765 and 1769 deeds and a 1797 Bent Creek conveyance to Jacob, James and Wilkins. An 1887 biography claims Scottish immigration, but the deed-based study disputes the claim.",
    "sources": [
      "johnkirkdeeds",
      "hughkirkproof",
      "kirkpatrickgood"
    ],
    "caution": "Still a research lead; do not assign an unverified Scottish birthplace or Revolutionary service."
  },
  {
    "id": "revjohnwhite",
    "person": "revjohnwhite",
    "name": "Rev. John White",
    "tags": [
      "Religion & clergy"
    ],
    "title": "A Baptist minister in the Kirkpatrick family tradition",
    "text": "An 1887 account identifies Isabella’s father as a Baptist minister named John White.",
    "sources": [
      "kirkpatrickgood"
    ],
    "caution": "His exact identity and connection have not been established; multiple people had the same name."
  },
  {
    "id": "nancyhendry",
    "person": "nancyhendry",
    "name": "Nancy (Ann) Hendry Worley",
    "tags": [
      "Family records",
      "Land & property"
    ],
    "title": "A Virginia inheritance followed Nancy to Tennessee",
    "text": "Will abstracts identify Nancy and her daughters Elizabeth and Mary. A 1799 power-of-attorney abstract locates Nancy in Carter County and concerns inherited land.",
    "sources": [
      "hendrywills",
      "carterdeeds"
    ],
    "caution": "The link between Nancy and Joseph A. Worley is unproven."
  },
  {
    "id": "miny1799",
    "person": "johnjosephworley",
    "name": "Miny and Mary Worley",
    "tags": [
      "Slavery & emancipation",
      "Law & crime",
      "Family records"
    ],
    "title": "Miny’s sale in Carter County, 1799",
    "text": "A recorded transaction sells Miny, a girl, for $133.33 to Mary Worley, witnessed by Mary Humphreys and Abraham Henry. Their names resemble the proposed Hendry family network.",
    "sources": [
      "miny1799transcript",
      "miny1799book",
      "hendrywills"
    ],
    "caution": "The purchaser’s identity, the witnesses’ relationships and any connection to John or Joseph remain unproven. No slave ownership is attributed to John by this sale."
  },
  {
    "id": "embree",
    "person": "nancyhendry",
    "name": "Elizabeth Worley Carriger Embree and Elihu Embree",
    "tags": [
      "Slavery & emancipation",
      "Letters & testimony",
      "Work & enterprise",
      "Religion & clergy"
    ],
    "title": "Antislavery publishing and the enslaved people in Embree’s will",
    "text": "Elizabeth Worley married abolitionist and ironmaster Elihu Embree in 1808. His 1820 newspaper campaigned against slavery, yet his January will identifies Nancy and her children as still legally enslaved and directs emancipation and support after a Carriger estate claim is settled. Scholarly research confirms he died with Nancy and her children still enslaved. In the August 31 issue he publicly admitted owning enslaved people and acknowledged an unresolved barrier to legal emancipation. Read his own admission on printed page 80, and search 111 digitized pages.",
    "sources": [
      "embreeadmission1820",
      "embreefull",
      "embree1820cases",
      "carriger1844lead",
      "embreeanb",
      "embreeemancipator",
      "embreewill1820",
      "embreewill1820end",
      "embreenancy"
    ],
    "caution": "Possible collateral family only: whether Elizabeth was Nancy Hendry’s daughter and Joseph’s sister is unproved. Actual manumission and later lives are not yet established. The enslaved Nancy was not Nancy Hendry."
  },
  {
    "id": "embree-nancy",
    "person": "nancyhendry",
    "name": "Nancy, Frank/Francis, William, Abigail, Sophia, Moriah and John",
    "tags": [
      "Slavery & emancipation",
      "Law & crime",
      "Letters & testimony"
    ],
    "title": "The people whose legal freedom was at stake",
    "text": "Nancy and four children appeared in an 1809 deed of trust; five children were named in Elihu Embree’s 1820 will, which made legal freedom dependent on settling an estate claim. Historian Anne G’Fellers Mason found a possible free household headed by Nancy Embree in Sullivan County’s 1830 census. A surname index locates Embree on stamped p. 300; this remains a possible match rather than a confirmed identification. The 2026 Heritage Alliance interview confirms the question remains open.",
    "sources": [
      "embreenancy",
      "embreewill1820",
      "nancy1830index",
      "nancyfreedom2026",
      "embreepaulpapers",
      "nancyarchiveguide"
    ],
    "caution": "Nancy’s later identity, her children’s fates and the legal freedom of each have not been established. Nancy is not Nancy Hendry; relation of the Worley and Embree families remains unproved."
  },
  {
    "id": "embree-jefory-jane",
    "person": "nancyhendry",
    "name": "Jefory and Jane",
    "tags": [
      "Law & crime",
      "Slavery & emancipation",
      "Letters & testimony"
    ],
    "title": "The 1806–1807 cases involving Elihu Embree",
    "text": "Independent county court indexes identify two proceedings involving unlawful beatings: Black apprentice Jefory’s case against Embree, and the state’s case involving Jefory and Jane, a free woman of color. Historian Anne G’Fellers-Mason reports that Embree admitted the beatings.",
    "sources": [
      "embreejeforycourt",
      "embreejeforymason"
    ],
    "caution": "The case index and historian’s report are available; original case papers and disposition have not yet been obtained. Elihu is only a possible collateral relation by marriage."
  },
  {
    "id": "francisworley",
    "person": "francisworley",
    "name": "Francis Worley Jr.",
    "tags": [
      "Law & crime",
      "Land & property",
      "Civic leadership"
    ],
    "title": "Pennsylvania–Maryland border disputes",
    "text": "Accounts name Francis in the disputes over competing colonial land claims in the 1730s, including a protest and contemporary warrant.",
    "sources": [
      "worleyprotest1736",
      "worleywarrant1736",
      "cresapwar"
    ],
    "caution": "Identity, family descent and original probate remain to be verified."
  },
  {
    "id": "georgehendry",
    "person": "georgehendry",
    "name": "George Hendry",
    "tags": [
      "Law & crime",
      "Land & property",
      "Family records"
    ],
    "title": "A disputed deed and confinement in Winchester",
    "text": "George’s published 1782 probate transcription recounts a contested property transaction and imprisonment; it names wife Deborah and daughter Nancy.",
    "sources": [
      "hendrywills",
      "hendrydeed1798"
    ],
    "caution": "Kinship through Joseph is conditional; original probate needs review."
  },
  {
    "id": "deborahborden",
    "person": "deborahborden",
    "name": "Deborah Borden Hendry",
    "tags": [
      "Letters & testimony",
      "Religion & clergy",
      "Family records",
      "Land & property"
    ],
    "title": "A 1750 letter seeking justice over her inheritance",
    "text": "An 1899 publication preserves a passage from Deborah’s 1750 letter urging her brother to settle the estate. Later probate discusses the family conflict, burial ground and bequests. A county history records a 1746 religious-dissent charge.",
    "sources": [
      "bordenletter1750",
      "hendrywills",
      "bordenreligion",
      "bordencasefinding"
    ],
    "caution": "The original letter and religious court record are not yet located. Descent through Joseph is unproved."
  },
  {
    "id": "benborden1675",
    "person": "benborden1675",
    "name": "Benjamin Borden (Virginia land speculator)",
    "tags": [
      "Land & property",
      "Indigenous history & family lore",
      "Civic leadership",
      "Work & enterprise"
    ],
    "title": "An enormous Virginia land grant and a generations-long dispute",
    "text": "A scholarly history documents the 92,100-acre Virginia patent and the recruitment of settlers as Indigenous peoples were displaced. Estate litigation lasted for generations.",
    "sources": [
      "bordenhistorian",
      "bordenland",
      "bordenappeal1829",
      "bordencasefinding"
    ],
    "caution": "Do not attribute slaveholding from his son’s estate or from case indexes alone. The family path through Joseph is provisional."
  },
  {
    "id": "zeruiahwinter",
    "person": "zeruiahwinter",
    "name": "Zeruiah Winter Borden",
    "tags": [
      "Religion & clergy",
      "Law & crime",
      "Family tragedy"
    ],
    "title": "Religious dissent and a reported smallpox death",
    "text": "A published church history reports a 1746 grand-jury presentment for remarks opposing baptism against Zeruiah and two daughters. An 1899 family history reports her death during the 1753 smallpox epidemic.",
    "sources": [
      "bordenreligion",
      "hopewell1746",
      "bordenmortonslavery"
    ],
    "caution": "Original court record and death evidence remain unverified; descent through Joseph is conditional."
  },
  {
    "id": "richardborden",
    "person": "richardborden",
    "name": "Richard Borden",
    "tags": [
      "Civic leadership",
      "Migration & settlement",
      "Land & property"
    ],
    "title": "English yeoman’s son and Rhode Island settler",
    "text": "The published pedigree cites Headcorn parish and marriage entries, colonial surveying and public offices in Rhode Island.",
    "sources": [
      "bordenpedigree"
    ],
    "caution": "The early descent is a research lead, and the original English entries still need review."
  },
  {
    "id": "sarahkemp",
    "person": "sarahkemp",
    "name": "Sarah Kemp (also Camp) Reed",
    "tags": [
      "Family records",
      "Land & property",
      "Migration & settlement"
    ],
    "title": "A newly traced Reed–Kemp family and the Broadmouth Creek deed",
    "text": "A descendant’s archived genealogy names Sarah, Mildred and Elizabeth as Kemp sisters. A 1789 deed abstract names Jacob and Sarah Reed, and a shared genealogy proposes them as Frances Reed’s parents. The 1790 census separately lists Millicent Reed, cautioning against the online combined name Sarah Millicent Camp.",
    "sources": [
      "kempsisters",
      "reed1789deed",
      "reed1790census",
      "kempbroylesgeneanet"
    ],
    "caution": "Parentage, birth/death dates and maiden-name variants remain research leads."
  },
  {
    "id": "kemp-calhoun-tragedy",
    "person": "sarahkemp",
    "name": "The unidentified Calhoun settler family (traditionally called Kemp)",
    "tags": [
      "Indigenous history & family lore",
      "Family tragedy",
      "Slavery & emancipation",
      "Land & property",
      "Letters & testimony"
    ],
    "title": "The family tragedy and its possible connection to Sarah",
    "text": "County histories published in 1923 and 1928 recount a settler family killed near Calhoun, with alternate surnames Kemp, Smith and Callahan. They associate the story with Aaron Broyles and Judge J. P. Reed and identify the Sally Reed cemetery tradition. The reported family enslaved people; a Black child survived. The identity of the victims and their relationship to Sarah are unresolved.",
    "sources": [
      "kemp1923",
      "kemp1928",
      "kempgrave",
      "kempsisters",
      "kempbrownland"
    ],
    "caution": "Retrospective oral history, not a proven family relationship. The accounts are told from the settler perspective and are not independent contemporary evidence."
  },
  {
    "id": "jacobreed-land",
    "person": "jacobreed",
    "name": "Jacob Reed / Reid",
    "tags": [
      "Land & property",
      "Family records"
    ],
    "title": "1790 census and 1789 land transaction",
    "text": "Jacob and Sarah reportedly sold 199 acres on Broadmouth Creek to John Cobb; Jacob and Aaron Broyles appear in the same 1793 estate abstract. The federal census separately names Jacob and Millicent Reed. No people are listed as enslaved in Jacob’s 1790 household.",
    "sources": [
      "reed1789deed",
      "reed1790census"
    ],
    "caution": "Original deed and estate pages need to be inspected; no conclusion about later slaveholding."
  },
  {
    "id": "brock-kemp-pension",
    "person": "sarahkemp",
    "name": "Reuben Brock and Elizabeth Kemp",
    "tags": [
      "Revolutionary patriot",
      "Military service",
      "Family records",
      "Letters & testimony"
    ],
    "title": "The reported brother-in-law’s 1832 Revolutionary War pension",
    "text": "Reuben Brock’s sworn pension application S9285 records his North Carolina origins and military service. A published family genealogy identifies his wife as Elizabeth Kemp; Paget calls Elizabeth Sarah’s sister.",
    "sources": [
      "kempbrockpension",
      "kempbrockfamily",
      "kempsisters"
    ],
    "caution": "Collateral relationship proposed; the pension does not name his wife or establish the Kemp parents."
  },
  {
    "id": "reed-broyles-narrators",
    "person": "aaron",
    "name": "Aaron Broyles and Judge Jacob Pinckney Reed",
    "tags": [
      "Family records",
      "Letters & testimony",
      "Indigenous history & family lore"
    ],
    "title": "Two family-linked narrators and a reported additional child",
    "text": "Vandiver attributes the Kemp version to Aaron via his grandson O. E. Horton, and mentions Judge Reed’s manuscript. Paget identifies Sarah Kemp as the judge’s grandmother. A derivative account of Frost’s 2022 genealogy reports that the judge was Aaron’s son by Frances Reed’s sister Sally; the historian’s original sources need review. The judge’s daughter Emmala left journals about Reconstruction.",
    "sources": [
      "kemp1928",
      "kempsisters",
      "frostreader",
      "frostbroyles2022",
      "emmalauniv"
    ],
    "caution": "Reported paternity is not independently verified. Neither narrator names the actual victims or proves their connection to Sarah."
  }
];
const noteworthyAliases = {
  "Slavery & emancipation": "slavery enslaved slaves slaveholding slaveholder abolition abolitionist emancipation plantation manumission",
  "Religion & clergy": "pastor minister church priest preacher faith religious persecution baptism quaker baptist presbyterian lutheran",
  "Law & crime": "crime criminal murder killing court conviction lawsuit trial imprisonment",
  "Revolutionary patriot": "patriot dar sar revolution american revolutionary militia",
  "Union service": "union federal army civil war",
  "Confederate service": "confederacy confederate csa civil war",
  "Indigenous history & family lore": "native american cherokee indian indigenous flying feather oral history settlement kemp camp calhoun massacre",
  "Medicine & education": "dentist doctor medical school university teacher",
  "Family tragedy": "death loss grief epidemic tragedy",
  "Letters & testimony": "letter letters correspondence journal affidavit petition manuscript testimony",
  "Migration & settlement": "immigration migration travel emigrant settlement",
  "Work & enterprise": "occupation trade profession employment business farmer",
  "Community service": "volunteering civic community service",
  "Land & property": "land deed plantation acreage farm estate",
  "Family records": "will probate genealogy inheritance marriage birth certificate",
  "Military service": "veteran military war soldier captain",
  "Civic leadership": "judge leader governor public office magistrate government",
  "Arts & culture": "music band art culture"
};

// Reed identity checks, December 21, 2026. These are research leads, not new parent links.
Object.assign(sources,{
  reedDeedMNIndex:{title:"Pendleton deed books M and N (1812–1818) — Reed/Reid index",type:"Published deed abstract index · unverified individual entries",url:"https://www.therainwatercollection.com/reference/ref2875.pdf#page=4",description:"A. B. Pruitt’s published index distinguishes Jacob Reed Sr. (entries 1733, 2142, 2255), Jacob Reed Jr. (2106, 2631), and other entries for Jacob (2102, 2213, 2279, 2899, 2981). Entry 2631 also indexes Archibald and Elendor Reed; entry 2106 also indexes Joseph Reed. These are abstract numbers, not original deed pages. The full deeds may distinguish identities or relations. Deeds can be recorded years after execution; the index alone cannot establish a death date or kinship.",person:"jacobreed"},
  reedDeedMNHoldings:{title:"Library holdings — A. B. Pruitt, Abstracts of Deeds, Pendleton District, Books M and N (2007)",type:"Reference book catalog · research target",url:"https://aspen.greenvillelibrary.org/Record/138455",description:"Greenville County Library, Hughes Main Library, South Carolina Collection, call no. SC 929.3757 SC PENDLETON. The original 2007 abstract volume is library-use only. Retrieve abstract entries 1733, 2106, 2142, 2255 and 2631 and identify deed book, page, actual transaction date, parties, witnesses and any dower relinquishment before drawing conclusions.",person:"jacobreed"},
  reedMaineFamily:{title:"Tremont Historical Society genealogy — William Reed of Salem and his son Jacob",type:"Compiled local genealogy · conflicting identity evidence",url:"https://www.tremontmainehistory.us/reed",description:"The genealogy describes William Reed, born about 1730 in Salem, Massachusetts, married Mercy Tuttle in 1749 and settled in Maine; his son Jacob, born 1755, married Sarah Butler and reportedly died at sea in 1802. This appears to be a different family from Jacob and Sarah Reed on Broadmouth Creek, South Carolina. The compiled account needs original vital-record corroboration; William is not attached as Jacob’s father.",person:"jacobreed"},
  reedMaineLetter1778:{title:"Captain William Reed to Colonel Buck, July 30, 1778",type:"Original manuscript · Maine Historical Society · conflicting-identity reference",url:"https://www.mainememory.net/record/155304/image/155326",description:"A surviving letter from Captain William Reed at Naskeag (Brooklin), Maine reports a British attack on his settlement. This historical man's service is documented by the manuscript, but his relationship to the proposed South Carolina Reed line is unproved and appears doubtful. It is included here to help distinguish same-name individuals, not as family correspondence.",person:"jacobreed"},
  reedMaineAncestry:{title:"Ancestry public profile — Ann Read, daughter of Maine Jacob Reed and Sarah Butler",type:"Compiled genealogy · conflicting dates",url:"https://www.ancestry.se/genealogy/records/ann-read-24-122g9jr",description:"This user-tree-derived public profile assigns the Maine Jacob Reed the same reported lifespan, 1750–1801, as other online material assigns the South Carolina Jacob. Shared dates are not proof of shared identity. Compare the different spouses, locations, records and children; do not merge these men without corroboration.",person:"jacobreed"},
  reedMilitiaBeaufort:{title:"Beaufort District militia — Lieutenant Jacob Reed listing",type:"Secondary military roster · identity still unproved",url:"https://www.carolana.com/SC/Revolution/patriot_militia_sc_beaufort_district_regiment.html",description:"A compiled Revolutionary War militia roster lists a lieutenant named Jacob Reed. No evidence yet connects him to Sarah Kemp’s husband on Broadmouth Creek. An identically named soldier, especially in a different district, is not sufficient proof of military service.",person:"jacobreed"},
  reedCharlestonSenator:{title:"Jacob Read (1752–1816) — Congressional biography",type:"Official congressional biography · distinct historical identity",url:"https://history.house.gov/People/Listing/R/READ%2C-Jacob-%28R000092%29/",description:"The Charleston-area attorney Jacob Read served in the Revolutionary War, was imprisoned by the British, represented South Carolina in the Continental Congress and later the U.S. Senate, and died in Charleston in 1816. He should not be treated as the proposed husband of Sarah Kemp merely because of a similar name and age.",person:"jacobreed"}
});
{
 const p=people.find(p=>p.id==='jacobreed');
 p.sources.push('reedDeedMNIndex','reedDeedMNHoldings','reedMaineFamily','reedMaineLetter1778','reedMaineAncestry','reedMilitiaBeaufort','reedCharlestonSenator');
 p.stories.push({title:"Revolutionary service and Salem: separating same-name Reeds",text:"A South Carolina militia roster lists Lieutenant Jacob Reed, but evidence tying him to Sarah’s husband has not been found. Captain William Reed of Salem, Massachusetts, was a Revolutionary participant in Maine; an original 1778 letter survives. The Tremont Historical Society’s compiled genealogy names William’s son Jacob as the husband of Sarah Butler, not Sarah Kemp. Another public tree gives that Maine Jacob the same 1750–1801 dates used for the South Carolina man. This apparent mix-up needs original records, not a merged pedigree. Pendleton deed books M and N distinguish several Jacob Reed references, including Sr. and Jr.; they provide a promising local path forward. No new father or patriot status is asserted.",sources:['reedDeedMNIndex','reedMaineFamily','reedMaineLetter1778','reedMaineAncestry','reedMilitiaBeaufort','reedCharlestonSenator']});
 p.facts.push(['Revolutionary War service','Unverified for this Jacob Reed'],['Proposed Salem father','Not attached; competing Maine identities']);
 journal.unshift({title:"Reed identities: militia service and the Salem connection",text:"A compiled Beaufort militia roster names a Lieutenant Jacob Reed; his identity is not shown to match the Broadmouth Creek husband of Sarah. William Reed of Salem and Maine wrote an original wartime letter in 1778, but a local genealogy gives his son Jacob a different wife, Sarah Butler. The published Pendleton deed books M and N index separately lists Jacob Reed senior, junior and other Reed names. The reported 1750–1801 lifespan is not secure and recorded deed years may differ from execution years.",next:"Retrieve the full deeds indexed by Pruitt, especially 1733, 2106, 2142, 2255 and 2631; inspect estate and land records for Frances’s parentage; compare original Massachusetts/Maine vital records before adding any Salem ancestor. No patriot claim should be assigned until a record identifies the same individual.",link:sources.reedDeedMNIndex.url,label:"Open the 1812–1818 deed index"});
}


 // Cantwell maternal branch — new evidence from the Missouri State Archives, December 21, 2026.
Object.assign(sources,{
  sterlingCantwellDeath:{title:"Sterling P. Cantwell — Missouri death certificate (1966)",type:"Original record · inspected death certificate",url:"https://www.sos.mo.gov/images/archives/deathcerts/1966/1966_00049343.PDF",description:"State file 66-0049343. Death December 21, 1966, Springfield, Greene County, Missouri; residence near Miller in Lawrence County; birth in Boone County, Arkansas, recorded as February 15, 1885 (stated age 80 does not exactly agree with the written year). Father Christopher Cantwell, mother Martha Smith; retired farmer and merchant, widowed, burial Round Grove Cemetery near Miller. The identical mother's maiden name and compatible father's first name and initials in Rosa Nell's 1971 certificate strongly support sibling kinship. No parentage of Christopher or Martha is established.",person:"rosa"},
  sterlingCantwellCensus1940:{title:"1940 census index — Sterling P. Cantwell, Green Township",type:"Census index · original schedule not yet inspected",url:"https://ldsgenealogy.com/MO/1940-Census-Green-in-Lawrence-County-MO.htm",description:"Sterling P. Cantwell appears in the 1940 federal census index for Green Township, Lawrence County, Missouri, with an estimated birth year of 1884. Other Cantwell names are indexed in the same township; inspect the actual household schedule before identifying spouses or children.",person:"rosa"},
  cantwellArkBirths:{title:"Boone County delayed birth record transcriptions — possible Christopher Columbus Cantwell",type:"Published transcription · identity research lead",url:"https://genealogytrails.com/ark/boone/delayedbirths.html",description:"Delayed certificates 3880 and 3887 for Martin Davis (1906) and Wilma Carolina (1909) Cantwell identify their father as Christopher Columbus Cantwell, born in Tennessee, and mother as Nancy Adline Martin. Sterling's own death certificate points to Boone County, Arkansas. The full name and locality are promising, but there is not yet a record connecting this couple to Rosa Nell's or Sterling's family. Do not attach the candidate's birth, death, spouses, children, or parents to our ancestor without marriage, census, probate or other evidence.",person:"cantwell"},
  cantwellOklahomaCandidate:{title:"Greenlawn Cemetery, McIntosh County, Oklahoma — Christopher Columbus Cantwell",type:"Cemetery transcription · identity research lead",url:"https://www.okcemeteries.net/mcintosh/greenlawn/greenlawna-d.htm",description:"Lists Christopher Columbus Cantwell (December 1851–1920), husband of Nancy Adeline Martin (1868–1935). Their names correspond to the Boone County delayed birth transcriptions. Whether this is Rosa Nell's father remains unproved; dates and earlier marriage history are research targets, not additions to the tree.",person:"cantwell"},
  cantwellBooneMarriage:{title:"Boone County, Arkansas — county marriage record guides",type:"Archive research lead · partial volunteer transcriptions",url:"https://www.argenweb.net/boone/vitals/marriage.htm",description:"Boone County marriage indexes and partial transcriptions provide a starting point for a Cantwell–Smith marriage search. The available 1867–1877 and 1880–1886 pages inspected did not reveal the surname Cantwell; many listings are incomplete. Search original book indexes and neighboring counties.",person:"marthasmith"},
  cantwellPre1910Search:{title:"Missouri pre-1910 birth and death indexes — Cantwell search",type:"Negative search · partial official index",url:"https://s1.sos.mo.gov/records/archives/ArchivesMVC/birthdeath/",description:"Statewide surname search returned 25 birth and 14 death entries, none unambiguously matching Rosa Nell, Sterling, or their parents. This database is incomplete and an absent entry cannot exclude a Missouri birth or death.",person:"rosa"}
});
{
 const rosa=people.find(p=>p.id==='rosa'), cc=people.find(p=>p.id==='cantwell'), martha=people.find(p=>p.id==='marthasmith');
 rosa.bio += " Her death certificate records a Christmas Day birth in Missouri and residence in La Russell as a widowed housewife. A second death certificate, for Sterling P. Cantwell, names Christopher Cantwell and Martha Smith as parents. This strongly suggests Sterling was her brother and provides a likely expansion of her father's first initial. Sterling was born in Boone County, Arkansas, giving this branch a geographic lead.";
 rosa.facts.push(["Possible brother","Sterling P. Cantwell (c. 1885–1966); strongly supported by matching parental names"],["Birth","December 25, 1884 · Missouri"],["Death","September 10, 1971 · La Russell, Jasper County, Missouri"],["Occupation","Housewife (1971 death certificate)"]);
 rosa.sources.push('sterlingCantwellDeath','sterlingCantwellCensus1940','cantwellPre1910Search');
 rosa.stories ||= [];
 rosa.stories.push({title:"The Cantwell–Smith branch: a second certificate points to Arkansas",text:"Sterling P. Cantwell's 1966 death certificate names Christopher Cantwell and Martha Smith, matching the mother and compatible father recorded for Rosa Nell. Sterling was born in Boone County, Arkansas, lived near Miller, and was a retired farmer and merchant. This is strong sibling evidence, though a shared childhood census or parents' marriage record is still needed. Rosa Nell’s son Robert Sterling Kingsley may have been named for this likely uncle; no record explains his name.",sources:['sterlingCantwellDeath','rosa','sterlingCantwellCensus1940']});
 cc.name="C. C. (probably Christopher) Cantwell";
 cc.bio="Rosa Nell Cantwell’s father is identified as C. C. Cantwell in her 1971 death certificate. Sterling P. Cantwell’s 1966 death certificate gives the same mother, Martha Smith, and names Christopher Cantwell as father. Christopher is therefore a strongly supported expansion of the first initial. A Christopher Columbus Cantwell documented in Boone County delayed birth records and the Oklahoma cemetery transcript is a promising but unverified identification. Do not merge without linkage evidence.";
 cc.facts.push(["First given name","Probably Christopher, from Sterling's original death certificate"],["Candidate for full name","Christopher Columbus Cantwell — unproved identity"],["Research area","Boone County, Arkansas"]);
 cc.sources.push('sterlingCantwellDeath','cantwellArkBirths','cantwellOklahomaCandidate','cantwellBooneMarriage');
 martha.bio="Known as Martha Smith through both Rosa Nell's and Sterling P. Cantwell's original death certificates. The two independent late-life records agree on her maiden name. Her birth, marriage, death, parents and place of origin are not yet verified. Sterling's reported Arkansas birth makes Boone County and adjacent border counties important research areas.";
 martha.sources.push('sterlingCantwellDeath','cantwellBooneMarriage');
 journal.unshift({title:"Cantwell–Smith branch: Sterling's death certificate opens an Arkansas lead",text:"Missouri State Archives father-name search returned Sterling P. Cantwell (1966) alongside Rosa Nell Kingsley (1971). The inspected 1966 certificate names Christopher Cantwell and Martha Smith, records a Boone County, Arkansas birth, and identifies Sterling as a retired farmer and merchant in the Miller area. This strongly supports sibling kinship and Christopher as C. C.'s first name. A possible Christopher Columbus Cantwell in Boone County and later Oklahoma, married to Nancy Adline Martin, is not proven to be this father. Another Missouri result names Christian Columbus Cantwell and Emily Brown as parents of James Conrad Cantwell. That different mother's name needs investigation rather than automatic merger.",next:"Find the childhood households of Rosa Nell and Sterling in the 1900 census (and variants of Cantwell); locate Christopher's marriage to Martha Smith, investigate the Arkansas and Missouri border counties, and establish whether other same-initial Cantwells with different spouses are distinct men or a remarriage. Locate Martha's parents via marriage, probate and census evidence.",link:sources.sterlingCantwellDeath.url,label:"Read Sterling’s 1966 death certificate"});
}


 // Cantwell family identity investigation — additional original records, December 21, 2026.
Object.assign(sources,{
  jamesCantwellDeath:{title:"James Conrad Cantwell — Missouri death certificate (1973)",type:"Original record · inspected death certificate",url:"https://www.sos.mo.gov/images/archives/deathcerts/1973/1973_00008895.PDF",description:"Born July 28, 1894, Arkansas; died April 22, 1973, Springfield, Greene County, Missouri. A retired machinery dealer living in Miller, he was buried at Round Grove Cemetery, as was Sterling P. Cantwell. The informant was Hattie Cantwell. Father is typed as Christian Columbus Cantwell and mother as Emily Brown. The name Christian is transcribed as written; whether it refers to Christopher Columbus Cantwell is not established.",person:"cantwell"},
  hattieTyeDeath:{title:"Hattie Delona Tye — Missouri death certificate (1960)",type:"Original record · inspected death certificate",url:"https://www.sos.mo.gov/images/archives/deathcerts/1960/1960_00042634.PDF",description:"Born January 31, 1893, Harrison, Arkansas; died December 8, 1960, Odessa, Lafayette County, Missouri. Widow of Pal Tye, housewife, buried at Mount Tabor Cemetery. Father C. C. Cantwell; mother Emily Brown. These parental names strongly support a sibling relationship with James Conrad Cantwell but do not establish half-sibling relationships with Rosa or Sterling.",person:"cantwell"},
  emilyCantwellGrave:{title:"Emily A. Cantwell — Carrollton Cemetery transcription (1982)",type:"Published gravestone transcription · Arkansas Genealogical Society",url:"https://argensoc.org/wp-content/uploads/afh/AFH201Mar1982.pdf#page=20",description:"Arkansas Family Historian, vol. 20, no. 1 (March 1982), p. 14, transcribed by Elizabeth M. Isaacks. Emily A. Cantwell is recorded as wife of C. C. Cantwell, born July 7, 1869, died January 4, 1899. The original marker has not yet been examined. The name, dates and husband's initials support the possibility that she was the Emily Brown named in the two death certificates.",person:"cantwell"},
  jamesCantwellVeterans:{title:"Lawrence County World War I veterans charter, January 5, 1959",type:"Archival document · Lawrence County Historical Society",url:"https://mail.missourioverthere.org/explore/collections/lawrence-county-historical-society-world-war-i-collection/lawrence-county-veterans-january-5-1959/",description:"James Conrad Cantwell appears on this roster. It is a lead to his military history, not definitive evidence of branch, unit or dates of service; his relationship to Rosa remains unproved.",person:"cantwell"},
  cantwellBooneLibrary:{title:"Boone County Library — genealogy department",type:"Research collection · census, marriage and local history records",url:"https://boonecountylibrary.org/genealogy",description:"Local holdings include genealogical and historical records relevant to the Harrison area. Seek original marriage indexes and census schedules documenting the Cantwell, Smith, Brown and Martin households.",person:"marthasmith"}
});
{
 const rosa=people.find(p=>p.id==='rosa'), cc=people.find(p=>p.id==='cantwell'), martha=people.find(p=>p.id==='marthasmith');
 const ids=['jamesCantwellDeath','hattieTyeDeath','emilyCantwellGrave','cantwellArkBirths','cantwellOklahomaCandidate'];
 cc.sources.push('jamesCantwellDeath','hattieTyeDeath','emilyCantwellGrave','jamesCantwellVeterans','cantwellBooneLibrary');
 cc.stories ||= [];
 cc.stories.push({title:"Could three marriages explain the Cantwell records?",text:"Two original Missouri death certificates identify Emily Brown as the mother of Hattie Delona Tye (born in Harrison in 1893) and James Conrad Cantwell (born in Arkansas in 1894; his father is written as Christian Columbus Cantwell). James and Sterling P. Cantwell were both buried at Round Grove Cemetery in Lawrence County, Missouri. An Arkansas cemetery transcription identifies Emily A. Cantwell, wife of C. C. Cantwell, as dying in 1899 at age 29. Later Boone County birth transcriptions identify Christopher Columbus Cantwell and Nancy Adline Martin as parents of children born in 1906 and 1909. These records suggest a working hypothesis of successive marriages to Martha Smith, Emily Brown and Nancy Martin, but census and marriage records must establish that the father in each set was the same man. No speculative spouses or half-siblings have been attached as established relatives.",sources:ids});
 cc.facts.push(["Possible marriage sequence","Martha Smith → Emily Brown → Nancy Martin (working hypothesis, not proved)"]);
 rosa.sources.push('jamesCantwellDeath','hattieTyeDeath','emilyCantwellGrave');
 rosa.stories.push({title:"Possible younger half-siblings in Arkansas and Missouri",text:"Hattie Delona Tye and James Conrad Cantwell are supported as siblings by their death certificates. Both name Emily Brown as mother and C. C. / Christian Columbus Cantwell as father. James's burial at Round Grove Cemetery matches that of Rosa's probable brother Sterling. Whether these two were Rosa and Sterling's half-siblings depends on proving the identity of their father.",sources:['jamesCantwellDeath','hattieTyeDeath','emilyCantwellGrave','sterlingCantwellDeath']});
 martha.sources.push('cantwellBooneLibrary');
 martha.stories ||= [];
 martha.stories.push({title:"Martha Smith remains the direct maternal research target",text:"Rosa and Sterling's death certificates agree on Martha Smith. The later records naming Emily Brown and Nancy Martin may indicate remarriages, not alternative mothers for Rosa. Martha's own identity and parents have not yet been established; search original marriage registers, the 1880 and 1900 census schedules, cemetery registers and probate records in Boone County and neighboring counties.",sources:['sterlingCantwellDeath','cantwellBooneMarriage','cantwellBooneLibrary']});
 journal.unshift({title:"Cantwell branch: two more death certificates and a possible sequence of marriages",text:"Original death certificates for Hattie Delona Tye (1960) and James Conrad Cantwell (1973) name Emily Brown and the same or compatible father initials. James and Sterling share a burial ground near Miller. An independent cemetery transcription records Emily A. Cantwell, wife of C. C., dying on January 4, 1899. Combined with earlier Martha Smith certificates and later Nancy Martin children's delayed birth records, this raises the possibility of three marriages. Christian versus Christopher is an unresolved name discrepancy. The hypothesis is documented but no additional parent, spouse, or sibling links are asserted.",next:"Find original marriage and census records connecting or separating the three households; confirm Emily's maiden name and burial; locate Martha Smith's origins and the earlier Cantwell family in Tennessee.",link:sources.emilyCantwellGrave.url,label:"Read the 1982 cemetery transcription"});
}
