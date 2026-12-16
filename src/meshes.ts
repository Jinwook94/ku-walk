import { plantPlazaEdges } from './ku-plaza-garden'
import { plazaSaplings } from './ku-plaza-garden-layout'
import { westTrees } from './ku-gate-west-layout'
import {cjDivider,cjPoint,cjLeft,cjRight} from './anam-cj-layout'
import {neighbourStyle,neighbourWall} from './anam-neighbours'
import {polarisRow,w as polarisWidth,l as polarisDepth} from './chamsari-polaris-layout'
import {pubRow,w as pubWidth,l as pubDepth} from './chamsari-yeokjeon-layout'
import {yardRow,span as yardWidth,depth as yardDepth} from './chamsari-yard24-layout'
import {insaengRow,w as width24,l as depth24} from './chamsari-insaeng-layout'
import {moiritaRow,w as width20,l as depth20} from './chamsari-moirita-layout'
import {indiyaRow,w as indiyaWidth,l as indiyaDepth} from './chamsari-indiya-layout'
import {palosRow,w as palosWidth,l as palosDepth} from './chamsari-palos-layout'
import {baguetteRow,w as bakeryWidth,l as bakeryDepth} from './chamsari-baguette-layout'
import {ttoryeotRow,w as ttoryeotWidth,l as ttoryeotDepth} from './chamsari-ttoryeot-layout'
import {cherryRow,cut as cherryCut,l as cherryDepth,w as cherryWidth,core as cherryCore} from './chamsari-cherry-layout'
import {hubRow,width as hubWidth,depth as hubDepth} from './chamsari-hub-layout'
import {pochaRow} from './chamsari-pocha-layout'
import {point86} from './chamsari-86-layout'
import {row81} from './chamsari-81-layout'
import {butcherRow,cut as butcherBevel,width as butcherWidth,depth as butcherDepth} from './chamsari-butcher-layout'
import {salmonRow} from './chamsari-26-55-layout'
import {row49} from './chamsari-49-layout'
import {woonRow} from './chamsari-woon-layout'
import {octRow,bevelRow} from './chamsari-octopus-layout'
import {hotRow} from './chamsari-hoyeon-layout'
import {curryRow} from './chamsari-curry-layout'
import {row45} from './chamsari-45-layout'
import {baskinRow,width as width31,depth as depth31} from './chamsari-baskin-layout'
import {ediyaRow,width as width35,depth as depth35} from './chamsari-ediya-layout'
import {frankRow,width as width37,depth as depth37} from './chamsari-frank-layout'
import {isaacRow} from './chamsari-isaac-layout'
import {row47} from './chamsari-47-layout'
import {row51} from './chamsari-51-layout'
import {sevenFrame} from './chamsari-seven-layout'
import {monthlyFrame} from './chamsari-monthliv-layout'
import {langFrame} from './chamsari-lang-layout'
import {samsung} from './chamsari-samsung-layout'
import {coffeeFrame,coffeeDiagonal,diagWidth} from './chamsari-coffee-layout'
import {rampFrame,center as rampCenter,half as rampHalf,entry as rampEntry} from './chamsari-ramp49-layout'
import {yeopsariPaving} from './chamsari-paving'
import {exitPaving,exitCrossing} from './chamsari-mouth-layout'
import {center} from './chamsari-center-layout'
import {fiveFrame} from './chamsari-five-layout'
import {bonCut} from './chamsari-90-layout'
import {artbox} from './chamsari-artbox-layout'
import {pub} from './chamsari-corner-layout'
import {shabu} from './gaeunsa-manbok-layout'
import {sangun} from './gaeunsa-sangun-layout'
import {garden,shadeTrees} from './gaeunsa-daeheung-layout'
import {row162} from './ku-anam162-layout'
import {suite} from './gaeunsa-wonyoung-layout'
import {suhwoo} from './ku-anam160-layout'
import { drawExitThree } from './ku-anam-exit3'
import { exitThree } from './ku-anam-exit3-layout'
import { drawJegiIsland } from './ku-jegi-island'
import { exitSixLabel } from './ku-exit-six-layout'
import { mkName } from './ku-mk-layout'
import { ranges as stationRoadRanges } from './ku-anam-station-road-layout'
import { replacesCourtRoad } from './ku-posco-court-layout'
import { drawPoscoCourt } from './ku-posco-court'
import { drawTigerBend } from './ku-political-gate-walk'
import { internationalWalk,internationalCorner,internationalAsphalt } from './ku-international-walk'
import { internationalFront } from './ku-international-front'
import { humanitiesMesh } from './ku-humanities'
import { humanitiesMapName } from './ku-humanities-layout'
import { tigerPlazaMesh } from './ku-tiger-plaza'
import { tigerPlazaName } from './ku-tiger-plaza-layout'
import {replaces27Frontage,rooms27} from './ku-27-layout'
import { replacesLaneDash } from './ku-pedestrian-lane-layout'
import { atrium } from './ku-lyceum-atrium-layout'
import { drawLyceumAtrium } from './ku-lyceum-atrium'
import { todamOpenings } from './ku-todam-layout'
import { jeongMesh } from './ku-jeonggadon'
import { jeongName,jeongOpening } from './ku-jeonggadon-layout'
import { bohemianMesh } from './ku-bohemian'
import { bohemianName,bohemianOpening } from './ku-bohemian-layout'
import { drawLoungeGlazing } from './ku-posco-lounge'
import { linkPortal } from './ku-lyceum-lobby'
import { drawCentennialDrive } from './ku-centennial-drive'
import { drawEastVerge } from './ku-plaza-east'
import { eastVergeTrees } from './ku-plaza-east-layout'
import { campusLocal, campusWorld } from './ku-campus-layout'
import { drawPoscoStreet } from './ku-posco-street'
import { row138Frame } from './ku-anam138-layout'
import { kebyFrame,kebyWidth } from './ku-keby-layout'
import { stationUnits,northFrame,gateRowBuildings,printLaneFrame,width as gateRowWidth,rowEnd as printLaneEnd } from './ku-gate-row-layout'
import { drawGoryeodae103 } from './ku-goryeodae-103'
import { fromzeroOpening, goryeodae103Name } from './ku-goryeodae-103-layout'
import { drawLibraryWestCourt, libraryWestWall } from './ku-library-west'
import { libraryWestFace, libraryWestPoint } from './ku-library-west-layout'
import { asiaticWall, drawAsiaticApproach, drawAsiaticLobby } from './ku-asiatic'
import { asiaticName, asiaticPoint } from './ku-asiatic-layout'
import { drawLawStreet } from './ku-law-road'
import { lawStreetPoint, lawStreetRibbonCut } from './ku-law-road-layout'
import { drawGoryeodae101 } from './ku-goryeodae-101'
import { goryeodae101Name } from './ku-goryeodae-101-layout'
import { drawJuniper, paintJuniperSidewalk } from './ku-juniper'
import { alphaTerrainOpening, juniperName } from './ku-juniper-layout'
import { drawRearSix, drawRearSixParking } from './ku-rear-six'
import { rearSixName, rearSixOpenings } from './ku-rear-six-layout'
import { drawJayuMaru } from './ku-jayu-maru'
import { jayuDatum, jayuPoint, jayuTop, jayuTrees } from './ku-jayu-maru-layout'
import { drawFutureRail } from './ku-future-bikes'
import { drawKuFutureForecourt } from './ku-future-front'
import { futureSunkenCuts, futureSunkenFrame, futurePlazaFloor, futurePlazaPoint, futureRoofHeight, futureRoofTrees, kuFutureDoorCenter, kuFutureFrontPoint, kuFutureTrees } from './ku-future-front-layout'
import { kuMarniStreet, kuMarniWall, kuMarniSigns } from './ku-marni'
import { marniBuilding, marniOpening, marniPoint, marniPole } from './ku-marni-layout'
import { kuMammothWall, kuMammothSigns } from './ku-mammoth'
import { mammothBuilding, mammothOpening, mammothPoint } from './ku-mammoth-layout'
import { kuDarlingWall, kuDarlingWalkway, kuDarlingSigns } from './ku-darling'
import { darlingName, darlingOpening, darlingPoint, darlingStreetPole, darlingWidth } from './ku-darling-layout'
import { kuPrintHouseWall, kuPrintWalkway, kuPrintSigns } from './ku-print-house'
import { sobaMesh } from './ku-soba'
import { sobaName, sobaOpenings } from './ku-soba-layout'
import { printHouseName, printOpenings, printPoint } from './ku-print-house-layout'
import { drawKuTigerCourt } from './ku-tiger-court'
import { tigerCenter, tigerOpening, tigerPlanting } from './ku-tiger-layout'
import { drawExitOneApproach, drawExitOneStreetFixtures } from './ku-exit-one-approach'
import { drawCjLobby } from './ku-cj-lobby'
import { drawCrimsonDining } from './ku-crimson-dining'
import { crimsonTerrainOpening } from './ku-crimson-dining-layout'
import { drawAlumniForecourt, drawAlumniHall } from './ku-alumni-hall'
import { alumniFloorOpening, alumniParkingTrees, alumniPoint, kuAlumniHall } from './ku-alumni-hall-layout'
import { drawGraduateLibrary, graduateLibraryPaving } from './ku-graduate-library'
import { graduateLibraryName, graduateLibraryPlanting, graduateLibraryPoint } from './ku-graduate-library-layout'
import { drawPoliticalTerrace } from './ku-political-terrace'
import { politicalTerraceOpening, politicalTerraceTrees } from './ku-political-terrace-layout'
import { drawPoliticalParking } from './ku-political-parking'
import { politicalParkingOpening, politicalParkingPoint, politicalParkingTrees } from './ku-political-parking-layout'
import { politicalGateShopMesh } from './ku-political-gate-shops'
import { elimName, politicalFlowerName, politicalGachaName } from './ku-political-gate-shops-layout'
import { drawHaesong } from './ku-haesong'
import { haesongCuts, kuHaesongLibrary } from './ku-haesong-layout'
import { studentUnionEndPaving, studentUnionPenthouse } from './ku-student-union-end'
import { studentUnionRoofRise } from './ku-student-union-end-layout'
import { dakjangStreetFurniture, dakjangStreetPaving } from './ku-dakjang-street'
import { newLawStairOpening, newLawStairPines, newLawStairPoint, newLawStairShrubs } from './ku-new-law-stairs-layout'
import { drawNewLawStairs } from './ku-new-law-stairs'
import { dakjangBackTrees, dakjangExitOpening, dakjangPlaneFallback, dakjangPoint } from './ku-dakjang-layout'
import { dakjangFixtures, dakjangPaving } from './ku-dakjang'
import { anamSign, asiaticSignIndex, cjLobbySignIndex, dakjangSignIndex, lawRoadSignIndex, libraryLobbySignIndex, libraryParkingSignIndex, libraryReadingSignIndex, librarySecondSignIndex, oldLawSignIndex } from './anam-signs'
import { paintPoliticalLaneSidewalk, politicalLaneFrontage } from './ku-political-lane-frontages'
import { politicalCuName } from './ku-political-lane-layout'
import { centennialPaving } from './ku-centennial'
import { fountainBounds } from './ku-plaza-fountain-layout'
import { lawnBounds, lawnToe, lawnCrest } from './ku-main-hall-lawn-layout'
import { centennialGradeBounds, centennialOpenings, centennialTrees } from './ku-centennial-layout'
import { isPoliticalLaneCrossing } from './ku-political-crossing'
import { drawPoliticalGate } from './ku-political-gate'
import { politicalGatePoint, politicalGateTrees, gateHedge, tigerShade, uphillTrees, uphillPoint, uphillBeds, uphillEdge } from './ku-political-gate-layout'
import { exitOneApproachTrees, exitOneInclineOpening, exitOneTerraceOpening } from './ku-exit-one-approach-layout'
import { woodangFoyerMesh } from './ku-woodang-foyer'
import { woodangLobbyTerrainOpenings } from './ku-media-lobby-layout'
import { jongamCornerBuilding, jongamCornerSidewalk } from './ku-jongam-corner'
import { jongamCornerStore } from './ku-jongam-corner-layout'
import { hanaGsOpenings } from './ku-hana-gs-layout'
import { hanaPlazaPoint } from './ku-hana-plaza-layout'
import { gaeunsaBakeryLaneGround } from './anam-gaeunsa-bakery-lane'
import { gaeunsaCafeJOverhang, gaeunsaShopFacade, gaeunsaShopStreet, isGaeunsaShopStreet, isGaeunsaShopFrontage, iseStairHeadRise } from './anam-gaeunsa-shops'
import { stationOpticalUpper, stationOpticalUpperRise } from './anam-station-corner'
import { gosanjaShopsMesh, gosanjaShopSidewalk } from './ku-gosanja-shops'
import { gosanjaPoint, isGosanjaShops } from './ku-gosanja-shops-layout'
import { hanaPlazaMesh } from './ku-hana-plaza'
import { hanaPlazaName } from './ku-hana-plaza-layout'
import { kuJongamCoffeeInterior, kuJongamCoffeeStreet, kuJongamCoffeeWall } from './ku-jongam-coffee'
import { kuJongamCoffee, kuJongamCoffeeDoor } from './ku-jongam-coffee-layout'
import { drawLibraryWalk } from './ku-library-walk'
import { drawLibraryAccessibleParking } from './ku-library-parking'
import { drawLibraryBikeCourt } from './ku-library-bike-court'
import { bugaksanWallSections, bugaksanWallTerrainBounds } from './ku-bugaksan-wall-layout'
import { drawBugaksanWall } from './ku-bugaksan-wall'
import { drawSeyeongEnd, drawSeyeongStreet, seyeongBrick, seyeongBrickBond, seyeongRoadWall } from './ku-seyeong'
import { isSeyeongArtVille, seyeongEnd, seyeongRoofBearing, seyeongRoofRise } from './ku-seyeong-layout'
import { libraryBikeCourtTrees } from './ku-library-bike-layout'
import { drawOldLawEntry, kuOldLawApproach, kuOldLawWall } from './ku-old-law'
import { kuOldLawName, kuOldLawPines, kuOldLawPoint } from './ku-old-law-layout'
import { piVilleApproach, piVilleMesh } from './ku-piville'
import { piVilleName } from './ku-piville-layout'
import { kuLawCafeForecourt, kuLawCafeInterior } from './ku-law-cafe'
import { kuLawCafeFront, kuLawCafePoint } from './ku-law-cafe-layout'
import { kuMediaEntryApproach } from './ku-media-entry'
import { drawSevenSeongbuk, drawSevenSeongbukPaving } from './ku-seven-seongbuk'
import { sevenSeongbukAddress, sevenSeongbukPoint } from './ku-seven-seongbuk-layout'
import { drawBukaksan29Junction } from './ku-bukaksan-29-crossing'
import { bukaksan29Junction } from './ku-bukaksan-29-crossing-layout'
import { drawBukaksan2914, drawBukaksan2914Street } from './ku-bukaksan-29-14'
import { bukaksan2914Address, bukaksan2914Point } from './ku-bukaksan-29-14-layout'
import { drawMihak, drawMihakStreet } from './ku-mihak'
import { mihakAddress, mihakPoint } from './ku-mihak-layout'
import { drawGodaeDining, drawGodaeDiningPaving } from './ku-godae-dining'
import { godaeDiningAddress, godaeDiningPoint } from './ku-godae-dining-layout'
import { drawSungryeApproach } from './ku-sungrye-approach'
import { drawSungryeStop } from './ku-sungrye-stop'
import { sungryeStopAnchor } from './ku-sungrye-stop-layout'
import { drawKamtForecourt, drawKamtHall } from './ku-kamt-hall'
import { kamtName, kamtPoint } from './ku-kamt-hall-layout'
import { drawTStation } from './ku-seongbuk-tstation'
import { tStationName } from './ku-seongbuk-tstation-layout'
import { drawJongam45, drawJongam45Annex } from './ku-jongam45'
import { isJongam45Crossing, jongam45AnnexName, jongam45Name } from './ku-jongam45-layout'
import { drawSeongbukYouth, drawYouthAlley } from './ku-seongbuk-youth'
import { youthName, youthPoint } from './ku-seongbuk-youth-layout'
import { drawDongbukWorksite } from './ku-dongbuk-worksite'
import { drawJongam39, drawJongam39Street } from './ku-jongam39'
import { jongam39Address, jongam39Point } from './ku-jongam39-layout'
import { drawAllerman, drawAllermanPaving } from './ku-allerman'
import { allermanAddress, allermanPoint } from './ku-allerman-layout'
import { drawKbJongam } from './ku-kb-jongam'
import { kbJongamName } from './ku-kb-jongam-layout'
import { drawYuseung, drawYuseungPaving } from './ku-yuseung'
import { yuseungName, yuseungPoint } from './ku-yuseung-layout'
import { drawWonhwa, drawWonhwaPaving } from './ku-wonhwa'
import { wonhwaName, wonhwaPoint } from './ku-wonhwa-layout'
import { drawJongamVilla, drawJongamVillaPaving } from './ku-jongam-villas'
import { jongamVillas, villaPoint } from './ku-jongam-villas-layout'
import { drawJungang13, drawJungang13Paving } from './ku-jungang13'
import { achimBasementCut, jungang13Name, jungang13Point } from './ku-jungang13-layout'
import { drawHomeN, drawHomeNPaving } from './ku-home-n'
import { homeNName, homeNPlanterTree, homeNPoint } from './ku-home-n-layout'
import { drawGaeunsanJunction } from './ku-gaeunsan-junction'
import { gaeunsanJunction } from './ku-gaeunsan-junction-layout'
import { drawBukaksan31Junction } from './ku-bukaksan-31-crossing'
import { bukaksan31Junction } from './ku-bukaksan-31-crossing-layout'
import { drawNakwonBuilding, drawNakwonPaving } from './ku-tlj-jongam'
import { nakwonAddress, nakwonPlanterTrees, nakwonPoint } from './ku-tlj-jongam-layout'
import { drawArttiPaving, drawCafeArtti } from './ku-cafe-artti'
import { arttiAddress, arttiPoint } from './ku-cafe-artti-layout'
import { drawHongppao, drawHongppaoRoadPaint } from './ku-hongppao'
import { hongppaoAddress, hongppaoRoadPaintPoint } from './ku-hongppao-layout'
import { drawHairAndGun } from './ku-dolchae-salon'
import { drawPacemShop } from './ku-pacem'
import { pacemFrontFrame, dolchaeIiTerrainCuts } from './ku-dolchae-ii-layout'
import { drawDolchaeStore, drawJongamShopPaving, jongamShopExterior } from './ku-jongam-shopfronts'
import { dolchaeHeight, dolchaePoint, jongamShopBuilding } from './ku-jongam-shopfronts-layout'
import { drawJongamJunction, jongamJunctionHomeWall } from './ku-jongam-junction'
import { jongamJunctionBrickHouse, jongamJunctionPlantings } from './ku-jongam-junction-layout'
import { drawJongamAlley, jongamAlleyHomeWall, jongamAlleyRoof } from './ku-jongam-alley'
import { jongamAlleyHome, jongamAlleyTrees, jongamAlleyWallPoint, jongamRedBrickHeight } from './ku-jongam-alley-layout'
import { drawBukaksanDescent } from './ku-bukaksan-descent'
import { bukaksanHedge, bukaksanPlantings, bukaksanPoint } from './ku-bukaksan-descent-layout'
import { lawApproachTrees } from './ku-law-approach-layout'
import { garageOpening } from './ku-law-garage-layout'
import { drawLawGarage } from './ku-law-garage'
import { drawLawApproach } from './ku-law-approach'
import { drawKuLawRearGate } from './ku-law-rear-gate'
import { lawGateSurveyReplaced, kuLawGatePoint, kuLawGateRoadsideTrees, kuLawGateTrees } from './ku-law-rear-gate-layout'
import { isJjokkiConnector, jjokkiCornerGround } from './anam-jjokki-corner'
import { isYeopsariFrontage, yeopsariFrontage, yeopsariJunction, yeopsariStreet } from './anam-yeopsari-frontages'
import { kuMemorialApproach, kuMemorialHallMesh } from './ku-memorial-hall'
import { kuMemorialPavingCuts, kuMemorialHallName, kuMemorialPoint, kuMemorialTrees } from './ku-memorial-hall-layout'
import { gosanjaSignIndex, jongamCornerSignIndex, kuLanguageSignIndex, kuLawCafeSignIndex, kuJongamCoffeeSignIndex } from './anam-signs'
import { kuLanguageApproachTrees, kuLanguageCrosswalk, kuLanguageParkingCuts } from './ku-language-center-access'
import { ridgeStreet } from './anam-ridge'
import { laneTrees } from './gaeunsa-utilities-layout'
import { ridgeTrees } from './anam-ridge-layout'
import { gymEntry } from './anam-gym-entry'
import { hwajeongDriveway } from './anam-gym-driveway'
import { hillPaving,hillFixtures,hillTrees } from './anam-hill'
import { dormApproachBuilding, dormApproachFixtures, dormApproachGround } from './anam-dorm-approach'
import { dormCornerHouse, dormGateCenter, dormGuardhouse, dormWoodland, isDormStairSegment } from './anam-dorm-approach-layout'
import { kuCinemaPines } from './ku-media-hall-layout'
import { kuCinemaApproach, kuMediaHallMesh } from './ku-media-hall'
import { kuMediaHallName } from './ku-media-hall-layout'
import { anamSouthForecourt, anamSouthFrontage, anamSoup, anamSoupRoof, isAnamSouthFrontage } from './anam-south-frontages'
import { plazaTrees } from './ku-plaza-trees'
import { woodangApproach, woodangEntranceMesh, woodangGarden } from './ku-woodang-hall'
import { studentUnionInteriorFront, studentUnionName } from './ku-student-union-interior-layout'
import { studentUnionInteriorMesh } from './ku-student-union-interior'
import { studentUnionForecourtOpening, studentUnionTrees } from './ku-student-union-forecourt'
import { studentUnionForecourtMesh } from './ku-student-union-street'
import { anamFiveWay, anamFiveWayCenter, anamIslandPines } from './anam-five-way'
import {fishRow} from './gaeunsa-stop-layout'
import { stationNorthPavers,templeJunction,gaeunsaCafeWall, gaeunsaCenter, gaeunsaCrossing } from './gaeunsa-corner'
import { anamBuildingFront, dormHillBrick } from './anam-frontages'
import { anamUtilities } from './anam-utilities'
import { kuStationOne, lyceumPorch, lyceumLobby, lyceumFrame, poscoLounge } from './ku-station-court-layout'
import { stationGlassLink, stationLyceumFront, stationOneCanopy } from './ku-station-court'
import { kuAnamExit2 } from './ku-anam-exit2-layout'
import { kuAnamExit2Canopy } from './ku-anam-exit2'
import { kuAnamMedian } from './ku-anam-median'
import { kuInternationalHall, kuInternationalPaving, kuInternationalPines, kuInternationalWall } from './ku-international-hall'
import { kuRearUtilities } from './ku-rear-utilities'
import { kuMainHallName } from './ku-main-hall-layout'
import { kuMainHall, kuMainHallForecourt } from './ku-main-hall'
import { drawKuMonument } from './ku-monument'
import { kuMonumentCenter, kuMonumentOpening, kuMonumentPlanting } from './ku-monument-layout'
import { kuLiberalArtsName,westHallShop } from './ku-liberal-arts-layout'
import { kuLiberalArtsBuilding } from './ku-liberal-arts'
import { kuPoliticsHallName, politicsCrownRise, politicsEntrances, politicsTreadHeight } from './ku-politics-hall-layout'
import { kuPoliticsRoof, kuPoliticsSteps, kuPoliticsWall } from './ku-politics-hall'
import { koreaUniversityLabels, politicsSignOffset } from './anam-signs'
import { drawKuJeongneungStream } from './ku-jeongneung-stream'
import { drawJongamBridge } from './ku-jongam-bridge'
import { jongamBridgeFootway } from './ku-jongam-bridge-layout'
import { kuJongamBridgeRoad } from './ku-road-elevations'
import { isKuStreamArea, kuStreamOpenings } from './ku-jeongneung-stream-layout'
import { drawKuExpresswayPiers, drawKuExpresswaySoffits, drawKuRiverParapet } from './ku-expressway-structure'
import { kuAnamGranitePavers, kuGateAsphalt, kuGatePaint, kuRoadAsphalt, kuRoadPaint } from './ku-street-materials'
import { drawKuExpresswayMedian, drawKuExpresswaySoundBarrier, kuExpresswayName } from './ku-expressway'
import { drawKuAnamRoVerge, drawKuGateBank, kuAnamRoBoundary, kuAnamRoWoodland } from './ku-anam-ro-boundary'
import { hallCut } from './ku-business-route'
import { drawBusinessGarden } from './ku-business-garden'
import { mainHallCourtPoint } from './ku-business-court-layout'
import { isKuBusinessMainPath, kuBusinessMainCourt, kuBusinessMainPines } from './ku-business-facades'
import { kuLyceumForecourt, kuLyceumName, kuLyceumWall } from './ku-lyceum'
import { drawKuLanguageParkingDeck, kuLanguageBridgeMesh, kuLanguageCenter, kuLanguageCenterParking, kuLanguageCenterWall, kuLawRearStreet } from './ku-language-center'
import { democracyPlazaLabels } from './ku-democracy-plaza-layout'
import { kuCentralLibrary, libraryEntryPoint, libraryFirstFloorTerrainOpenings } from './ku-library-entry-layout'
import { drawLibraryUpperFloors } from './ku-library-second'
import { drawLibraryReadingRooms } from './ku-library-reading'
import { drawLibraryLobby } from './ku-library-lobby'
import { drawCentralLibraryEntry, drawLibraryEntryCourt, kuCentralCrownHeight } from './ku-library-entry'
import { kuCentralLibraryWall, kuCjLawHall, kuCjLawWall, kuNewLawHall, kuNewLawWall } from './ku-library-facades'
import { drawSportsBuilding, drawSportsInterior } from './ku-sports-center'
import { sportsCenterName, sportsTerrainOpening } from './ku-sports-center-layout'
import { drawEducationMainCourt, drawEducationMainFront, drawEducationMainSide } from './ku-education-main'
import { educationMainFrontEndpoint, educationMainFrontJoint, educationMainName } from './ku-education-main-layout'
import { drawEducationNewBridge, drawEducationNewCourt, educationNewFlank, educationNewFront } from './ku-education-new'
import { educationNewName, isEducationNewBridge, isEducationNewFront, isEducationNewFrontJoint } from './ku-education-new-layout'
import { drawUnchouUpperCourt, drawUnchouUpperWall } from './ku-unchou-upper'
import { isUnchouUpperEastEdge, isUnchouUpperWestEdge } from './ku-unchou-upper-layout'
import { drawUnchouPortico, drawUnchouRoadside, drawUnchouWall } from './ku-unchou'
import { unchouEntranceOpening, unchouName } from './ku-unchou-layout'
import { cjRoadTerrainBounds } from './ku-cj-utilities-layout'
import { drawCjUtilities } from './ku-cj-utilities'
import { drawCjNorthStreet } from './ku-cj-north-street'
import { drawCjNorthWall } from './ku-cj-north'
import { anamBurgerAddress, anamShopBase, anamShopFront, gaeunsaAdanaAddress, gaeunsaCafeJAddress, gaeunsaIseAddress, oozyAddress, orinaldakAddress, orinaldakName, yeopsariOpticalAddress } from './anam-shop-layout'
import { orinaldakFrontage } from './anam-shop'
import { gymGradeBounds, gymGradeLines, hwajeongDrivewayStart, hwajeongPlaza } from './anam-gym-layout'
import { chamsariBannerMesh, chamsariBanners } from './anam-chamsari-banners'
import { chamsariBranch, chamsariGreen, chamsariDash, chamsariSouthPaint, anamStreetDetails, chamsariCrossings, chamsariEntrancePaint, isChamsariMain, isYeopsariMain } from './anam-streets'
import { courtTrees,frontierDorm,oldDorm } from './anam-frontier-layout'
import { dormWall,frontierCourt,frontierStone } from './anam-frontier'
import { gymWall, hwajeongForecourt, hwajeongGym, hwajeongStone } from './anam-landmarks'
import { drawPlazaCorner, plazaCornerPaving } from './ku-democracy-corner'
import { plazaPlanes } from './ku-wisteria-layout'
import { democracyPlazaCanopies } from './ku-democracy-plaza-layout'
import { democracyPlazaBuildingWall, democracyPlazaCrossings, democracyPlazaPaving, democracyPlazaSteps, isDemocracyPlazaBuilding } from './ku-democracy-plaza'
import {drawWorksBoundary} from './ku-sci-f-perimeter'
import type {ScienceContext} from './ku-sci-types'
import {scienceZones,scienceOpenings,sciencePavingCuts} from './ku-sci'
import { kuCampusBuilding, kuCampusPaving } from './ku-campus-buildings'
import { drawExchange, drawPrintWorks } from './ku-squirrel-lane'
import { forestOpening,forestFloor } from './ku-forest-layout'
import { drawWestGarden } from './ku-west-garden'
import { drawForest } from './ku-forest'
import { drawFootFlight, footFinishes } from './ku-footways'
import { exchangeName, exchangePoint, printWorksName, squirrelStairOpening, squirrelWoodland } from './ku-squirrel-lane-layout'
import { drawMainAnnex, drawMainServiceStone } from './ku-main-service'
import { mainAnnexName, mainServiceTerrainOpenings } from './ku-main-service-layout'
import { drawDongwon } from './ku-dongwon'
import { dongwonName } from './ku-dongwon-layout'
import { drawSudang } from './ku-sudang'
import { sudangDeckClearsTrees, sudangName, sudangTennisOpening } from './ku-sudang-layout'
import { drawInchonRock } from './ku-inchon-rock'
import { inchonRockOpenings, inchonRockTrees } from './ku-inchon-rock-layout'
import { drawInchonCourt } from './ku-inchon-court'
import { inchonBasinOcclusion, isInchonCourtCrossPath, isInchonCourtLoop, isInchonRockCatchment } from './ku-inchon-court-layout'
import { drawInchonHall } from './ku-inchon-hall'
import { inchonFloor, inchonHallName, inchonPines, inchonPoint } from './ku-inchon-hall-layout'

import { drawKuGateForecourt, replacesGateLine } from './ku-gate-forecourt'
import { drawGateInner } from './ku-gate-inner'
import { drawGateIslands } from './ku-gate-islands'
import { hyundaiCut, hyundaiName } from './ku-hyundai-layout'
import { campusTerrainOpening, campusGateHasSurveyCrossing, campusTerrainOpenings } from './ku-campus-layout'
import { namhyeonCrossingStreet } from './namhyeon-crossing'
import { whiteCubeForecourt } from './namhyeon-white-cube'
import { artHighSchoolWestStreet, engineeringStreet } from './engineering-street'
import { siloBooth,siloBoothDoor,siloEntry,siloLanding,siloStairs } from './naks-shop-layout'
import { inheonShelter, inheonSouthSidewalk } from './inheon-stop-street'
import { sadangSchoolNorthStreet } from './sadang-school-north-street'
import { sadangJeongseok, sadangJeongseokRoof, sadangJeongseokRoofRise } from './sadang-approach-facades'
import { sadangParking } from './sadang-parking'
import { namhyeonSouthStreet, namhyeonStop } from './namhyeon-street'
import { sadangArtistsStreet } from './sadang-artists-street'
import { sadangSchoolBridge, sadangSchoolMedianRail } from './sadang-school-bridge'
import { basementMens, dolSushi, haengunParking, hansolBuilding, hansolGroundDrop, hansolParking, solbatSixParking } from './naks-shop-layout'
import { gumsanBuilding, gumsanRoofRise, inheonCornerBuilding, inheonCornerRoof, inheonCornerRoofRise } from './naks-gumsan'
import { gateBuilding, gateGarage, gateLunaEntry, gateRealty } from './naks-gate-layout'
import { kkachiArterial, kkachiBridgeName, kkachiSections, kkachiServiceSpan, kkachiSouthPath, kkachiStairPath, kkachiWoodland } from './kkachigogae-layout'
import { naksStreetShrub, streetTreeVisible } from './street-vegetation'
import { kkachiBridge, kkachiCut, kkachiServiceStreet, kkachiStairway } from './kkachigogae-street'
import { donglimAgu, donglimGukbap, kyungdongF45, kyungdongRear, shopTerrainOpening as donglimTerrainOpening } from './naks-shop-layout'
import {
  BufferAttribute, BufferGeometry, Color,
  Group, InstancedMesh, Matrix4, Mesh, Quaternion,
  ShapeUtils, Vector2, Vector3, type Material,
} from 'three'
import { Grid, boundsOf, polygonContains, ringContains, type Bounds, type Building, type Geography, type Point, type Polygon, type Ring, type RoadSegment, type Storefront,
  type SurveyArrow, type SurveyCrossing, type SurveyLine, type SurveySignal } from './geo'
import { disposeWorld, leafMaterial } from './mesh-transfer'
import type { WorldBuildStage } from './world'
import { kuGateTrafficSigns, pedestrianSignalPole, surveyTrafficFixtures, tube } from './traffic-fixtures'
import { createSignalPlan, hasSurveyedTraffic, type SignalPlan } from './traffic-signals'
import { entranceFrame, entranceStairs, stairFront, stairRise, streetStairDrop, streetStepDepth } from './stations'
import { sunwooName, sunwooRoofRise } from './naks-daeyeong-building'
import { corner1941Name, corner1941RoofRise } from './naks-exit8-store'
import { naksFlatCanopy, naksExitFourCanopy, stationCanopy } from './station-canopies'
import { canopyGlazingPrefix, naksExit4Label, naksFlatEntries, naksWalkThroughExits } from './station-canopy-specs'
import { naksStreetLift } from './naks-lift-layout'
import { sadangBusStop } from './sadang-transit'
import { hyeongjePaving } from './naks-hyeongje'
import { burnettForecourt } from './naks-daeho'
import { tugariForecourt } from './naks-tugari'
import { bongcheon597Forecourt } from './naks-bongcheon-597'
import { hangukTongdak, saligo } from './naks-shop-layout'
import { bongcheon244Street } from './naks-bongcheon-244'
import { bongcheon244Center, bongcheon244Poles } from './naks-bongcheon-244-layout'
import { gwanakWall, hasGwanakFacade } from './gwanak-buildings'
import { Wall } from './gwanak-facades'
import { kyungdongRearPaving } from './naks-kyungdong-rear'
import { naksFuelOfficeWall } from './naks-fuel-service'
import { naksDonglimForecourt } from './naks-donglim-plaza'
import { dongdongDining, exitSixCornerBuilding, exitSixCornerRoofRise, gimbapBuilding, hasNaksShop, shopGlazingPrefix, shopTerrainOpening, solCityBays, taeyangPaint } from './naks-shop-layout'
import { hongKongTerrainCut } from './naks-cheongdong-layout'
import { namSeoulForecourt, namSeoulMuseum, namSeoulMuseumName, pastelCity, pastelCityName } from './sadang-landmarks'
import { civicOffice, gamchanMemorial, gwanakCouncilName, gwanakOfficeName, officeForecourt, sadangMeetingPark } from './civic-sites'
import { civicTrees } from './civic-layout'
import { naksBakeryFacade } from './naks-bakery'
import { streetLampHeight, streetLampProfile, streetLamps, type StreetLamp } from './street-lamps'
import { naksAlleyShopName, naksBakeryName, naksCanopyName, naksExitSixCurbSpan, naksExitSixWestbound, naksFuelCenter, naksFuelDirection, naksFuelOffice, naksPlaneTreeFallback, naksPlaneTrees } from './naks-station-layout'
import { samilParking, wowBuilding } from './naks-shop-layout'
import { samhoTrees } from './naks-samho-layout'
import { samhoCourt, samilPaving } from './naks-samho'
import { yeokgilShopStreet } from './naks-yeokgil-shops'
import { dongaTown, dongaBasePosition, dongaPublicRooms, isDongaUpper } from './naks-shop-layout'
import { dongaForecourt } from './naks-donga-town'
import { bongcheon580Paving } from './naks-bongcheon-580'
import { daemyeongParking } from './naks-shop-layout'
import { bongcheon582Paving } from './naks-bongcheon-582'
import { jangDonkkaseuPaving } from './naks-bongcheon-584'
import { gukminUdonForecourt } from './naks-bongcheon-601'
import { bongcheon599Forecourt } from './naks-bongcheon-599'
import { naksDaangnDisplay, naksEightEastStreet, buildNaksStreetLift, naks244Corner, naks246Corner, naksAlleyShopWall, naksExit8Corner, naksExitSixSidewalk, naksExitThreePlaza, naksFuelCanopy, naksGanggamchanFixtures, naksSeaApproach, naksStationForecourts, naksStationStreet, solbatAlleyStreet, solbatFourStreet, solbatOneStreet, solbatTwoStreet, gateLanePavement } from './naks-station-street'
import { naksExit8Crossing } from './naks-station-layout'
import { churchRoofRise, edenOfficetel, edenRoofRise, gwanakChurch } from './naks-west-frontages'
import {
  inheonAwning, inheonClinicWall, inheonPaving, inheonStorefront, isBasementShop, neighborhoodFixtures, neighborhoodRoad, sarosuPaving, sarosuStorefront, snuSidewalk,
} from './neighborhood-streets'

export type Vertex = [x: number, y: number, z: number]
type UV = [u: number, v: number]
export type Normal = [x: number, y: number, z: number]
const UP: Normal = [0, 1, 0]
const zero: UV = [0, 0]

function packedVector(values: ArrayLike<number>, signed: boolean) {
  const scale = signed ? 32767 : 65535
  const minimum = signed ? -1 : 0
  const encoded = signed ? new Int16Array(values.length) : new Uint16Array(values.length)
  for (let i = 0; i < values.length; i++) {
    const value = values[i]
    if (value < minimum || value > 1) {
      // Keep over-range linear values if a batch uses them for lighting.
      return new BufferAttribute(Float32Array.from(values),3)
    }
    encoded[i] = Math.round(value*scale)
  }
  return new BufferAttribute(encoded,3,true)
}

function packDetails(values:number[]) {
  const fits = values.every(value=>Number.isInteger(value) && value >= -32768 && value <= 32767)
  return new BufferAttribute(fits ? Int16Array.from(values) : Float32Array.from(values),2)
}

export class GeometryBatch {
  scienceSignBase = 0
  private positions: number[] = []
  private normals: number[] = []
  private pigments: number[] = []
  private meters: number[] = []
  private details: number[] = []
  private indices: number[] | undefined

  private vertex(point: Vertex, color: Color, normal: Normal, uv: UV, kind: number, style: number) {
    this.positions.push(...point)
    this.normals.push(...normal)
    this.pigments.push(color.r, color.g, color.b)
    this.meters.push(...uv)
    this.details.push(kind, style)
  }

  tri(a: Vertex, b: Vertex, c: Vertex, color: Color, normal: Normal, kind: number, style = 0, uv?: [UV,UV,UV]) {
    const first = this.positions.length / 3
    this.indices?.push(first,first+1,first+2)
    this.vertex(a, color, normal, uv?.[0] ?? zero, kind, style)
    this.vertex(b, color, normal, uv?.[1] ?? zero, kind, style)
    this.vertex(c, color, normal, uv?.[2] ?? zero, kind, style)
  }

  quad(a: Vertex, b: Vertex, c: Vertex, d: Vertex, color: Color, normal: Normal | readonly [Normal,Normal,Normal,Normal], kind: number, style = 0, u = 0, v = 0, leftV = v) {
    const first = this.positions.length / 3
    // Leave triangle-only batches non-indexed and preserve the existing triangle order.
    this.indices ??= Array.from({length:first},(_,i) => i)
    this.indices.push(first,first+1,first+2,first,first+2,first+3)
    const ub: UV = [u, 0], uc: UV = [u, v], ud: UV = [0, leftV]
    const firstNormal = normal.length === 4 ? normal[0] : normal as Normal
    this.vertex(a, color, firstNormal, zero, kind, style)
    this.vertex(b, color, normal.length === 4 ? normal[1] : firstNormal, ub, kind, style)
    this.vertex(c, color, normal.length === 4 ? normal[2] : firstNormal, uc, kind, style)
    this.vertex(d, color, normal.length === 4 ? normal[3] : firstNormal, ud, kind, style)
  }

  // Group upward triangles by elevation, then sweep along X. Only rebuild
  // intersecting faces, so existing tile indices and UVs survive elsewhere.
  partitionFloorFaces(roads?:Map<number,number[]>, record=false) {
    const p=this.positions,n=this.normals,idx=this.indices
    const index=(i:number)=>idx?idx[i]:i
    const count=idx?.length??p.length/3
    type Face={i:number; left:number; right:number; front:number; back:number; area:number; sx:number; sz:number}
    const levels=new Map<number,Face[]>()
    for(let i=0;i<count;i+=3){
      const a=index(i)*3
      if(n[a+1]<.7)continue
      const b=index(i+1)*3,c=index(i+2)*3
      if(n[b+1]<.7 || n[c+1]<.7)continue
      const dx=p[b]-p[a],dz=p[b+2]-p[a+2],dy=p[b+1]-p[a+1]
      const u=p[c]-p[a],v=p[c+2]-p[a+2],h=p[c+1]-p[a+1]
      const det=dx*v-dz*u,area=Math.abs(det)
      if(area<.001)continue
      // The same terrain plane can have triangles at different vertex heights.
      const sx=(dy*v-h*dz)/det,sz=(dx*h-u*dy)/det
      const key=Math.round((p[a+1]-sx*p[a]-sz*p[a+2])*1e5)
      const level=levels.get(key)??[]
      level.push({i,area,sx,sz,left:Math.min(p[a],p[b],p[c]),right:Math.max(p[a],p[b],p[c]),
        front:Math.min(p[a+2],p[b+2],p[c+2]),back:Math.max(p[a+2],p[b+2],p[c+2])})
      levels.set(key,level)
      // Retain just the flat pavement footprints for later building thresholds.
      if(record && roads && sx===0 && sz===0){
        const list=roads.get(key)??[]
        list.push(p[a],p[a+2],p[b],p[b+2],p[c],p[c+2])
        roads.set(key,list)
      }
    }
    const outline=(i:number):GroundPoint[]=>[i,i+1,i+2].map(j=>[p[3*index(j)],p[3*index(j)+2]])
    const cuts=new Map<number,GroundCut[]>()
    for(const [key,level] of levels){
      const earlier=record?undefined:roads?.get(key)
      if(earlier)for(let k=0;k<earlier.length;k+=6){
        const x=earlier[k],z=earlier[k+1],u=earlier[k+2],v=earlier[k+3],r=earlier[k+4],s=earlier[k+5]
        level.push({i:-1-k,area:0,sx:0,sz:0,left:Math.min(x,u,r),right:Math.max(x,u,r),
          front:Math.min(z,v,s),back:Math.max(z,v,s)})
      }
      if(level.length<2)continue
      level.sort((a,b)=>a.left-b.left)
      for(let i=0;i<level.length;i++){
        const a=level[i]
        for(let j=i+1;j<level.length && level[j].left<a.right-1e-6;j++){
          const b=level[j]
          if(b.front>=a.back-1e-6 || b.back<=a.front+1e-6)continue
          if((a.i<0 && b.i<0) || Math.abs(a.sx-b.sx)>1e-8 || Math.abs(a.sz-b.sz)>1e-8)continue
          const ia=index(a.i),ib=index(b.i)
          if(a.i>=0 && b.i>=0 && this.details[ia*2]===this.details[ib*2] && this.details[ia*2+1]===this.details[ib*2+1] &&
            this.pigments[ia*3]===this.pigments[ib*3] && this.pigments[ia*3+1]===this.pigments[ib*3+1] &&
            this.pigments[ia*3+2]===this.pigments[ib*3+2])continue
          // Prefer small trims and inlays to broad underlying surfaces.
          const cover=a.area<=b.area?a:b,body=cover===a?b:a
          const triangle:GroundPoint[]=cover.i<0 && earlier ?
            [0,2,4].map(k=>[earlier[k-cover.i-1],earlier[k-cover.i]]) : outline(cover.i)
          const floor=outline(body.i)
          if(separateFaces(triangle,floor) || separateFaces(floor,triangle))continue
          const group=cuts.get(body.i)??[]
          const planes=triangle.map(([x,z],k):[number,number,number]=>{
            const [u,v]=triangle[(k+1)%3]
            return [z-v,u-x,z*u-x*v]
          })
          group.push({planes,bounds:[cover.left,cover.front,cover.right,cover.back]})
          cuts.set(body.i,group)
        }
      }
    }
    if(!cuts.size)return
    const next:number[]=[]
    for(let i=0;i<count;i+=3){
      const group=cuts.get(i)
      if(!group){next.push(index(i),index(i+1),index(i+2));continue}
      const face=outline(i),[[x,z],[u,v],[r,s]]=face
      const det=(u-x)*(s-z)-(v-z)*(r-x)
      const a=index(i),b=index(i+1),c=index(i+2)
      const uv=(t:number,h:number,k:number)=>this.meters[2*a+t]*(1-h-k)+this.meters[2*b+t]*h+this.meters[2*c+t]*k
      for(const part of subtractFloorFaces(face,group)){
        const first=p.length/3
        for(const [px,pz] of part){
          const h=((px-x)*(s-z)-(pz-z)*(r-x))/det,k=((u-x)*(pz-z)-(v-z)*(px-x))/det
          const interpolate=(values:number[],component:number)=>values[3*a+component]*(1-h-k)+
            values[3*b+component]*h+values[3*c+component]*k
          p.push(px,interpolate(p,1),pz)
          n.push(interpolate(n,0),interpolate(n,1),interpolate(n,2))
          this.pigments.push(this.pigments[3*a],this.pigments[3*a+1],this.pigments[3*a+2])
          this.details.push(this.details[2*a],this.details[2*a+1])
          this.meters.push(uv(0,h,k),uv(1,h,k))
        }
        for(let j=2;j<part.length;j++)next.push(first,first+j-1,first+j)
      }
    }
    this.indices=next
  }

  finish(group: Group, material: Material, name: string) {
    if (!this.positions.length) return
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new BufferAttribute(Float32Array.from(this.positions), 3))
    geometry.setAttribute('normal', packedVector(this.normals,true))
    geometry.setAttribute('pigment', packedVector(this.pigments,false))
    geometry.setAttribute('textureMeters', new BufferAttribute(Float32Array.from(this.meters), 2))
    geometry.setAttribute('detail', packDetails(this.details))
    if (this.indices) {
      const IndexArray = this.positions.length / 3 <= 65536 ? Uint16Array : Uint32Array
      geometry.setIndex(new BufferAttribute(IndexArray.from(this.indices),1))
    }
    geometry.computeBoundingSphere()
    const mesh = new Mesh(geometry, material)
    mesh.name = name
    group.add(mesh)
  }
}

const color = (value: string) => new Color(value)
// The register names materials rather than paint colors.
const registeredRoofTones = ['', '#8b8b81', '#706762', '#75888a', '#5c6260']
const buildingTones = [
  ['#a19885', '#a9a39a', '#8d8279', '#b8b0a2', '#877e72'],
  ['#7393a0', '#708088', '#9faeb9', '#899ba1', '#71828d'],
  ['#c2b7a8', '#aeb3ae', '#afa197', '#c4bfb2', '#b9a797'],
  ['#90938e', '#999c9b', '#918c85', '#a7a39a', '#919289'],
  ['#6d8899', '#768494', '#8198a8', '#829199', '#76878f'],
  ['#77838b', '#7d8f99', '#899b9f', '#819497', '#798a8e'],
  ['#ad8c4e', '#a88850', '#ad8c4b', '#ba9b57', '#9c7e45'],
  ['#bcbfb8', '#c7cbc2', '#aab4a9', '#b6c1b9', '#bdc6be'],
  ['#b5bdbb', '#d1d4ce'],
  ['#a4927c', '#a7937a'],
  ['#d2c9b4', '#c5bba8'],
  ['#788d91', '#728a8c'],
  ['#677c87', '#687c86'],
  ['#718574', '#6b856e'],
  ['#9b9990','#9f9d94','#a8a499'],
].map(row => row.map(color))
const landColors = ['#416c78', '#718961', '#536c4e', '#9a988a', '#66815b', '#7f8583', '#a8a59c'].map(color)
const anamLocalAsphalt = new Color('#85868b')
const roadColors = ['#555860', '#51565b', '#55575c', '#57595a', '#5b5c5a', '#676864', '#9c9688', '#816c65'].map(color)
const stationAsphalt = color('#6b6b69')
const paint = color('#dddcc7')
const schoolCrossingPaint = color('#f2c648')
const amber = color('#e6b75a')
const sidewalk = color('#a19f98')
const busPaint = color('#4f99d1')
const tactile = color('#d4a432')
const roadDeck = color('#84837d')
const baseSoil = color('#858879')
const grass = color('#637453')
const water = color('#3f6771')

function triangulate(polygon: Polygon) {
  const toVectors = (ring: number[]) => {
    const points: Vector2[] = []
    for (let i = 0; i < ring.length; i += 2) points.push(new Vector2(ring[i], ring[i + 1]))
    return points
  }
  const outer = toVectors(polygon[0])
  const holes = polygon.slice(1).map(toVectors)
  return { faces: ShapeUtils.triangulateShape(outer, holes), vertices: outer.concat(...holes) }
}

function marniSignIndex(storefrontCount:number) {
  return storefrontCount+koreaUniversityLabels.length+kuPrintSigns.length+kuDarlingSigns.length+kuMammothSigns.length
}

function buildingMesh(batch: GeometryBatch, geo: Geography, building: Building, landmarkBase?: number, shopGlazing?:GeometryBatch) {
  if(geo.data.id==='korea-university' && building[4]===humanitiesMapName){
    humanitiesMesh(batch,geo,building[5][0])
    return
  }
  if (geo.data.id==='korea-university' && building[4]===tigerPlazaName) {
    tigerPlazaMesh(batch,shopGlazing??batch,geo,building[5][0])
    return
  }
  if (geo.data.id==='korea-university' && building[4]===jeongName && shopGlazing) return jeongMesh(batch,shopGlazing,geo)
  if (geo.data.id==='korea-university' && building[4]===bohemianName && shopGlazing) return bohemianMesh(batch,shopGlazing,geo)
  if (geo.data.id==='korea-university' && building[4]===sobaName && shopGlazing) return sobaMesh(batch,shopGlazing,geo)
  if (geo.data.id==='korea-university' && politicalGateShopMesh(batch,shopGlazing,geo,building)) return
  if (geo.data.id==='korea-university' && politicalLaneFrontage(batch,shopGlazing,geo,building)) return
  if (geo.data.id==='korea-university' && building[4]===goryeodae103Name) {
    drawGoryeodae103(batch,shopGlazing,geo)
    return
  }
  if (geo.data.id==='korea-university' && building[4]===goryeodae101Name) {
    drawGoryeodae101(batch,shopGlazing,geo)
    return
  }
  if (geo.data.id==='korea-university' && building[4]===juniperName) {
    drawJuniper(batch,geo)
    return
  }
  if (geo.data.id==='korea-university' && kuCampusBuilding(batch,geo,building)) return
  const [mappedHeight,floors,style,,name,footprint,elevation=0,mappedRoof='',mappedRoofHeight=0,mappedRoofBearing,mappedRoofMaterial=0] = building
  if(geo.data.id==='korea-university' && (name===sportsCenterName || (!name && isEducationNewBridge(footprint[0])))) return
  if (geo.data.id === 'korea-university') {
    // The campus group builds both the hall and its three-storey glazed bridge.
    if(name===hyundaiName || (!name && footprint[0].length===8 && footprint[0][0]===-24.6 && footprint[0][1]===-92.8)) return
    if (name===rearSixName) {
      drawRearSix(batch,geo)
      return
    }
    if (name===exchangeName) {
      drawExchange(batch,geo)
      return
    }
    if (name===printWorksName) {
      drawPrintWorks(batch,geo)
      return
    }
    if (name===mainAnnexName) {
      drawMainAnnex(batch,geo)
      return
    }
    if (!name && footprint[0][0]===-263.7 && footprint[0][1]===-26.2) {
      drawMainServiceStone(batch,geo)
      return
    }
  }
  if (geo.data.id === 'korea-university' && name === dongwonName) {
    drawDongwon(batch,geo)
    return
  }
  if (geo.data.id === 'korea-university' && name === sudangName) {
    drawSudang(batch,shopGlazing ?? batch,geo,building)
    return
  }
  if (geo.data.id === 'korea-university' && name === inchonHallName) {
    drawInchonHall(batch,geo,building)
    drawInchonCourt(batch,geo)
    drawInchonRock(batch,geo)
    return
  }
  if (geo.data.id === 'korea-university' && name === kuMainHallName) {
    kuMainHall(batch,geo,building)
    return
  }
  if (geo.data.id === 'korea-university' && name === kuLiberalArtsName) {
    kuLiberalArtsBuilding(batch,geo,building)
    return
  }
  if (geo.data.id === 'korea-university' && name === kuMemorialHallName) {
    kuMemorialHallMesh(batch,geo,footprint[0],mappedHeight)
    return
  }
  if (geo.data.id === 'korea-university' && name === kuAlumniHall) {
    const offset=geo.data.storefronts?.length ?? 0
    drawAlumniHall(batch,shopGlazing,geo,anamSign('kuAlumniHall',offset))
    drawCrimsonDining(batch,shopGlazing,geo,offset)
    return
  }
  if (geo.data.id === 'korea-university' && name === graduateLibraryName) {
    drawGraduateLibrary(batch,geo,anamSign('graduateLibraryStone',geo.data.storefronts?.length ?? 0))
    return
  }
  if (geo.data.id === 'korea-university' && name === kuHaesongLibrary) {
    drawHaesong(batch,shopGlazing,geo,anamSign('haesongEntrance',geo.data.storefronts?.length ?? 0))
    return
  }
  if (geo.data.id === 'korea-university' && name === hanaPlazaName) {
    hanaPlazaMesh(batch,shopGlazing,footprint[0],(x,z)=>geo.meshHeight(x,z),geo.data.storefronts?.length ?? 0)
    return
  }
  if (geo.data.id === 'korea-university' && name === kuMediaHallName) {
    kuMediaHallMesh(batch,geo,mappedHeight,shopGlazing)
    return
  }
  if (geo.data.id === 'korea-university' && name === piVilleName) {
    piVilleMesh(batch,(x,z)=>geo.meshHeight(x,z),geo.data.storefronts?.length ?? 0)
    return
  }
  if (name === naksCanopyName) {
    naksFuelCanopy(batch,geo,geo.data.storefronts?.length ?? 0)
    return
  }
  if (name === gwanakOfficeName || name === gwanakCouncilName) {
    civicOffice(batch,geo,building)
    return
  }
  if (name === namSeoulMuseumName) {
    namSeoulMuseum(batch,geo,building)
    return
  }
  if (name === pastelCityName) {
    pastelCity(batch,geo,building)
    return
  }
  if (geo.data.id==='korea-university' && name===sevenSeongbukAddress) {
    drawSevenSeongbuk(batch,geo.data.storefronts?.length ?? 0)
    return
  }
  if (geo.data.id==='korea-university' && name===bukaksan2914Address) {
    drawBukaksan2914(batch,geo.data.storefronts?.length ?? 0)
    return
  }
  if (geo.data.id==='korea-university' && name===mihakAddress) {
    drawMihak(batch,geo.data.storefronts?.length ?? 0)
    return
  }
  if (geo.data.id==='korea-university' && name===godaeDiningAddress) {
    drawGodaeDining(batch,geo.data.storefronts?.length ?? 0)
    return
  }
  if (geo.data.id==='korea-university') {
    const villa=jongamVillas.find(villa=>villa.name===name)
    if(villa) {
      drawJongamVilla(batch,geo,villa,geo.data.storefronts?.length ?? 0)
      return
    }
  }
  if (geo.data.id==='korea-university' && name===tStationName) {
    drawTStation(batch,geo,geo.data.storefronts?.length ?? 0,
      (outline,lift,tint,kind)=>fitToTerrain(batch,geo,outline,lift,tint,kind))
    return
  }
  if (geo.data.id==='korea-university' && name===jongam45Name) {
    drawJongam45(batch,geo,geo.data.storefronts?.length ?? 0,
      (outline,lift,tint,kind)=>fitToTerrain(batch,geo,outline,lift,tint,kind))
    return
  }
  if (geo.data.id==='korea-university' && name===jongam45AnnexName) {
    drawJongam45Annex(batch,geo)
    return
  }
  if (geo.data.id==='korea-university' && name===youthName && shopGlazing) {
    drawSeongbukYouth(batch,shopGlazing,geo,geo.data.storefronts?.length ?? 0)
    return
  }
  if (geo.data.id==='korea-university' && name===kamtName) {
    drawKamtHall(batch,geo,geo.data.storefronts?.length ?? 0)
    return
  }
  if (geo.data.id==='korea-university' && name===jongam39Address) {
    drawJongam39(batch,geo,geo.data.storefronts?.length ?? 0)
    return
  }
  if (geo.data.id==='korea-university' && name===allermanAddress && shopGlazing) {
    drawAllerman(batch,shopGlazing,geo,geo.data.storefronts?.length ?? 0)
    return
  }
  if (geo.data.id==='korea-university' && name===kbJongamName && shopGlazing) {
    drawKbJongam(batch,shopGlazing,geo,geo.data.storefronts?.length ?? 0,
      (outline,lift,tint,kind)=>fitToTerrain(batch,geo,outline,lift,tint,kind))
    return
  }
  if (geo.data.id==='korea-university' && name===yuseungName && shopGlazing) {
    drawYuseung(batch,shopGlazing,geo,geo.data.storefronts?.length ?? 0)
    return
  }
  if (geo.data.id==='korea-university' && name===wonhwaName && shopGlazing) {
    drawWonhwa(batch,shopGlazing,geo,geo.data.storefronts?.length ?? 0)
    return
  }
  if (geo.data.id==='korea-university' && name===jungang13Name && shopGlazing) {
    drawJungang13(batch,shopGlazing,geo,geo.data.storefronts?.length ?? 0)
    return
  }
  if (geo.data.id==='korea-university' && name===homeNName) {
    drawHomeN(batch,geo,geo.data.storefronts?.length ?? 0)
    return
  }
  if (geo.data.id==='korea-university' && name===nakwonAddress && shopGlazing) {
    drawNakwonBuilding(batch,shopGlazing,geo,geo.data.storefronts?.length ?? 0)
    return
  }
  if (geo.data.id==='korea-university' && name===arttiAddress) {
    drawCafeArtti(batch,geo.data.storefronts?.length ?? 0)
    return
  }
  if (geo.data.id==='korea-university' && name===hongppaoAddress) {
    drawHongppao(batch,geo.data.storefronts?.length ?? 0)
    return
  }
  const bounds = boundsOf(footprint[0])
  const [xmin, zmin, xmax, zmax] = bounds
  const jongamShop=geo.data.id==='korea-university' ? jongamShopBuilding(bounds) : undefined
  if (jongamShop==='dolchae') drawDolchaeStore(batch)
  if (jongamShop==='pacem') {
    const storefrontCount=geo.data.storefronts?.length ?? 0
    drawPacemShop(batch,storefrontCount)
    drawHairAndGun(batch,storefrontCount)
  }
  if(geo.data.id==='korea-university' && (name===mkName || gateRowBuildings.some(unit=>unit[4]===name)))return
  const alleyHome=geo.data.id==='korea-university' ? jongamAlleyHome(name,bounds) : undefined
  const orangeBrick=alleyHome==='orange-brick'
  const height=jongamShop==='dolchae' ? dolchaeHeight : alleyHome==='red-brick' ? jongamRedBrickHeight : mappedHeight
  const roofShape=orangeBrick?'registered-ridge':mappedRoof
  const roofHeight=orangeBrick?.63:mappedRoofHeight
  const roofBearing=orangeBrick?72.6:mappedRoofBearing
  const roofMaterial=orangeBrick?2:mappedRoofMaterial
  const jongamCorner=geo.data.id==='korea-university' ? jongamCornerStore(bounds) : undefined
  if (jongamCorner) {
    jongamCornerBuilding(batch,footprint[0],jongamCorner,jongamCornerSignIndex(geo.data.storefronts?.length ?? 0))
    return
  }
  if (geo.data.id==='korea-university' && isGosanjaShops(xmin,zmin,xmax,zmax)) {
    gosanjaShopsMesh(batch,footprint[0],gosanjaSignIndex(geo.data.storefronts?.length ?? 0))
    return
  }
  const centerX = (xmin + xmax) * .5, centerZ = (zmin + zmax) * .5
  const marketClinic = geo.data.id === 'nakseongdae' && Math.abs(xmin-170.4)<.26 && Math.abs(xmax-183.1)<.26 &&
    Math.abs(zmin-176.9)<.26 && Math.abs(zmax-189.9)<.26
  const marketFront = geo.data.id === 'nakseongdae' && !elevation && centerX>170 && centerX<220 && zmin<338 && zmax>184
  const modeledFacade = geo.data.id === 'nakseongdae' && hasGwanakFacade(name)
  const dongaUpper=isDongaUpper(name)
  const base = landmarkBase ?? anamShopBase(name,(dongaUpper || name===dongaTown ? geo.rawHeight(...dongaBasePosition) : geo.rawHeight(centerX,centerZ))-.24-(name===hansolBuilding?hansolGroundDrop:0),(x,z)=>geo.rawHeight(x,z))
  const interior = geo.data.id === 'korea-university' ? studentUnionInteriorFront(name,base) : undefined
  if (interior) studentUnionInteriorMesh(batch,interior,geo.data.storefronts?.length ?? 0)
  if (geo.data.id==='korea-university') {
    const cafe = kuLawCafeFront(name)
    if (cafe) {
      const count=geo.data.storefronts?.length ?? 0
      kuLawCafeInterior(batch,cafe,kuLawCafeSignIndex(count))
      drawCjLobby(batch,geo,cjLobbySignIndex(count))
    }
  }
  const asiatic = geo.data.id==='korea-university' && name===asiaticName
  if (asiatic) drawAsiaticLobby(batch)
  const oldLaw = geo.data.id==='korea-university' && name===kuOldLawName
  if (oldLaw) drawOldLawEntry(batch,oldLawSignIndex(geo.data.storefronts?.length ?? 0))
  const jongamCoffee = geo.data.id==='korea-university' && name===kuJongamCoffee
  if (jongamCoffee) kuJongamCoffeeInterior(batch,kuJongamCoffeeSignIndex(geo.data.storefronts?.length ?? 0))
  const polygon = footprint
  const anamShop = geo.data.id==='korea-university' ? anamShopFront(name,footprint[0],base) : undefined
  const neighbour=geo.data.id==='korea-university' && neighbourStyle(name,footprint[0])
  const anamLandmark = geo.data.id === 'korea-university' && (name === hwajeongGym || name === frontierDorm || name===oldDorm)
  if(neighbour==='cj'){
    const pave=(l:number,r:number,start:number,end:number,lift:number,tint:string,kind:number)=>
      fitToTerrain(batch,geo,[cjPoint(l,start),cjPoint(r,start),cjPoint(r,end),cjPoint(l,end)],lift,color(tint),kind)
    pave(cjLeft,cjDivider-.38,-4.3,16.4,.19,'#686567',4)
    pave(cjDivider-.38,cjRight,-.1,16.4,.195,'#aca69d',8)
    pave(cjLeft,cjRight,-.23,-.09,.205,'#797371',5)
    pave(cjDivider-.43,cjDivider-.27,0,16.4,.206,'#cbc4bb',5)
  }
  if(anamLandmark && name===frontierDorm)frontierCourt(batch,geo,solidBox,fitToTerrain)
  const seyeong=geo.data.id==='korea-university' && isSeyeongArtVille(footprint[0])
  const finish = seyeong ? seyeongBrick : anamLandmark ? (name === hwajeongGym ? hwajeongStone : frontierStone) : name === wowBuilding ? color('#9a6958') : name === gimbapBuilding ? color(taeyangPaint) : name === corner1941Name ? color('#474b46') : buildingTones[style][Math.abs(Math.floor(centerX * 17 + centerZ * 23)) % buildingTones[style].length]
  const mansard = name === inheonCornerBuilding || name === sadangJeongseok
  const roof = alleyHome ? jongamAlleyRoof(alleyHome) : name === wowBuilding ? color('#783f3f') : name === sadangJeongseok ? sadangJeongseokRoof : mansard ? inheonCornerRoof : name === gimbapBuilding ? color('#3c413c') : roofMaterial ? color(registeredRoofTones[roofMaterial]).lerp(finish,.19) :
    finish.clone().lerp(baseSoil,.42).multiplyScalar(.79)
  const dome = roofShape === 'dome' && roofHeight > 0
  const ridge = seyeong || (roofShape === 'registered-ridge' && roofHeight > 0 && roofBearing != null && (!modeledFacade || name === gimbapBuilding || name === wowBuilding))
  const ridgeHeight=seyeong ? seyeongRoofRise : roofHeight
  const modeledRoofRise = name===gaeunsaAdanaAddress && geo.data.id==='korea-university' ? 3.02 : name === yeopsariOpticalAddress && geo.data.id === 'korea-university' ? stationOpticalUpperRise : name === gaeunsaIseAddress && geo.data.id === 'korea-university' ? iseStairHeadRise : name === gwanakChurch ? churchRoofRise : name === edenOfficetel ? edenRoofRise : name === sunwooName ? sunwooRoofRise : name === corner1941Name ? corner1941RoofRise :
    name === gumsanBuilding ? gumsanRoofRise : name === sadangJeongseok ? sadangJeongseokRoofRise : mansard ? inheonCornerRoofRise : 0
  const centralLibrary = geo.data.id === 'korea-university' && name === kuCentralLibrary
  const politicsHall=geo.data.id==='korea-university' && name===kuPoliticsHallName
  const top = base+height-(ridge ? ridgeHeight : dome ? roofHeight : centralLibrary ? kuCentralCrownHeight : politicsHall ? politicsCrownRise : modeledRoofRise)
  if (geo.data.id === 'korea-university' && name === gaeunsaCafeJAddress) gaeunsaCafeJOverhang(batch,base)
  if (geo.data.id === 'korea-university' && name === yeopsariOpticalAddress) stationOpticalUpper(batch,top,base+height)
  if (geo.data.id === 'korea-university' && name === '우당교양관') {
    const signOffset=geo.data.storefronts?.length ?? 0
    woodangEntranceMesh(batch,base,top,signOffset)
    woodangFoyerMesh(batch,shopGlazing,(x,z)=>geo.meshHeight(x,z),signOffset)
  }
  if (geo.data.id==='korea-university' && name===anamSoup) {
    anamSoupRoof(top,(x,y,z,w,h,d,tint)=>solidBox(batch,x,y,z,w,h,d,tint))
  }
  const { faces, vertices } = triangulate(polygon)
  const bearing = (seyeong ? seyeongRoofBearing : roofBearing ?? 0) * Math.PI / 180
  const dx = Math.sin(bearing), dz = -Math.cos(bearing)
  const project = (x: number, z: number) => x*dx + z*dz
  let risePerMeter = 0, slopeStart = 0
  if (roofShape === 'skillion' && roofHeight > 0 && roofBearing != null) {
    const projections = vertices.map(vertex => project(vertex.x,vertex.y))
    slopeStart = Math.min(...projections)
    risePerMeter = roofHeight / Math.max(.1,Math.max(...projections)-slopeStart)
  }
  const roofY = (x: number, z: number) => risePerMeter
    ? Math.max(base+elevation+.04,top-(project(x,z)-slopeStart)*risePerMeter) : top
  const normalLength = Math.hypot(risePerMeter,1)
  const pitchedGlass = style === 4 && risePerMeter > 0
  const roofNormal: Normal = risePerMeter ? [dx*risePerMeter/normalLength,1/normalLength,dz*risePerMeter/normalLength] : UP
  const projections = ridge ? vertices.map(point => project(point.x,point.y)) : []
  const maximum = ridge ? Math.max(...projections) : 0
  const minimum = ridge ? Math.min(...projections) : 0
  const middle = (minimum+maximum)*.5
  const halfSpan = Math.max(.1,(maximum-minimum)*.5)
  const ridgeSlope = ridgeHeight/halfSpan
  const ridgeY = (distance: number) => top+ridgeHeight*Math.max(0,1-Math.abs(distance)/halfSpan)
  const sideOf = (point: Vector2) => project(point.x,point.y)-middle
  const roofUv = (point:Vector2):UV => [point.x*dz-point.y*dx,project(point.x,point.y)]
  function roofTriangle(a:Vector2,b:Vector2,c:Vector2,normal:Normal,heightAt:(x:number,z:number)=>number) {
    batch.tri([a.x,heightAt(a.x,a.y),a.y],[b.x,heightAt(b.x,b.y),b.y],[c.x,heightAt(c.x,c.y),c.y],
      roof,normal,pitchedGlass ? 17 : 2,pitchedGlass ? style : roofMaterial,
      roofMaterial && !pitchedGlass ? [roofUv(a),roofUv(b),roofUv(c)] : undefined)
  }
  if (dome) {
    const cover = color('#628e83')
    const sides = 24
    const rx = (xmax-xmin)*.5, rz = (zmax-zmin)*.5
    const vertex = (around: number, level: number): Vertex => {
      const u = around/sides*Math.PI*2, v = level/7*Math.PI*.5
      return [centerX+Math.cos(u)*rx*Math.cos(v),top+Math.sin(v)*roofHeight,centerZ+Math.sin(u)*rz*Math.cos(v)]
    }
    for (let j = 0; j < 7; j++) {
      for (let i = 0; i < sides; i++) {
        const a = vertex(i,j), b = vertex(i+1,j), c = vertex(i+1,j+1), d = vertex(i,j+1)
        const dir = new Vector3(a[0]-centerX,a[1]-top,a[2]-centerZ).normalize()
        batch.quad(a,b,c,d,cover,[dir.x,dir.y,dir.z],2)
      }
    }
  }
  let mansardCap = vertices
  if (mansard) {
    const center = new Vector2(0,0)
    for (const point of vertices) center.add(point)
    center.multiplyScalar(1/vertices.length)
    mansardCap = vertices.map(point => point.clone().lerp(center,.30))
    const capAt = (point: Vector2): Vertex => [point.x, top+modeledRoofRise, point.y]
    for (let i=0;i<vertices.length;i++) {
      const j=(i+1)%vertices.length
      const a=vertices[i], b=vertices[j], c=mansardCap[j], d=mansardCap[i]
      const along = new Vector3(b.x-a.x,0,b.y-a.y)
      const slope = new Vector3(d.x-a.x,modeledRoofRise,d.y-a.y)
      const normal = along.cross(slope).normalize()
      if(normal.y<0) normal.negate()
      batch.quad([a.x,top,a.y],[b.x,top,b.y],capAt(c),capAt(d),roof,[normal.x,normal.y,normal.z],2,2)
    }
  }
  for (const [ia, ib, ic] of faces) {
    const a = mansardCap[ia], b = mansardCap[ib], c = mansardCap[ic]
    if (mansard) {
      roofTriangle(a,b,c,UP,()=>top+modeledRoofRise)
      continue
    }
    if (!ridge) {
      roofTriangle(a,b,c,roofNormal,interior ? ()=>top-studentUnionRoofRise : roofY)
      continue
    }
    // Split the planar footprint triangles at the ridge before lifting them.
    const face = [a,b,c]
    for (const side of [-1,1]) {
      const clipped: Vector2[] = []
      for (let i=0;i<3;i++) {
        const point=face[i], next=face[(i+1)%3]
        const from=sideOf(point), to=sideOf(next)
        if (side*from>=0) clipped.push(point)
        if (from*to<0) clipped.push(point.clone().lerp(next,from/(from-to)))
      }
      const length = Math.hypot(ridgeSlope,1)
      const n:Normal = [side*dx*ridgeSlope/length,1/length,side*dz*ridgeSlope/length]
      for (let i=1;i<clipped.length-1;i++) {
        roofTriangle(clipped[0],clipped[i],clipped[i+1],n,(x,z)=>ridgeY(project(x,z)-middle))
      }
    }
  }
  if (interior) studentUnionPenthouse(batch,top)
  if (centralLibrary) {
    const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
    drawCentralLibraryEntry(batch,top,terrain)
    drawLibraryLobby(batch,terrain,libraryLobbySignIndex(geo.data.storefronts?.length ?? 0))
    drawLibraryReadingRooms(batch,terrain,libraryReadingSignIndex(geo.data.storefronts?.length ?? 0))
    drawLibraryUpperFloors(batch,terrain,librarySecondSignIndex(geo.data.storefronts?.length ?? 0))
  }
  if (politicsHall) kuPoliticsRoof(batch,top)
  for (const ring of polygon) {
    let area = 0
    for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) area += ring[j] * ring[i + 1] - ring[i] * ring[j + 1]
    const orientation = (area > 0 ? 1 : -1) * (ring === polygon[0] ? 1 : -1)
    for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
      const x = ring[j], z = ring[j + 1], qx = ring[i], qz = ring[i + 1]
      const width = Math.hypot(qx - x, qz - z)
      if (width < .055) continue
      const normal: Normal = [(qz - z) / width * orientation, 0, (x - qx) / width * orientation]
      if (ridge) {
        // Build the upper solid wall using the same break point as the roof.
        const gable=orangeBrick ? color('#af8366') : finish
        const gableMaterial=orangeBrick ? 23 : 6
        const gableStyle=orangeBrick ? 1.32 : 0
        const from=project(x,z)-middle, to=project(qx,qz)-middle
        const upperLeft=ridgeY(from), upperRight=ridgeY(to)
        if (from*to<0) {
          const t=from/(from-to)
          const mid:Vertex=[x+(qx-x)*t,top,z+(qz-z)*t]
          const peak:Vertex=[mid[0],top+roofHeight,mid[2]]
          batch.quad([x,top,z],mid,peak,[x,upperLeft,z],gable,normal,gableMaterial,gableStyle)
          batch.quad(mid,[qx,top,qz],[qx,upperRight,qz],peak,gable,normal,gableMaterial,gableStyle)
        } else if (Math.max(upperLeft,upperRight)>top+.035) {
          batch.quad([x,top,z],[qx,top,qz],[qx,upperRight,qz],[x,upperLeft,z],gable,normal,gableMaterial,gableStyle)
        }
      }
      const bottom = elevation ? base+elevation : Math.min(base, geo.rawHeight((x + qx) * .5, (z + qz) * .5) - .5)
      if (bottom >= top-.03) continue
      if (seyeong) {
        if (normal[2]>.94 && x>=seyeongEnd[0][0] && qx<=seyeongEnd[1][0] && z>-225 && qz>-225) {
          if (x===seyeongEnd[0][0]) {
            const a=project(...seyeongEnd[0]),b=project(...seyeongEnd[1])
            drawSeyeongEnd(batch,bottom,top,(middle-a)/(b-a),(s,t)=>ridgeY(project(s,t)-middle))
          }
        } else {
          seyeongRoadWall(batch,new Wall(batch,[x,bottom,z],[qx,bottom,qz],normal,top-bottom),[x,z],[qx,qz],bottom)
        }
        continue
      }
      if (jongamShop) {
        const ground=geo.meshHeight((x+qx)*.5+normal[0]*.16,(z+qz)*.5+normal[2]*.16)
        jongamShopExterior(new Wall(batch,[x,bottom,z],[qx,bottom,qz],normal,top-bottom),jongamShop,bottom,ground,
          geo.data.storefronts?.length ?? 0)
        continue
      }
      if (name===jongamJunctionBrickHouse && geo.data.id==='korea-university') {
        const foot=geo.meshHeight((x+qx)*.5+normal[0]*.16,(z+qz)*.5+normal[2]*.16)-bottom
        jongamJunctionHomeWall(new Wall(batch,[x,bottom,z],[qx,bottom,qz],normal,top-bottom),foot)
        continue
      }
      if (alleyHome) {
        const foot=geo.meshHeight((x+qx)*.5+normal[0]*.16,(z+qz)*.5+normal[2]*.16)-bottom
        jongamAlleyHomeWall(new Wall(batch,[x,bottom,z],[qx,bottom,qz],normal,top-bottom),alleyHome,foot,(x+qx)*.5)
        continue
      }
      if (politicsHall) {
        const wall=new Wall(batch,[x,bottom,z],[qx,bottom,qz],normal,top-bottom)
        const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
        const entrance=politicsEntrances.findIndex(entry=>Math.hypot(entry.start[0]-x,entry.start[1]-z)<.2 &&
          Math.hypot(entry.end[0]-qx,entry.end[1]-qz)<.2)
        const grade = entrance < 0 ? terrain((x+qx)*.5,(z+qz)*.5) : politicsTreadHeight(politicsEntrances[entrance],0,terrain)
        const firstFloor = politicsTreadHeight(politicsEntrances[0],0,terrain)
        const groundAt=(u:number)=>terrain(x+(qx-x)*u/width,z+(qz-z)*u/width)-bottom
        kuPoliticsWall(wall,grade-bottom,firstFloor-bottom,entrance,(geo.data.storefronts?.length ?? 0)+politicsSignOffset,groundAt)
        continue
      }
      if (geo.data.id === 'korea-university' && name === kuInternationalHall) {
        const wall=new Wall(batch,[x,bottom,z],[qx,bottom,qz],normal,top-bottom)
        const eastFacing=normal[0]>.63 && normal[2]>.45
        if(eastFacing && width>30 && z+qz>350)internationalFront(batch,wall,top,geo)
        else if(x===-436.8 || x===-429.1)internationalCorner(wall,x===-429.1)
        else kuInternationalWall(wall,eastFacing,floors)
        continue
      }
      if (jongamCoffee) {
        kuJongamCoffeeWall(new Wall(batch,[x,bottom,z],[qx,bottom,qz],normal,top-bottom),
          (x+qx)*.5,(z+qz)*.5,bottom,kuJongamCoffeeSignIndex(geo.data.storefronts?.length ?? 0))
        continue
      }
      if (asiatic) {
        asiaticWall(new Wall(batch,[x,bottom,z],[qx,bottom,qz],normal,top-bottom),(x+qx)*.5,(z+qz)*.5,bottom,
          asiaticSignIndex(geo.data.storefronts?.length ?? 0))
        continue
      }
      if (oldLaw) {
        kuOldLawWall(new Wall(batch,[x,bottom,z],[qx,bottom,qz],normal,top-bottom),bottom,oldLawSignIndex(geo.data.storefronts?.length ?? 0))
        continue
      }
      if(geo.data.id==='korea-university' && name===educationMainName){
        if(educationMainFrontEndpoint(x,z)) drawEducationMainFront(batch,bottom,top)
        else if(!educationMainFrontJoint(x,z)){
          const east=normal[0]>.58 && normal[2]>.52
          drawEducationMainSide(new Wall(batch,[x,bottom,z],[qx,bottom,qz],normal,top-bottom),bottom,east)
        }
        continue
      }
      if(geo.data.id==='korea-university' && name===educationNewName){
        if(isEducationNewFront(x,z)) educationNewFront(batch,bottom,top)
        else if(!isEducationNewFrontJoint(x,z)) {
          educationNewFlank(new Wall(batch,[x,bottom,z],[qx,bottom,qz],normal,top-bottom),width>=6.1)
        }
        continue
      }
      if (geo.data.id==='korea-university' && name===unchouName) {
        const wall=new Wall(batch,[x,bottom,z],[qx,bottom,qz],normal,top-bottom)
        if(isUnchouUpperWestEdge([x,z],[qx,qz]) || isUnchouUpperEastEdge([x,z],[qx,qz])) {
          drawUnchouUpperWall(wall,[x,z],bottom,geo.data.storefronts?.length ?? 0)
          continue
        }
        if(drawUnchouWall(wall,[x,z],[qx,qz],bottom)) continue
      }
      if (centralLibrary || (geo.data.id === 'korea-university' && (name === kuCjLawHall || name===kuNewLawHall))) {
        const wall = new Wall(batch,[x,bottom,z],[qx,bottom,qz],normal,top-bottom)
        if (centralLibrary) {
          const west=libraryWestFace([x,z],[qx,qz])
          if (west) libraryWestWall(wall,west,Math.hypot(x+157.1,z+109.5)<.2)
          else kuCentralLibraryWall(wall,[x,z],[qx,qz])
        }
        else if (name===kuNewLawHall) kuNewLawWall(wall)
        else if (!drawCjNorthWall(wall,[x,z],[qx,qz],bottom)) kuCjLawWall(wall,(z+qz)*.5,bottom,kuLawCafeSignIndex(geo.data.storefronts?.length ?? 0),shopGlazing)
        continue
      }
      if (geo.data.id==='korea-university' && name===marniBuilding) {
        kuMarniWall(new Wall(batch,[x,bottom,z],[qx,bottom,qz],normal,top-bottom),geo,bottom,marniSignIndex(geo.data.storefronts?.length ?? 0),shopGlazing)
        continue
      }
      if (geo.data.id==='korea-university' && name===mammothBuilding) {
        const signIndex=(geo.data.storefronts?.length ?? 0)+koreaUniversityLabels.length+kuPrintSigns.length+kuDarlingSigns.length
        kuMammothWall(new Wall(batch,[x,bottom,z],[qx,bottom,qz],normal,top-bottom),geo,bottom,signIndex,shopGlazing)
        continue
      }
      if (geo.data.id==='korea-university' && name===darlingName) {
        const signIndex=(geo.data.storefronts?.length ?? 0)+koreaUniversityLabels.length+kuPrintSigns.length
        kuDarlingWall(new Wall(batch,[x,bottom,z],[qx,bottom,qz],normal,top-bottom),geo,bottom,signIndex)
        continue
      }
      if (geo.data.id==='korea-university' && name===printHouseName) {
        const signIndex=(geo.data.storefronts?.length ?? 0)+koreaUniversityLabels.length
        kuPrintHouseWall(new Wall(batch,[x,bottom,z],[qx,bottom,qz],normal,top-bottom),geo,bottom,signIndex,shopGlazing)
        continue
      }
      if (geo.data.id === 'korea-university' && name === kuLanguageCenter) {
        const centerX = (x+qx)*.5
        const centerZ = (z+qz)*.5
        const ground = geo.meshHeight(centerX+normal[0]*.3,centerZ+normal[2]*.3)
        const count=geo.data.storefronts?.length ?? 0
        kuLanguageCenterWall(new Wall(batch,[x,bottom,z],[qx,bottom,qz],normal,top-bottom),
          centerX,centerZ,ground-bottom,bottom,kuLanguageSignIndex(count),anamSign('languageAnniversary',count))
        continue
      }
      if (geo.data.id === 'korea-university' && name === kuLyceumName) {
        if(Math.hypot(x-8.9,z+3.2)<.12 && Math.hypot(qx-20.4,qz+15.2)<.12) {
          const floor=lyceumPorch.floor
          const facade=new Wall(batch,[x,floor,z],[qx,floor,qz],normal,top-floor)
          stationLyceumFront(batch,facade,anamSign('lyceumUrl',geo.data.storefronts?.length ?? 0))
          drawLyceumAtrium(batch,facade,geo.data.storefronts?.length ?? 0)
          stationGlassLink(batch)
          continue
        }
        const groundA = Math.min(base,geo.meshHeight(x,z)-.27)
        const groundB = Math.min(base,geo.meshHeight(qx,qz)-.27)
        if (groundA<base || groundB<base) {
          batch.quad([x,groundA,z],[qx,groundB,qz],[qx,base,qz],[x,base,z],
            color('#a19f94'),normal,21,1,width,base-Math.min(groundA,groundB))
        }
        const wall = new Wall(batch,[x,base,z],[qx,base,qz],normal,top-base)
        const signIndex = (geo.data.storefronts?.length ?? 0)+democracyPlazaLabels.length
        const ground = geo.meshHeight((x+qx)*.5+normal[0],(z+qz)*.5+normal[2])
        if(Math.hypot(qx-8.9,qz+3.2)<.12) {
          const l=width-9.76,r=width-5.88
          linkPortal(wall,base,l,r)
          for(const [a,b] of [[0,l],[r,width]]) {
            const start:[number,number]=[x+(qx-x)*a/width,z+(qz-z)*a/width]
            const end:[number,number]=[x+(qx-x)*b/width,z+(qz-z)*b/width]
            kuLyceumWall(new Wall(batch,[start[0],base,start[1]],[end[0],base,end[1]],normal,top-base),
              start,end,signIndex,ground-base)
          }
        } else kuLyceumWall(wall,[x,z],[qx,qz],signIndex,ground-base)
        continue
      }
      const atA = roofY(x,z), atB = roofY(qx,qz)
      if (marketFront && ring === polygon[0]) inheonAwning(batch,geo,[x,base,z],[qx,base,qz],normal)
      if (geo.data.id === 'korea-university' && isDemocracyPlazaBuilding(name)) {
        if (bottom < base) batch.quad([x,bottom,z],[qx,bottom,qz],[qx,base,qz],[x,base,z],finish,normal,20)
        democracyPlazaBuildingWall(batch,name,[x,base,z],[qx,base,qz],normal,top,geo.data.storefronts?.length ?? 0,shopGlazing)
        continue
      }
      if (name === naksFuelOffice.name) {
        if (bottom<base) batch.quad([x,bottom,z],[qx,bottom,qz],[qx,base,qz],[x,base,z],finish,normal,6)
        naksFuelOfficeWall(new Wall(batch,[x,base,z],[qx,base,qz],normal,top-base),geo.data.storefronts?.length ?? 0)
        continue
      }
      if (name === naksAlleyShopName) {
        naksAlleyShopWall(batch,[x,bottom,z],[qx,bottom,qz],normal,base,top)
        continue
      }
      if (marketClinic) {
        batch.quad([x,bottom,z],[qx,bottom,qz],[qx,base,qz],[x,base,z],finish,normal,6)
        inheonClinicWall(batch,[x,base,z],[qx,base,qz],normal,top,floors)
        continue
      }
      if (name === naksBakeryName) {
        if (bottom<base) batch.quad([x,bottom,z],[qx,bottom,qz],[qx,base,qz],[x,base,z],finish,normal,6)
        naksBakeryFacade(batch,[x,base,z],[qx,base,qz],normal,top,geo.data.storefronts?.length ?? 0,shopGlazing)
        continue
      }
      if (geo.data.id==='korea-university' && (name===dormCornerHouse || name===dormGuardhouse)) {
        dormApproachBuilding(batch,name,[x,base,z],[qx,base,qz],normal,top,bottom-base,geo.data.storefronts?.length ?? 0)
        continue
      }
      if (geo.data.id==='korea-university' && isAnamSouthFrontage(name)) {
        anamSouthFrontage(name,batch,shopGlazing,[x,base,z],[qx,base,qz],normal,top-base,bottom-base,geo.data.storefronts?.length ?? 0,anamShop)
        continue
      }
      if (geo.data.id==='korea-university' && isGaeunsaShopFrontage(name)) {
        gaeunsaShopFacade(batch,shopGlazing,name,[x,base,z],[qx,base,qz],normal,top-base,bottom-base,geo.data.storefronts?.length ?? 0,anamShop)
        continue
      }
      if (geo.data.id==='korea-university' && name===oozyAddress) {
        gaeunsaCafeWall(batch,shopGlazing,[x,base,z],[qx,base,qz],normal,top-base,bottom-base,geo.data.storefronts?.length ?? 0,anamShop)
        continue
      }
      if (anamShop && normal[0]<-.95 && Math.hypot(qx-anamShop.x,qz-anamShop.z)<.025) {
        orinaldakFrontage(batch,shopGlazing,geo,anamShop,bottom,top)
        continue
      }
      if (geo.data.id==='korea-university' && isYeopsariFrontage(name)) {
        yeopsariFrontage(batch,shopGlazing,name,[x,base,z],[qx,base,qz],normal,top-base,bottom-base,geo.data.storefronts?.length ?? 0,anamShop)
        continue
      }
      if (geo.data.id==='korea-university' && name===dormHillBrick) {
        anamBuildingFront(batch,[x,base,z],[qx,base,qz],normal,top,bottom-base)
        continue
      }
      if(neighbour){
        neighbourWall(new Wall(batch,[x,base,z],[qx,base,qz],normal,top-base),neighbour,floors,bottom-base,x,z,qx,qz,base)
        continue
      }
      if (anamLandmark) {
        const face = new Wall(batch,[x,base,z],[qx,base,qz],normal,top-base)
        if(name===hwajeongGym)gymWall(face,bottom-base)
        else dormWall(face,name===oldDorm,x,qx,base,geo.data.storefronts?.length ?? 0)
        continue
      }
      if (modeledFacade) {
        if (bottom < base-.015) {
          batch.quad([x,bottom,z],[qx,bottom,qz],[qx,base,qz],[x,base,z],finish,normal,6)
        }
        const facadeBase=dongaUpper ? bottom : base
        gwanakWall(batch,name,[x,facadeBase,z],[qx,facadeBase,qz],normal,top,floors,geo.data.storefronts?.length ?? 0,shopGlazing)
        continue
      }
      if (style === 14) {
        const frame = color('#4a514e')
        const at = (u:number,y:number,depth:number): Vertex => [
          x+(qx-x)*u+depth*normal[0],y,z+(qz-z)*u+depth*normal[2],
        ]
        batch.quad(at(0,bottom,0),at(1,bottom,0),at(1,atB,0),at(0,atA,0),finish,normal,21,.7,width,atA-bottom)
        batch.quad(at(0,top-.19,.036),at(1,top-.19,.036),at(1,top-.035,.036),at(0,top-.035,.036),frame,normal,6)
        if (width>5.4) {
          const door = .52/width
          const vent = .40/width
          batch.quad(at(.5-door,bottom,.041),at(.5+door,bottom,.041),at(.5+door,base+2.21,.041),at(.5-door,base+2.21,.041),frame,normal,6)
          batch.quad(at(.21-vent,top-.71,.014),at(.21+vent,top-.71,.014),at(.21+vent,top-.47,.014),at(.21-vent,top-.47,.014),frame,normal,20)
        }
        continue
      }
      const spacing = style === 3 ? 5.1 : style === 4 || style === 12 ? 1.65 : style === 8 ? 8 : 3.15
      const pattern = Math.max(1,Math.round(width/spacing))
      let wallStart = bottom
      if (style === 4 && building[3] === 5 && !elevation && Math.min(atA,atB) > base+10.2) {
        wallStart = base+10
        batch.quad([x,bottom,z],[qx,bottom,qz],[qx,wallStart,qz],[x,wallStart,z],
          finish,normal,18,style,Math.max(1,Math.round(width/2.55)),1)
      }
      const repeats = Math.max(1,floors-(wallStart>bottom?1:0))/(top-wallStart)
      batch.quad([x,wallStart,z], [qx,wallStart,qz], [qx,atB,qz], [x,atA,z],
        finish, normal, 1, style, pattern, (atB-wallStart)*repeats, (atA-wallStart)*repeats)
      if (style === 8 && width > 8) {
        const aluminum = color('#c5cbc9')
        for (let floor = 1; floor < 8; floor++) {
          const y = bottom + (top-bottom)*floor/8
          const face = (s: number, lift: number, distance: number): Vertex => [
            x+(qx-x)*s+normal[0]*distance, y+lift, z+(qz-z)*s+normal[2]*distance,
          ]
          batch.quad(face(0,0,.72),face(1,0,.72),face(1,.64,.72),face(0,.64,.72),aluminum,normal,6)
          batch.quad(face(0,.64,.03),face(0,.64,.72),face(1,.64,.72),face(1,.64,.03),aluminum,UP,6)
        }
      }
    }
  }
}

const shopFrame = color('#33393a')
const shopStone = color('#7e7c73')
const shopGlass = color('#425553')
const shopWhite = color('#fff')

function storefrontMesh(batch: GeometryBatch, geo: Geography, shop: Storefront, index: number) {
  const [x,z,nx,nz,width,storey,,name] = shop
  if (geo.data.id==='korea-university' && (name===orinaldakName || name==='별난주점고대점' || name==='백억커피안암점')) return
  const span = width*.475
  const ground = geo.meshHeight(x,z) + .015
  const normal: Normal = [nx,0,nz]
  const p = (along: number, height: number, depth: number): Vertex => [
    x+along*nz+nx*depth, ground+height, z-along*nx+nz*depth,
  ]
  const panel = (a: number, b: number, bottom: number, top: number, depth: number, paint: Color, kind = 6, style = 0, u = 1) => {
    batch.quad(p(a,bottom,depth),p(b,bottom,depth),p(b,top,depth),p(a,top,depth),paint,normal,kind,style,u,1)
  }
  const boardBottom = storey*.71, boardTop = storey*.93
  const isAnam = geo.data.id === 'korea-university'
  const surround = isAnam && name === 'OLIVE YOUNG' ? color('#79776f') : shopFrame
  panel(-span,span,.02,boardTop,.08,surround)
  panel(-span,span,.02,.23,.105,shopStone)

  panel(-span+.17,span-.17,.25,boardBottom-.11,.105,shopGlass,16,index,Math.max(2,Math.round(width/1.4)))
  if (surround !== shopFrame) {
    // Visible entry jambs and threshold, with the existing storefront glass material.
    const entrance = span*.53
    for (const offset of [-.62,.62]) {
      panel(entrance+offset-.038,entrance+offset+.038,.08,boardBottom-.16,.146,surround)
    }
    panel(entrance-.62,entrance+.62,.07,.12,.15,surround)
  }
  panel(-span+.05,span-.05,boardBottom+.035,boardTop-.035,.13,shopWhite,15,index)
}

function surfacePatch(batch: GeometryBatch, geo: Geography, type: number, polygon: Polygon) {
  const { faces, vertices } = triangulate(polygon)
  const pigment = landColors[type]
  if (type === 0) {
    const y = geo.waterLevel
    for (const [a, b, c] of faces) {
      const p = vertices[a], q = vertices[b], r = vertices[c]
      batch.tri([p.x,y,p.y], [q.x,y,q.y], [r.x,y,r.y], pigment, UP, 3)
    }
    return
  }
  const parkPaving = type === 6
  const lift = parkPaving ? .084 : .032 + type * .004
  for (const [a, b, c] of faces) {
    const p = vertices[a], q = vertices[b], r = vertices[c]
    fitToTerrain(batch,geo,[[p.x,p.y],[q.x,q.y],[r.x,r.y]],lift,pigment,parkPaving ? 8 : 0)
  }
}

const butcherCut=shopTerrainOpening(butcherRow,.04,butcherWidth-.04,.04,butcherDepth-.04)
// The diagonal shop door follows u + d = cut.
{
  const {x,z,ax,az}=butcherRow
  const nx=ax+az,nz=az-ax
  butcherCut.planes.push([nx,nz,nx*x+nz*z+butcherBevel+.06])
}
const monthlyCut=shopTerrainOpening(monthlyFrame,.04,13.52,.04,18.51)
monthlyCut.planes.push([-1,-1,-monthlyFrame.x-monthlyFrame.z+3.55])
const openingCache = new WeakMap<Geography,{bounds: Bounds; planes: [number,number,number][]}[]>()

function terrainOpenings(geo: Geography) {
  let openings = openingCache.get(geo)
  if (openings) return openings
  openings = Array.from(entranceStairs(geo).values())
  if (geo.data.id==='korea-university') openings.push(
    ...scienceOpenings,
    ...Array.from(rooms27.values(),front=>shopTerrainOpening(front,.04,front.plan.right+.09,.035,front.plan.depth+.1)),
    shopTerrainOpening(rampFrame,rampCenter-rampHalf-.036,rampCenter+rampHalf+.036,rampEntry,21.43),
    ...futureSunkenCuts.map(([l,r,n,f])=>shopTerrainOpening(futureSunkenFrame,l,r,n,f)),
    bonCut,
    shopTerrainOpening(polarisRow,.044,polarisWidth-.044,.044,polarisDepth-.044),
    shopTerrainOpening(pubRow,.044,pubWidth-.044,.044,pubDepth-.044),
    shopTerrainOpening(yardRow,0,yardWidth,0,yardDepth),
    shopTerrainOpening(insaengRow,.044,width24-.044,.044,depth24-.044),
    shopTerrainOpening(moiritaRow,.044,width20-.044,.044,depth20-.044),
    shopTerrainOpening(indiyaRow,.044,indiyaWidth-.044,.044,indiyaDepth-.044),
    shopTerrainOpening(palosRow,.044,palosWidth-.044,.044,palosDepth-.044),
    shopTerrainOpening(baguetteRow,.044,bakeryWidth-.044,.044,bakeryDepth-.044),
    shopTerrainOpening(ttoryeotRow,.044,ttoryeotWidth-.044,.044,ttoryeotDepth-.044),
    shopTerrainOpening(cherryRow,.044,cherryWidth-.044,cherryCut+.044,cherryDepth-.044),
    shopTerrainOpening(cherryRow,cherryCore+.043,cherryWidth-.044,.044,cherryCut+.045),
    shopTerrainOpening(hubRow,.047,hubWidth-.047,.048,hubDepth-.048),
    shopTerrainOpening(pochaRow,1.095,2.342,.424,7.761),
    shopTerrainOpening(pochaRow,2.301,3.771,5.948,7.752),
    shopTerrainOpening(pochaRow,3.703,12.129,2.807,11.033),
    shopTerrainOpening(baskinRow,.04,width31-.04,.04,depth31-.04),
    shopTerrainOpening(ediyaRow,.04,width35-.04,.04,depth35-.04),
    shopTerrainOpening(frankRow,.043,width37-.043,.04,depth37-.04),
    shopTerrainOpening(isaacRow,.044,9.228,.041,11.537),
    shopTerrainOpening(isaacRow,9.21,11.8,2.603,11.537),
    shopTerrainOpening(row45,.04,15.36,.04,14.5),
    shopTerrainOpening(bevelRow,.01,3.41,.04,1.73),
    butcherCut,
    shopTerrainOpening(row81,.04,17.96,.04,10.91),
    shopTerrainOpening(salmonRow,.04,12.28,.04,7.566),
    shopTerrainOpening(row49,13.723,16.741,3.01,11.387),
    shopTerrainOpening(woonRow,5.89,7.92,.04,7.853),
    shopTerrainOpening(woonRow,7.89,10.68,.04,9.06),
    shopTerrainOpening(octRow,.04,8.41,.04,10.73),
    shopTerrainOpening(octRow,8.39,10.8,2.42,10.73),
    shopTerrainOpening(hotRow,.04,10.33,.04,10.4),
    shopTerrainOpening(curryRow,.04,10.33,.04,10.4),
    shopTerrainOpening(row47,.04,11.11,.04,10.17),
    shopTerrainOpening(row51,.04,18.61,.04,13.38),
    shopTerrainOpening(sevenFrame,.05,9.92,.05,11.64),
    monthlyCut,
    shopTerrainOpening(langFrame,.06,15.04,.04,20.73),
    shopTerrainOpening(langFrame,15.04,18.16,3.14,20.73),
    shopTerrainOpening(samsung,.08,18.72,.035,13.44),
    shopTerrainOpening(samsung,18.72,21.17,2.45,13.44),
    shopTerrainOpening(coffeeDiagonal,.07,diagWidth-.07,.04,4.13),
    shopTerrainOpening(coffeeFrame,.08,6.08,7.58,17.01),
    shopTerrainOpening(coffeeFrame,6.14,11.66,.05,6.1),
    shopTerrainOpening(coffeeFrame,13.66,23.64,.05,9.94),
    shopTerrainOpening(center,2.11,12.09,.04,6.12),
    shopTerrainOpening(fiveFrame,.055,17.45,.055,18.55),
    shopTerrainOpening(fiveFrame,-5.4,-.05,.055,7.74),
    shopTerrainOpening(artbox,.06,16.44,.04,11.62),
    shopTerrainOpening(pub,pub.plan.left,pub.plan.right,0,pub.plan.depth),
    shopTerrainOpening(shabu,-1.65,.18,-.48,4.04),
    shopTerrainOpening(shabu,.16,6.19,.08,14.02),
    shopTerrainOpening(sangun,.19,10.05,.052,6.51),
    shopTerrainOpening(sangun,.35,10.05,6.5,11.97),
    shopTerrainOpening(sangun,.58,7.55,11.96,16.3),
    shopTerrainOpening(row138Frame,67.77,97.93,-5.77,-.01),
    shopTerrainOpening(row138Frame,.09,61.63,-5.77,-.01),
    shopTerrainOpening(kebyFrame,.01,kebyWidth-.01,-8.82,-.01),
    shopTerrainOpening(northFrame,row162.salonLeft+.035,row162.salonRight-.035,row162.front+.02,row162.front+row162.depth-.04),
    shopTerrainOpening(northFrame,suhwoo.left+.04,suhwoo.right-.04,suhwoo.front+.03,suhwoo.front+suhwoo.depth-.04),
    ...stationRoadRanges.map(([l,r])=>shopTerrainOpening(northFrame,-r+.01,-l-.01,-5.59,-.01)),
    shopTerrainOpening(northFrame,stationUnits[0].a+.01,-.01,-5.59,-.01),
    shopTerrainOpening(printLaneFrame(),gateRowWidth+.01,printLaneEnd-.01,-5.59,-.01),
    campusTerrainOpening(hyundaiCut),
    campusTerrainOpening(hallCut),
    shopTerrainOpening(lyceumFrame,poscoLounge.west-.15,poscoLounge.east,poscoLounge.front,poscoLounge.back),
    shopTerrainOpening(lyceumFrame,lyceumPorch.left,lyceumPorch.right,0,lyceumPorch.depth),
    shopTerrainOpening(lyceumFrame,atrium.left,atrium.right,atrium.front,atrium.back),
    shopTerrainOpening(lyceumFrame,lyceumLobby.left,lyceumLobby.right,lyceumPorch.depth,lyceumLobby.back))
  if (geo.data.id==='korea-university') openings.push(shopTerrainOpening(suite,.04,17.46,.04,13.96),...campusTerrainOpenings(),studentUnionForecourtOpening,politicalParkingOpening,politicalTerraceOpening,dakjangExitOpening,exitOneInclineOpening,exitOneTerraceOpening,newLawStairOpening,...libraryFirstFloorTerrainOpenings,alumniFloorOpening,...crimsonTerrainOpening,...haesongCuts,...centennialOpenings,kuMonumentOpening,tigerOpening,darlingOpening,mammothOpening,marniOpening,...todamOpenings,jeongOpening,bohemianOpening,...sobaOpenings,...printOpenings,...kuStreamOpenings,...hanaGsOpenings,...woodangLobbyTerrainOpenings,...kuLanguageParkingCuts,unchouEntranceOpening,sportsTerrainOpening,...inchonBasinOcclusion(),...inchonRockOpenings(),sudangTennisOpening(),...mainServiceTerrainOpenings,squirrelStairOpening,...rearSixOpenings,alphaTerrainOpening,fromzeroOpening)
  if (geo.data.id==='korea-university') {
    openings.push(forestOpening)
    for(const flights of geo.footFlights.values())openings.push(...flights)
    openings.push(garageOpening)
    const {left,right,near,far}=achimBasementCut
    openings.push(shopTerrainOpening(achimBasementCut,left,right,near,far))
    for(const [left,right,near,far] of dolchaeIiTerrainCuts) {
      openings.push(shopTerrainOpening(pacemFrontFrame,left,right,near,far))
    }
  }
  if (geo.donglimLensme) {
    const {left,right,depth}=geo.donglimLensme.plan
    openings.push(donglimTerrainOpening(geo.donglimLensme,left,right,0,depth))
    for(const {left:l,right:r,near,far} of [
      donglimAgu.hall,donglimAgu.room,
      {left:donglimGukbap.left,right:donglimGukbap.right,near:-.75,far:donglimGukbap.depth},
    ]) {
      openings.push(donglimTerrainOpening(geo.donglimLensme,l,r,near,far))
    }
  }
  if (geo.cheongdong) {
    const {left,right,near,far}=hongKongTerrainCut
    openings.push(shopTerrainOpening(geo.cheongdong,left,right,near,far))
  }
  if (geo.haengunShops) {
    for(const {left,right,depth} of [dolSushi,haengunParking]){
      openings.push(shopTerrainOpening(geo.haengunShops,left,right,0,depth))
    }
  }
  if (geo.hansolGarage) {
    const {left,right,depth}=hansolParking
    openings.push(shopTerrainOpening(geo.hansolGarage,left,right,0,depth))
  }
  for(const shop of [geo.evergreenMarket,geo.evergreenAudrey]) {
    if (!shop) continue
    const {left,right,depth}=shop.plan
    openings.push(shopTerrainOpening(shop,left,right,0,depth))
  }
  if (geo.basementMens) {
    const {left,right,depth}=basementMens
    openings.push(shopTerrainOpening(geo.basementMens,left,right,0,depth))
  }
  if (geo.solbatSix) {
    for(const {left,right,depth} of solbatSixParking) {
      openings.push(shopTerrainOpening(geo.solbatSix,left,right,0,depth))
    }
  }
  if (geo.solCity) {
    for(const {left,right,depth} of Object.values(solCityBays)) {
      openings.push(shopTerrainOpening(geo.solCity,left,right,0,depth))
    }
  }
  if (geo.gateEast) {
    for (const {left,right,depth} of [gateGarage,gateRealty]) {
      openings.push(shopTerrainOpening(geo.gateEast,left,right,0,depth))
    }
  }
  if (geo.gateNorth) {
    openings.push(shopTerrainOpening(geo.gateNorth,gateLunaEntry.left,gateLunaEntry.right,0,gateLunaEntry.far))
  }
  if (geo.exitSixCorner) {
    const {left,right,depth}=dongdongDining
    openings.push(shopTerrainOpening(geo.exitSixCorner,left,right,0,depth))
    for(const area of [siloEntry,siloStairs,siloLanding,siloBooth,siloBoothDoor])
      openings.push(shopTerrainOpening(geo.exitSixCorner,area.left,area.right,Math.max(0,area.near),area.far))
  }
  for(const shop of geo.shopsWithTerrainOpenings) {
    const {left,right,depth}=shop.plan
    openings.push(shopTerrainOpening(shop,left,right,0,depth))
    if (geo.data.id==='korea-university' && shop.plan.adjacent) {
      const adjacent=shop.plan.adjacent
      openings.push(shopTerrainOpening(shop,adjacent.left,adjacent.right,0,adjacent.depth))
    }
  }
  for(const front of [geo.hyeongjeFront,geo.burnettFront,geo.tugariFront,geo.bongcheon599Front,geo.bongcheon601Front,geo.bongcheon584Front,geo.bongcheon582Front]) {
    if(front) openings.push(donglimTerrainOpening(front,front.plan.left,front.plan.right,0,front.plan.depth))
  }
  for(const frontage of [geo.wowFront,geo.gopchangFront,geo.samilFront]) {
    if(frontage) {
      const {left,right,depth}=frontage.plan
      openings.push(donglimTerrainOpening(frontage,left,right,.015,depth))
    }
  }
  if(geo.samilFront) for(const bay of samilParking) {
    openings.push(donglimTerrainOpening(geo.samilFront,bay.left,bay.right,.02,bay.depth))
  }
  const donga=geo.dongaFront
  if(donga) for(const room of dongaPublicRooms) {
    openings.push(donglimTerrainOpening(donga,room.left,room.right,.035,room.depth))
  }

  const tapeo=geo.bongcheon580Front
  if(tapeo){
    const {plan}=tapeo
    openings.push(donglimTerrainOpening(tapeo,plan.left,plan.right,.04,1.15))
    const [x,z]=daemyeongParking.start,[endX,endZ]=daemyeongParking.end
    const width=Math.hypot(endX-x,endZ-z)
    const parking={x,z,ax:(endX-x)/width,az:(endZ-z)/width,width}
    for(const bay of daemyeongParking.bays) openings.push(donglimTerrainOpening(parking,bay.left,bay.right,.07,daemyeongParking.depth))
  }
  const frontage=geo.bongcheon597Front
  if(frontage) for(const {left,right,depth} of [saligo,hangukTongdak]) {
    openings.push(donglimTerrainOpening(frontage,left,right,0,depth))
  }
  if (geo.data.id==='nakseongdae') {
    const rear={...kyungdongRear,width:1}
    const {hall,room}=kyungdongF45
    openings.push(donglimTerrainOpening(rear,kyungdongRear.left,kyungdongRear.right,.015,kyungdongRear.depth))
    openings.push(donglimTerrainOpening(rear,hall.left,hall.right,.015,hall.far))
    openings.push(donglimTerrainOpening(rear,room.left,room.right,room.near,room.far))
  }
  openingCache.set(geo,openings)
  return openings
}

function terrainMesh(group: Group, geo: Geography, material: Material) {
  const [xmin,zmin] = geo.data.bounds
  const {columns,rows,dx,dz} = geo.cells
  const size = 28
  const pigment = new Color()
  const stairs = terrainOpenings(geo)
  const terraces = geo.kkachiServiceRoad ? geo.segments.filter(s=>s.road===geo.kkachiServiceRoad && kkachiServiceSpan(s))
    .map(s=>[s.ax-.1,Math.min(s.az,s.bz)-4.5,s.bx+.1,Math.max(s.az,s.bz)+4.5]) : []
  const elevation = (i: number,j: number) =>
    geo.elevationAtVertex(Math.max(0,Math.min(i,columns)),Math.max(0,Math.min(j,rows)))
  for (let z0 = 0; z0 < rows; z0 += size) {
    for (let x0 = 0; x0 < columns; x0 += size) {
      const width = Math.min(size,columns-x0), height = Math.min(size,rows-z0)
      const count = (width+1)*(height+1)
      const positions = new Float32Array(count*3), normals = new Float32Array(count*3)
      const pigments = new Float32Array(count*3)
      const indices = new Uint16Array(width*height*6)
      const openings = stairs.filter(({bounds}) => intersectsXZ(bounds,[
        xmin+x0*dx,zmin+z0*dz,xmin+(x0+width)*dx,zmin+(z0+height)*dz,
      ]))
      const edges = new GeometryBatch()
      let index = 0
      for (let j = 0; j <= height; j++) {
        for (let i = 0; i <= width; i++) {
          const gx = x0+i, gz = z0+j, x = xmin+gx*dx, z = zmin+gz*dz
          const y = elevation(gx,gz)
          const vertex = j*(width+1)+i
          positions.set([x,y,z],vertex*3)
          // Normals sample the original grid across tile boundaries.
          const nx = (elevation(gx-1,gz)-elevation(gx+1,gz))/(2*dx)
          const nz = (elevation(gx,gz-1)-elevation(gx,gz+1))/(2*dz)
          const n = Math.hypot(nx,1,nz)
          normals.set([nx/n,1/n,nz/n],vertex*3)
          const green = Math.min(.82,Math.max(.04,(y-12)/63))
          pigment.copy(baseSoil).lerp(grass,green).multiplyScalar(.93+.12*Math.sin(x*.033)*Math.sin(z*.031))
          if (geo.isWater(x,z)) pigment.lerp(water,.75)
          pigments.set([pigment.r,pigment.g,pigment.b],vertex*3)
          if (i < width && j < height) {
            const south = vertex+width+1
            const cell:Bounds=[x,z,x+dx,z+dz]
            const refinePatch=geo.data.id==='korea-university' && (intersectsXZ(gymGradeBounds,cell) || intersectsXZ(centennialGradeBounds,cell) || intersectsXZ(lawnBounds,cell) || intersectsXZ(fountainBounds,cell))
            const bugaksanPatch=geo.data.id==='korea-university' &&
              (intersectsXZ(bugaksanWallTerrainBounds,cell) || intersectsXZ(cjRoadTerrainBounds,cell))
            if (bugaksanPatch || terraces.some(bounds=>intersectsXZ(bounds,cell))) {
              const steps=bugaksanPatch?28:10
              const patch=(col:number,row:number):Vertex=>{
                const px=x+dx*col/steps,pz=z+dz*row/steps
                return [px,geo.meshHeight(px,pz),pz]
              }
              for(let row=0;row<steps;row++){
                for(let col=0;col<steps;col++){
                  const a=patch(col,row),b=patch(col+1,row),c=patch(col+1,row+1),d=patch(col,row+1)
                  const h=(a[1]+b[1]+c[1]+d[1])*.25
                  pigment.copy(baseSoil).lerp(grass,Math.min(.82,Math.max(.04,(h-12)/63)))
                    .multiplyScalar(.93+.12*Math.sin(x*.033)*Math.sin(z*.031))
                  edges.quad(a,d,c,b,pigment,UP,0)
                }
              }
            } else if (refinePatch || openings.some(({bounds}) => intersectsXZ(bounds,cell))) {
              for (const triangle of [
                [[x,z],[x,z+dz],[x+dx,z]],[[x,z+dz],[x+dx,z+dz],[x+dx,z]],
              ] as GroundPoint[][]) {
                for (const part of outsideCuts(triangle,terrainOpenings(geo))) {
                  groundFan(edges,geo,part,0,pigment,0,refinePatch)
                }
              }
            } else {
              indices.set([vertex,south,vertex+1,south,south+1,vertex+1],index)
              index += 6
            }
          }
        }
      }
      const geometry = new BufferGeometry()
      geometry.setAttribute('position',new BufferAttribute(positions,3))
      geometry.setAttribute('normal',packedVector(normals,true))
      geometry.setAttribute('pigment',packedVector(pigments,false))
      geometry.setAttribute('textureMeters',new BufferAttribute(new Int16Array(count*2),2))
      geometry.setAttribute('detail',new BufferAttribute(new Int16Array(count*2),2))
      geometry.setIndex(new BufferAttribute(indices.subarray(0,index),1))
      geometry.computeBoundingSphere()
      const mesh = new Mesh(geometry,material)
      mesh.name = 'Elevation tile '+x0+'/'+z0
      group.add(mesh)
      edges.finish(group,material,'Elevation tile '+x0+'/'+z0+' stairs')
    }
  }
}

type GroundPoint = [x: number, z: number]

// A large slab may touch hundreds of trim pieces. Only split fragments
// that intersect the current cut, discarding shared edges after each step.
function subtractFloorFaces(face:GroundPoint[],cuts:GroundCut[]) {
  let pieces=[face]
  for(const cut of cuts) {
    const next:GroundPoint[][]=[]
    for(const piece of pieces) {
      if(!intersectsXZ(boundsOf(piece.flat()),cut.bounds) ||
        cut.planes.some(([a,b,c])=>piece.every(([x,z])=>a*x+b*z<=c+1e-8))){
        next.push(piece)
        continue
      }
      let inside=piece
      for(const [a,b,c] of cut.planes){
        const outside=clipPlane(inside,-a,-b,-c)
        if(outside.length>2 && outside.some(([x,z])=>a*x+b*z<c-1e-8))next.push(outside)
        inside=clipPlane(inside,a,b,c)
        if(inside.length<3)break
      }
    }
    pieces=next
  }
  return pieces
}

// Orient the clip polygon counterclockwise and reject edge-only contact.
function separateFaces(t:GroundPoint[],other:GroundPoint[]) {
  const [a,b,c]=t
  if((b[0]-a[0])*(c[1]-a[1])<(b[1]-a[1])*(c[0]-a[0]))t.reverse()
  return t.some(([x,z],i)=>{
    const [u,v]=t[(i+1)%3]
    return other.every(([px,pz])=>(u-x)*(pz-z)-(v-z)*(px-x)<=1e-8)
  })
}

function clipPlane(polygon: GroundPoint[], nx: number, nz: number, c: number) {
  const out: GroundPoint[] = []
  if (!polygon.length) return out
  let start = polygon[polygon.length-1]
  let before = nx*start[0]+nz*start[1]-c
  for (const end of polygon) {
    const after = nx*end[0]+nz*end[1]-c
    if ((before >= 0) !== (after >= 0)) {
      const f = before/(before-after)
      out.push([start[0]+(end[0]-start[0])*f,start[1]+(end[1]-start[1])*f])
    }
    if (after >= 0) out.push(end)
    start = end
    before = after
  }
  return out
}

function intersectsXZ(a: readonly number[],b: readonly number[]) {
  return a[0]<b[2] && a[2]>b[0] && a[1]<b[3] && a[3]>b[1]
}

type GroundCut = {bounds: readonly number[]; planes: readonly (readonly [number,number,number])[]}

function outsideCuts(polygon: GroundPoint[], cuts: readonly GroundCut[], bounds = boundsOf(polygon.flat())) {
  let remains = [polygon]
  for (const cut of cuts) {
    if (!intersectsXZ(bounds,cut.bounds)) continue
    const next: GroundPoint[][] = []
    for (const piece of remains) {
      let inside = piece
      for (const [nx,nz,c] of cut.planes) {
        const outside = clipPlane(inside,-nx,-nz,-c)
        if (outside.length >= 3) next.push(outside)
        inside = clipPlane(inside,nx,nz,c)
        if (inside.length < 3) break
      }
    }
    remains = next
  }
  return remains
}

type SurfaceLift = number | ((x:number,z:number)=>number)

function groundFan(batch: GeometryBatch,geo: Geography,facet: GroundPoint[],lift: SurfaceLift,pigment: Color,kind: number,refine=false) {
  // Cut at the same world grid lines on both sides of every shared edge.
  // Keep the existing holes for the stairs, arcade and underground galleries.
  if(refine){
    const bounds=boundsOf(facet.flat())
    if(intersectsXZ(gymGradeBounds,bounds)){
      for(const [nx,nz,k] of gymGradeLines){
        const offsets=facet.map(([x,z])=>nx*x+nz*z-k)
        if(Math.min(...offsets)>=-.00001 || Math.max(...offsets)<=.00001)continue
        for(const sign of [-1,1]){
          const part=clipPlane(facet,nx*sign,nz*sign,k*sign)
          if(part.length>=3)groundFan(batch,geo,part,lift,pigment,kind,true)
        }
        return
      }
    }
    // The ramp and stair planes already have their exact breaks. Avoid
    // splitting the rest of this elevation cell into two-metre squares.
    if(!intersectsXZ(centennialGradeBounds,bounds) && !intersectsXZ(lawnBounds,bounds) && !intersectsXZ(fountainBounds,bounds))refine=false
  }
  if(refine){
    const bounds=boundsOf(facet.flat())
    // Match the break lines on the grass, paths and road overlays exactly.
    if(intersectsXZ(lawnBounds,bounds) && Math.abs(campusLocal(...facet[0])[1]-lawnToe)<24){
      for(const v of [lawnToe,lawnCrest]){
        const offsets=facet.map(p=>campusLocal(...p)[1]-v)
        if(Math.min(...offsets)>=-.00001 || Math.max(...offsets)<=.00001)continue
        const [x,z]=campusWorld(0,v),[x1,z1]=campusWorld(0,v+1)
        const nx=x1-x,nz=z1-z
        for(const sign of [-1,1]){
          const part=clipPlane(facet,nx*sign,nz*sign,(nx*x+nz*z)*sign)
          if(part.length>=3)groundFan(batch,geo,part,lift,pigment,kind,true)
        }
        return
      }
    }
    for(const axis of [0,1]){
      const lo=bounds[axis],hi=bounds[axis+2]
      const mid=2*Math.round((lo+hi)/4)
      if(mid<=lo+.00001 || mid>=hi-.00001)continue
      for(const sign of [-1,1]){
        const part=clipPlane(facet,axis===0?sign:0,axis===1?sign:0,sign*mid)
        if(part.length>=3)groundFan(batch,geo,part,lift,pigment,kind,true)
      }
      return
    }
  }
  const at = ([x,z]: GroundPoint): Vertex => [x,geo.meshHeight(x,z)+(typeof lift==='number' ? lift : lift(x,z)),z]
  const a = facet[0], first = at(a)
  let prev = facet[1], prior = at(prev)
  for (let i = 2; i < facet.length; i++) {
    const next = facet[i], point = at(next)
    const area = Math.abs((prev[0]-a[0])*(next[1]-a[1])-(prev[1]-a[1])*(next[0]-a[0]))
    if (area >= .00005) batch.tri(first,prior,point,pigment,UP,kind)
    prev = next
    prior = point
  }
}

// Intersect each ribbon with the terrain triangles it crosses. Sampling only its
// corners leaves holes on slopes even when both meshes come from the same DEM.
function fitToTerrain(batch: GeometryBatch, geo: Geography, polygon: GroundPoint[], lift: SurfaceLift, pigment: Color, kind: number) {
  const { columns, rows, dx, dz } = geo.cells
  const [x0,z0] = geo.data.bounds
  const bounds = boundsOf(polygon.flat())
  const [xmin,zmin,xmax,zmax] = bounds
  const ix0 = Math.max(0,Math.floor((xmin-x0)/dx)), ix1 = Math.min(columns-1,Math.floor((xmax-x0)/dx))
  const iz0 = Math.max(0,Math.floor((zmin-z0)/dz)), iz1 = Math.min(rows-1,Math.floor((zmax-z0)/dz))
  for (const surface of outsideCuts(polygon,terrainOpenings(geo),bounds)) {
    for (let iz = iz0; iz <= iz1; iz++) {
      for (let ix = ix0; ix <= ix1; ix++) {
        const x = x0+ix*dx, z = z0+iz*dz
        const base = clipPlane(clipPlane(clipPlane(clipPlane(surface,1,0,x),-1,0,-x-dx),0,1,z),0,-1,-z-dz)
        if (base.length < 3) continue
        const diagonal = x/dx + z/dz + 1
        const low = clipPlane(base,-1/dx,-1/dz,-diagonal)
        const high = clipPlane(base,1/dx,1/dz,diagonal)
        for (const facet of [low,high]) {
          if (facet.length >= 3) groundFan(batch,geo,facet,lift,pigment,kind,
            geo.data.id==='korea-university' && [gymGradeBounds,centennialGradeBounds,lawnBounds,fountainBounds].some(b=>intersectsXZ(b,[x,z,x+dx,z+dz])))
        }
      }
    }
  }
}

// One index per coplanar layer, shared across tile boundaries. Subtract earlier
// footprints in XZ before terrain triangulation instead of relying on draw order.
class GroundCoverage {
  private readonly grid = new Grid<GroundCut & {outline:GroundPoint[]}>(16)

  uncovered(outline: GroundPoint[], register=false) {
    const bounds = boundsOf(outline.flat())
    const cuts: GroundCut[] = []
    // Registered footprints have counterclockwise winding in XZ. Test both
    // sets of axes so merely touching ribbons don't subdivide one another.
    const planes = register ? outline.map(([x,z],i):[number,number,number] => {
      const [u,v] = outline[(i+1)%outline.length]
      return [z-v,u-x,z*u-x*v]
    }) : []
    const separated = (edges: GroundCut['planes'], points: GroundPoint[]) =>
      edges.some(([a,b,c]) => points.every(([x,z]) => a*x+b*z <= c+1e-8))
    for (const cut of this.grid.candidates(bounds)) {
      if (intersectsXZ(bounds,cut.bounds) && !separated(cut.planes,outline) && !separated(planes,cut.outline)) cuts.push(cut)
    }
    if (register) this.grid.add(bounds,{bounds,planes,outline})
    return outsideCuts(outline,cuts,bounds)
  }
}

const footwayCuts = [...sciencePavingCuts,...kuMemorialPavingCuts,lawStreetRibbonCut]
const roadCuts = [...sciencePavingCuts,lawStreetRibbonCut]

class RoadCoverage extends GroundCoverage {
  private previous?: {segment:RoadSegment; outline:GroundPoint[]}

  // Base ribbons are emitted in road order. Fill the outside of a bend before
  // a crossing path can peek through the gap between the two square ends.
  claim(segment: RoadSegment, outline: GroundPoint[]) {
    const last = this.previous
    this.previous = {segment,outline}
    const pieces = this.uncovered(outline,true)
    const {ax,az,dx,dz,road} = segment
    if (last && last.segment.road===road && last.segment.bx===ax && last.segment.bz===az) {
      const turn = last.segment.dx*dz-last.segment.dz*dx
      if (Math.abs(turn)>1e-7) {
        const corner: GroundPoint = [ax,az]
        const join = turn>0 ? [corner,last.outline[1],outline[0]] : [corner,outline[3],last.outline[2]]
        pieces.push(...this.uncovered(join,true))
      }
    }
    return pieces
  }
}

function roadsideRibbon(batch: GeometryBatch, geo: Geography, s: RoadSegment, left: number, right: number, y: number, pigment: Color, kind: number, from = 0, to = 1, coverage?: RoadCoverage) {
  const nx = -s.dz / s.length, nz = s.dx / s.length
  const startX = s.ax + s.dx * from, startZ = s.az + s.dz * from
  const endX = s.ax + s.dx * to, endZ = s.az + s.dz * to
  // The surveyed Hoegi-ro deck follows the ground profile. Reserve its
  // footprint only for base pavement, never for unrelated roads on other levels.
  const flushBridge=coverage && s.road[3] && kuJongamBridgeRoad(s.road[5],s.road[3],s.ax,s.az,s.bx,s.bz)
  if (!s.road[3] || flushBridge) {
    const outline:GroundPoint[]=[
      [startX+nx*left,startZ+nz*left], [endX+nx*left,endZ+nz*left],
      [endX+nx*right,endZ+nz*right], [startX+nx*right,startZ+nz*right],
    ]
    if (flushBridge) coverage.uncovered(outline,true)
    else {
      const pieces = coverage ? coverage.claim(s,outline) : [outline]
      const cuts = geo.data.id!=='korea-university' ? [] :
        s.road[0]===6 ? footwayCuts : roadCuts
      for (const piece of pieces) {
        for (const part of outsideCuts(piece,cuts)) fitToTerrain(batch,geo,part,.11+y,pigment,kind)
      }
      return
    }
  }
  const startY = s.ay + (s.by - s.ay) * from + y
  const endY = s.ay + (s.by - s.ay) * to + y
  batch.quad([startX+nx*left,startY,startZ+nz*left],[endX+nx*left,endY,endZ+nz*left],
    [endX+nx*right,endY,endZ+nz*right],[startX+nx*right,startY,startZ+nz*right],pigment,UP,kind)
}

function bridgeDetails(batch: GeometryBatch, geo: Geography, s: RoadSegment) {
  const [kind,width] = s.road
  if (kind >= 6 && s.length < 3) return
  const half = width*.5
  const shoulder = .45
  const dx = s.dx/s.length, dz = s.dz/s.length
  const nx = -dz, nz = dx
  const edge = (side: number, y: number, spread: number) => {
    const outset = (half+shoulder-spread)*side
    return [[s.ax+nx*outset,s.ay+y,s.az+nz*outset],[s.bx+nx*outset,s.by+y,s.bz+nz*outset]] as [Vertex,Vertex]
  }
  for (const side of [-1,1]) {
    const inner = half*side, outer = (half+shoulder)*side
    roadsideRibbon(batch,geo,s,Math.min(inner,outer),Math.max(inner,outer),.12,roadDeck,7)
    const [a,b] = edge(side,-.48,0)
    const [c,d] = edge(side,.30,0)
    const normal: Normal = [nx*side,0,nz*side]
    batch.quad(a,b,d,c,roadDeck,normal,6)
    if (side<0 && s.road[5]===kuExpresswayName && geo.data.id==='korea-university') continue
    const [u,v] = edge(side,.83,.08)
    const [w,x] = edge(side,.96,.08)
    batch.quad(u,v,x,w,roadDeck,normal,6)
    const spacing = 4
    for (let i = Math.ceil(s.offset/spacing)*spacing; i < s.offset+s.length; i += spacing) {
      const t = (i-s.offset)/s.length
      const across = (half+shoulder-.085)*side
      solidBox(batch,s.ax+s.dx*t+nx*across,s.ay+(s.by-s.ay)*t+.27,s.az+s.dz*t+nz*across,.12,.68,.12,roadDeck)
    }
  }

}

const solbatCrossing = { x: -94, z: -66, east: .881, south: .474, halfWidth: 3.5 }

function streetSurface(batch: GeometryBatch, geo: Geography, segment: RoadSegment, coverage?: RoadCoverage) {
  if(geo.data.id==='korea-university' && segment.road[5]==='다람쥐길')return
  if (geo.data.id==='korea-university' && segment.road[0]===6 &&
      (isDormStairSegment(segment.ax,segment.az,segment.bx,segment.bz) ||
       isKuBusinessMainPath(segment.ax,segment.az,segment.bx,segment.bz))) return
  const [kind, width, lanes, layer, oneway, name] = segment.road
  if(geo.data.id==='korea-university' && !layer) {
    if(kind===5){
      const [u,v]=campusLocal((segment.ax+segment.bx)/2,(segment.az+segment.bz)/2)
      if(Math.abs(u)<62 && v>131 && v<133){
        roadsideRibbon(batch,geo,segment,-3.2,3.2,.105,internationalAsphalt,kuRoadAsphalt)
        roadsideRibbon(batch,geo,segment,-.065,.065,.124,amber,kuRoadPaint)
        return
      }
    }
    if(kind===5 && replacesCourtRoad(segment.road[6],(segment.ax+segment.bx)/2))return
    if(isInchonCourtCrossPath(segment.road[6])) return
    if(isInchonCourtLoop(segment.road[6])) {
      roadsideRibbon(batch,geo,segment,segment.leftEdge,segment.rightEdge,-.003,color('#a7a5a5'),72)
      return
    }
  }
  if (geo.data.id==='korea-university' && jongamBridgeFootway(segment.road)) return
  if(geo.data.id==='nakseongdae' && kkachiStairPath(segment.road)){
    kkachiStairway(batch,segment)
    return
  }
  if (name===kkachiBridgeName) {
    kkachiBridge(batch,segment)
    return
  }
  if (geo.data.id==='nakseongdae' && kkachiArterial(segment.road)) {
    const min=kkachiSections[0][0],max=kkachiSections.at(-1)![0]
    const from=Math.min(segment.ax,segment.bx),to=Math.max(segment.ax,segment.bx)
    if (from<max && to>min) {
      // The surveyed cut replaces the tiled median and generic lanes.
      const part=(a:number,b:number)=>{
        if(b<=a) return
        const start=segment.dx>0?a:b,end=segment.dx>0?b:a
        const t=(start-segment.ax)/segment.dx,u=(end-segment.ax)/segment.dx
        streetSurface(batch,geo,{...segment, ax:start,bx:end, dx:end-start,
          az:segment.az+segment.dz*t,bz:segment.az+segment.dz*u, dz:segment.dz*(u-t),
          ay:segment.ay+(segment.by-segment.ay)*t,by:segment.ay+(segment.by-segment.ay)*u,
          length:segment.length*(u-t),offset:segment.offset+segment.length*t})
      }
      part(from,Math.min(to,min))
      part(Math.max(from,max),to)
      return
    }
  }
  if (geo.data.id==='nakseongdae') {
    const service=kkachiServiceSpan(segment)
    if(service) {
      const {leftEdge,rightEdge}=segment
      const ribbon=(left:number,right:number,lift:number,pigment:Color,kind:number,from:number,to:number)=>{
        if(from<to) roadsideRibbon(batch,geo,segment,left,right,lift,pigment,kind,from,to)
      }
      const replacesPath=kkachiSouthPath(segment.road)
      for(const [from,to] of [[0,service.from],[service.to,1]]) {
        if(!replacesPath) ribbon(leftEdge-1.1,rightEdge+1.1,-.035,sidewalk,7,from,to)
        ribbon(leftEdge,rightEdge,.065,roadColors[kind],4,from,to)
      }
      if(replacesPath) return
      kkachiServiceStreet(batch,geo,segment,service,ribbon)
      return
    }
  }
  const {leftEdge,rightEdge} = segment
  const pavement = (lift:number,tint:Color,material:number) =>
    roadsideRibbon(batch,geo,segment,leftEdge,rightEdge,lift,tint,material,0,1,coverage)
  if (geo.data.id==='korea-university' && isGaeunsaShopStreet(segment)) {
    const repaved = (segment.az+segment.bz)*.5>=188 && (segment.az+segment.bz)*.5<=244
    pavement(.066,repaved?anamLocalAsphalt:sidewalk,repaved?4:25)
    for (const edge of [leftEdge+.13,rightEdge-.13]) {
      roadsideRibbon(batch,geo,segment,edge-.047,edge+.047,.09,amber,5)
    }
    return
  }
  if (geo.data.id==='korea-university' && isJjokkiConnector(segment)) {
    pavement(.066,sidewalk,25)
    roadsideRibbon(batch,geo,segment,leftEdge-.88,leftEdge,.071,sidewalk,8)
    roadsideRibbon(batch,geo,segment,rightEdge,rightEdge+.88,.071,sidewalk,8)
    for(const edge of [leftEdge+.125,rightEdge-.125]){
      roadsideRibbon(batch,geo,segment,edge-.051,edge+.051,.093,amber,5)
    }
    return
  }
  if (geo.data.id==='korea-university' && isYeopsariMain(segment)) {
    const asphalt = Math.max(segment.az,segment.bz)<=386.4
    pavement(.066,asphalt?anamLocalAsphalt:sidewalk,asphalt?4:25)
    for (const side of [-1,1]) {
      const edge = side<0 ? leftEdge : rightEdge
      const rim = edge+side*.65
      roadsideRibbon(batch,geo,segment,Math.min(edge,rim),Math.max(edge,rim),.073,sidewalk,8)
      const stripe = edge-side*.12
      roadsideRibbon(batch,geo,segment,stripe-.05,stripe+.05,.091,amber,5)
    }
    return
  }
  const {x,z,east,south,halfWidth} = solbatCrossing
  const nearSolbatCrossing = geo.data.id === 'nakseongdae' && !layer &&
    Math.hypot((segment.ax+segment.bx)*.5-x,(segment.az+segment.bz)*.5-z)<12
  if (nearSolbatCrossing && kind === 7) {
    // The cycleway follows both sidewalks at Exit 5. The crossing itself is asphalt.
    const nx = -segment.dz/segment.length, nz = segment.dx/segment.length
    const ribbon: GroundPoint[] = [
      [segment.ax+nx*leftEdge,segment.az+nz*leftEdge], [segment.bx+nx*leftEdge,segment.bz+nz*leftEdge],
      [segment.bx+nx*rightEdge,segment.bz+nz*rightEdge], [segment.ax+nx*rightEdge,segment.az+nz*rightEdge],
    ]
    const center = x*east+z*south
    for (const side of [-1,1]) {
      const pavement = clipPlane(ribbon,east*side,south*side,center*side+halfWidth)
      if (pavement.length>=3) fitToTerrain(batch,geo,pavement,.175,roadColors[kind],4)
    }
    return
  }
  const stationArterial = geo.data.id === 'nakseongdae' && name === '남부순환로' && kind === 1 && !layer
  let localStart=0,localEnd=0
  if(stationArterial && naksExitSixWestbound(segment.ax,segment.az,segment.dx,segment.dz,segment.length)) {
    const [east,south]=naksFuelDirection
    const from=segment.ax*east+segment.az*south
    const span=-(segment.dx*east+segment.dz*south)
    const at=(end:number)=>Math.max(0,Math.min(1,(from-end)/span))
    localStart=at(naksExitSixCurbSpan[1])
    localEnd=at(naksExitSixCurbSpan[0])
  }
  const paving=neighborhoodRoad(segment,geo)
  if(paving===24) {
    const entry=-966.3
    if(Math.min(segment.ax,segment.bx)<entry) {
      roadsideRibbon(batch,geo,segment,leftEdge,rightEdge,.065,roadColors[kind],4)
    }
    if(Math.max(segment.ax,segment.bx)>entry) {
      const at=Math.abs(segment.dx)>.001 ? Math.max(0,Math.min(1,(entry-segment.ax)/segment.dx)) : 0
      roadsideRibbon(batch,geo,segment,leftEdge-.11,rightEdge+.11,.080,sarosuPaving,24,segment.dx>0 ? at : 0,segment.dx>0 ? 1 : at)
    }
    return
  }
  if (kind <= 4 && !layer && kind !== 0) {
    const verge = stationArterial ? 3.3 : kind <= 2 ? 2.5 : 1.1
    const wallStart=bugaksanWallSections[0].x,wallEnd=bugaksanWallSections[bugaksanWallSections.length-1].x
    const wallVerge=geo.data.id==='korea-university' && name==='북악산로27길' &&
      Math.min(segment.ax,segment.bx)<wallEnd && Math.max(segment.ax,segment.bx)>wallStart
    if(wallVerge) {
      const [a,b]=[(wallStart-segment.ax)/segment.dx,(wallEnd-segment.ax)/segment.dx].sort((first,second)=>first-second)
      const from=Math.max(0,a),to=Math.min(1,b)
      const northLeft=segment.dx>0
      roadsideRibbon(batch,geo,segment,northLeft?leftEdge-verge:0,northLeft?0:rightEdge+verge,-.035,sidewalk,7,from,to)
      if(from>0) roadsideRibbon(batch,geo,segment,leftEdge-verge,rightEdge+verge,-.035,sidewalk,7,0,from)
      if(to<1) roadsideRibbon(batch,geo,segment,leftEdge-verge,rightEdge+verge,-.035,sidewalk,7,to,1)
    } else {
      roadsideRibbon(batch,geo,segment,leftEdge-verge,rightEdge+verge,-.035,sidewalk,stationArterial?8:7)
    }
    if (stationArterial) {
      // The sidewalks flank two separately mapped one-way carriageways.
      const edge = rightEdge
      const outside = 1
      const strip = (offset: number, width: number, lift: number, pigment: Color, type: number, from=0,to=1) => {
        if(to<=from) return
        const center = edge + offset * outside
        roadsideRibbon(batch,geo,segment,center-width*.5,center+width*.5,lift,pigment,type,from,to)
      }
      const regularVerge = (start:number,end:number) => {
        strip(.19,.23,.11,sidewalk,6,start,end)
        strip(1.05,.25,-.012,tactile,9,start,end)
        if (!segment.surveyedPaint) strip(-.12,.10,.095,amber,5,start,end)
      }
      regularVerge(0,localStart)
      regularVerge(localEnd,1)
      if (!segment.surveyedPaint && lanes >= 3) {
        const line = edge - outside * width / lanes
        for(const [start,end] of [[0,localStart],[localEnd,1]]) {
          if(end<=start) continue
          roadsideRibbon(batch,geo,segment,line-.18,line-.08,.095,busPaint,5,start,end)
          roadsideRibbon(batch,geo,segment,line+.08,line+.18,.095,busPaint,5,start,end)
        }
      }
    }
  }
  const midZ=(segment.az+segment.bz)*.5
  // This mapped centreline sits inside the wider surveyed forecourt. Keep
  // its edge below the contiguous paving and keep the ordinary road beyond it.
  if(geo.data.id==='korea-university' && segment.road[6][0]===-487.6 &&
    segment.road[6][1]===311.5 && midZ<244.6){
    roadsideRibbon(batch,geo,segment,leftEdge,rightEdge,-.012,internationalAsphalt,kuRoadAsphalt)
    return
  }
  const jongamBridge=geo.data.id==='korea-university' &&
    kuJongamBridgeRoad(name,layer,segment.ax,segment.az,segment.bx,segment.bz)
  const chamsari=geo.data.id==='korea-university' && isChamsariMain(segment)
  const surveyedAsphalt=geo.data.id==='korea-university' && (jongamBridge || chamsari || name===kuExpresswayName ||
    (name==='안암로' && kind===1 && !layer && midZ>=45 && midZ<=153 && Math.abs((segment.ax+segment.bx)*.5)<72))
  const finish=footFinishes.get(geo.footMaterials.get(segment.road)??'')
  const roadFinish=finish?.[1] ?? (surveyedAsphalt ? kuRoadAsphalt : 4)
  const laneFinish=surveyedAsphalt ? kuRoadPaint : 5
  if(localEnd>localStart) {
    for(const [start,end,pigment] of [[0,localStart,roadColors[kind]],[localStart,localEnd,stationAsphalt],
      [localEnd,1,roadColors[kind]]] as const) {
      if(end>start) roadsideRibbon(batch,geo,segment,leftEdge,rightEdge,.065,pigment,4,start,end)
    }
  } else pavement(.065,finish?.[0] ?? (chamsari?anamLocalAsphalt:roadColors[kind]),roadFinish)
  if(paving===25 && Math.abs(segment.dz)>.001) {
    const a=(177-segment.az)/segment.dz,b=(339-segment.az)/segment.dz
    const start=Math.max(0,Math.min(a,b)),end=Math.min(1,Math.max(a,b))
    if(end>start) {
      roadsideRibbon(batch,geo,segment,leftEdge-1.78,rightEdge+1.78,.082,inheonPaving,25,start,end)
      for(const edge of [leftEdge-.22,rightEdge+.22]) {
        roadsideRibbon(batch,geo,segment,edge-.068,edge+.068,.096,color('#524e46'),35,start,end)
      }
    }
  }
  if (chamsari) {
    for (const side of [-1,1]) {
      const edge = side<0 ? leftEdge : rightEdge
      const curb = edge+side*.10
      roadsideRibbon(batch,geo,segment,Math.min(curb,curb+side*1.55),Math.max(curb,curb+side*1.55),.076,sidewalk,kuAnamGranitePavers)
      const stripe = edge-side*.15
      if(midZ<590 || midZ>740)roadsideRibbon(batch,geo,segment,stripe-.05,stripe+.05,.091,amber,kuRoadPaint)
      else for(let d=0;d<segment.length;d+=5){
        roadsideRibbon(batch,geo,segment,stripe-.074,stripe+.074,.091,amber,kuRoadPaint,
          d/segment.length,Math.min(1,(d+3)/segment.length))
      }
    }
  }
  if (jongamBridge) return
  if (layer) bridgeDetails(batch,geo,segment)
  if (segment.surveyedPaint || kind >= 4 || lanes <= 1) return
  const lineWidth = .073
  for (let lane = 1; lane < lanes; lane++) {
    if (stationArterial && oneway && lane === lanes - 1 && lanes >= 3) continue
    const at = leftEdge + (rightEdge-leftEdge) * lane / lanes
    if (!oneway && lane === Math.ceil(lanes / 2)) {
      if (nearSolbatCrossing && kind === 3 && name === '솔밭로') {
        const start = (segment.ax-x)*south-(segment.az-z)*east
        const span = segment.dx*south-segment.dz*east
        const a = (-2.2-start)/span, b = (3.8-start)/span
        const before = Math.min(1,Math.min(a,b)), after = Math.max(0,Math.max(a,b))
        if (before>0) roadsideRibbon(batch,geo,segment,at-lineWidth,at+lineWidth,.093,amber,5,0,before)
        if (after<1) roadsideRibbon(batch,geo,segment,at-lineWidth,at+lineWidth,.093,amber,5,after,1)
        continue
      }
      roadsideRibbon(batch, geo, segment, at-lineWidth, at+lineWidth, .093, amber, laneFinish)
      if (lanes >= 4) roadsideRibbon(batch, geo, segment, at+.22-lineWidth, at+.22+lineWidth, .093, amber, laneFinish)
      continue
    }
    const end = segment.offset + segment.length
    const cycle = 8
    for (let dash = Math.floor(segment.offset / cycle) * cycle; dash < end; dash += cycle) {
      const a = Math.max(0, (dash - segment.offset) / segment.length), b = Math.min(1, (dash + 3 - segment.offset) / segment.length)
      for(const [start,end] of [[a,Math.min(b,localStart)],[Math.max(a,localEnd),b]]) {
        if(start<end) roadsideRibbon(batch,geo,segment,at-lineWidth,at+lineWidth,.09,paint,laneFinish,start,end)
      }
    }
  }
  if (kind <= 2 && !stationArterial) {
    const innerEdge = geo.data.id==='korea-university' && name===kuExpresswayName ? amber : paint
    roadsideRibbon(batch, geo, segment, leftEdge+.21, leftEdge+.31, .091, innerEdge, laneFinish)
    roadsideRibbon(batch, geo, segment, rightEdge-.31, rightEdge-.21, .091, paint, laneFinish)
  }
}

function crosswalk(batch: GeometryBatch, geo: Geography, x: number, z: number, surveyed: boolean) {
  const hit = geo.nearest(x,z,true)
  if (!hit || hit.segment.road[3] || hit.distance > hit.segment.road[1] * (surveyed ? .78 : .48) || hit.segment.road[0] > 4) return
  const s = hit.segment
  const dx = s.dx/s.length, dz = s.dz/s.length
  for (let l = s.leftEdge*.92+.15; l < s.rightEdge*.92-.24; l += .65) {
    const x1 = hit.x - dz*l, z1 = hit.z + dx*l
    const x2 = hit.x - dz*(l+.34), z2 = hit.z + dx*(l+.34)
    fitToTerrain(batch,geo,[[x1-dx*1.65,z1-dz*1.65],[x1+dx*1.65,z1+dz*1.65],
      [x2+dx*1.65,z2+dz*1.65],[x2-dx*1.65,z2-dz*1.65]],.239,paint,5)
  }
}

const streetPaint = [paint,amber,busPaint,paint]
const linePatterns = [
  [[0,false]], [[0,true]], [[-.115,false],[.115,false]], [[-.115,true],[.115,true]],
  [[-.115,false],[.115,true]], [[-.115,true],[.115,false]],
] as const

function surveyLine(batch: GeometryBatch,geo: Geography,[ink,pattern,coords]: SurveyLine,coverage?: GroundCoverage) {
  if(geo.data.id==='korea-university' && ink===1 && pattern===1){
    if(replacesLaneDash(coords)||chamsariDash(coords[0],coords[1]))return
    if((coords[0]===-494.62 && coords[1]===388.77)||(coords[0]===-499.72 && coords[1]===389.81))return
  }
  const pigment = streetPaint[ink]
  const half = ink === 3 ? .21 : .072
  const cycle = ink === 2 ? 7.2 : 6.8
  const dashLength = ink === 2 ? 3.2 : 2.9
  let offset = 0
  for (let i = 2; i < coords.length; i += 2) {
    const ax = coords[i-2], az = coords[i-1]
    const dx = coords[i]-ax, dz = coords[i+1]-az
    const length = Math.hypot(dx,dz)
    if (length < .045) continue
    const px = -dz/length, pz = dx/length
    for (const [side,dashed] of linePatterns[pattern]) {
      const l = side-half, r = side+half
      const quad = (from: number,to: number) => {
        const x = ax+dx*from, z = az+dz*from
        const u = ax+dx*to, v = az+dz*to
        const outline: GroundPoint[] = [[x+px*l,z+pz*l],[u+px*l,v+pz*l],[u+px*r,v+pz*r],[x+px*r,z+pz*r]]
        const pieces = coverage ? coverage.uncovered(outline,true) : [outline]
        for (const piece of pieces) fitToTerrain(batch,geo,piece,.202,pigment,5)
      }
      if (!dashed) quad(0,1)
      else {
        for (let dash = Math.floor(offset/cycle)*cycle; dash < offset+length; dash += cycle) {
          const start = Math.max(0,(dash-offset)/length)
          const end = Math.min(1,(dash+dashLength-offset)/length)
          if (end > start) quad(start,end)
        }
      }
    }
    offset += length
  }
}

function surveyStopBox(batch:GeometryBatch,geo:Geography,ring:Ring) {
  const centerX=(ring[0]+ring[2]+ring[4]+ring[6])*.25
  const centerZ=(ring[1]+ring[3]+ring[5]+ring[7])*.25
  const stroke=(ax:number,az:number,bx:number,bz:number,width:number) => {
    const scale=width*.5/Math.hypot(bx-ax,bz-az)
    const nx=(bz-az)*scale,nz=(ax-bx)*scale
    fitToTerrain(batch,geo,[[ax-nx,az-nz],[bx-nx,bz-nz],[bx+nx,bz+nz],[ax+nx,az+nz]],.204,paint,5)
  }
  for(let i=0;i<ring.length;i+=2) {
    const j=(i+2)%ring.length
    const ax=ring[i],az=ring[i+1],bx=ring[j],bz=ring[j+1]
    const length=Math.hypot(bx-ax,bz-az)
    if(length<.9) continue
    const dx=(bx-ax)/length,dz=(bz-az)/length
    const sign=Math.sign((centerX-ax)*-dz+(centerZ-az)*dx)
    stroke(ax,az,bx,bz,.145)
    for(let at=.59;at<length-.73;at+=.96) {
      const x=ax+at*dx,z=az+at*dz
      stroke(x,z,x+dx*.46-dz*sign*.67,z+dz*.46+dx*sign*.67,.145)
    }
  }
}

function kuGateCrossingPaint(batch: GeometryBatch,geo: Geography,outline: GroundPoint[],dx: number,dz: number) {
  // The survey axes point away from the gate. Order both crossings west to east.
  if (dx<0) { dx=-dx; dz=-dz }
  const nx = -dz, nz = dx
  const along = outline.map(([x,z])=>x*dx+z*dz)
  const across = outline.map(([x,z])=>x*nx+z*nz)
  const start = Math.min(...along), end = Math.max(...along)
  const north = Math.min(...across), south = Math.max(...across)
  const center = (north+south)*.5
  const frame = (u:number,v:number):GroundPoint => [dx*u+nx*v,dz*u+nz*v]
  const base = .244
  const white = color('#e1ded4')
  fitToTerrain(batch,geo,outline,base,color('#b76c68'),kuGateAsphalt)

  // Each half has its own zebra run and a pair of arrows at its entry curb.
  for (const direction of [-1,1]) {
    const v0 = direction>0 ? center+.24 : north
    const v1 = direction>0 ? south : center-.24
    const from = direction>0 ? start+1.31 : start+.23
    const to = direction>0 ? end-.23 : end-1.31
    const stripeCount = 9
    const interval = (to-from)/(stripeCount-1+.52)
    const half = direction>0 ? clipPlane(outline,nx,nz,v0) : clipPlane(outline,-nx,-nz,-v1)
    const draw = (outline:GroundPoint[]) => fitToTerrain(batch,geo,outline,base+.009,white,kuGatePaint)
    for (let i=0;i<stripeCount;i++) {
      const a = from+i*interval
      const stripe = clipPlane(clipPlane(half,dx,dz,a),-dx,-dz,-a-interval*.52)
      if (stripe.length>=3) draw(stripe)
    }
    const entry = direction>0 ? start : end
    const point = (u:number,v:number) => frame(entry+direction*u,v)
    for (const t of [.34,.72]) {
      const v = v0+(v1-v0)*t
      draw([point(.30,v-.068),point(.67,v-.068),point(.67,v+.068),point(.30,v+.068)])
      draw([point(.67,v-.19),point(1.06,v),point(.67,v+.19)])
    }
  }
}

function surveyCrossing(batch: GeometryBatch,geo: Geography,crossing: SurveyCrossing,coverage?: RoadCoverage) {
  const [dx,dz,outline,centerGap=0,marking]=crossing
  const {faces,vertices} = triangulate(outline)
  const projections = vertices.map(p => dx*p.x+dz*p.y)
  const campusGate = geo.data.id==='korea-university' && campusGateHasSurveyCrossing(
    vertices.reduce((sum,point)=>sum+point.x,0)/vertices.length,
    vertices.reduce((sum,point)=>sum+point.y,0)/vertices.length,
  )
  if (campusGate) {
    kuGateCrossingPaint(batch,geo,vertices.map(point=>[point.x,point.y]),dx,dz)
    return
  }
  const gap = centerGap
  const first = Math.min(...projections)
  const paintStart = first+(marking ? .26 : .16)
  const stripeRatio = marking?.paint==='yellow-white' ? 1 : .53
  const step = marking ? (Math.max(...projections)-paintStart-.26)/(marking.stripes-1+stripeRatio) : .93
  const width = marking ? step*stripeRatio : .48
  const across = gap ? vertices.map(p => -dz*p.x+dx*p.y) : []
  const divider = gap ? (Math.min(...across)+Math.max(...across))*.5 : 0
  const marketMouth=geo.data.id==='nakseongdae' && outline[0][0]===102.37 && outline[0][1]===69.41
  const jongamSchoolAlley=geo.data.id==='korea-university' && isJongam45Crossing(crossing)
  const branch=geo.data.id==='korea-university' && chamsariBranch(outline[0][0],outline[0][1])
  const baseLift=branch ? .217 : marketMouth ? .256 : jongamSchoolAlley ? .199 : .172
  const surface=branch ? chamsariGreen : roadColors[2]
  for (const face of faces) {
    const heights = face.map(i => projections[i])
    const low = Math.min(...heights), high = Math.max(...heights)
    const triangle: GroundPoint[] = face.map(i => [vertices[i].x,vertices[i].y])
    // The surveyed footprint also supplies pavement where a width estimate
    // leaves the crossing extending past the edge of the rendered carriageway.
    const patches = coverage && baseLift===.172 ? coverage.uncovered(triangle) : [triangle]
    for (const patch of patches) fitToTerrain(batch,geo,patch,baseLift,surface,branch?kuRoadPaint:4)
    const firstStripe = Math.max(0,Math.floor((low-(marking ? paintStart : first))/step))
    const endStripe = Math.ceil((high-paintStart)/step)
    const limit = marking ? Math.min(endStripe,marking.stripes) : endStripe
    for (let index=firstStripe;index<limit;index++) {
      const stripe=paintStart+index*step
      const pigment = marking?.paint==='yellow' || (marking?.paint==='yellow-white' && index%2===0) ? schoolCrossingPaint : paint
      const paintStrip = clipPlane(clipPlane(triangle,dx,dz,stripe),-dx,-dz,-(stripe+width))
      const rows = gap
        ? [clipPlane(paintStrip,-dz,dx,divider+gap*.5),
           clipPlane(paintStrip,dz,-dx,-divider+gap*.5)]
        : [paintStrip]
      for(const row of rows) if (row.length >= 3) fitToTerrain(batch,geo,row,baseLift+.043,pigment,5)
    }
  }
}

function surveyArrow(batch: GeometryBatch,geo: Geography,[x,z,dx,dz,length,kind]: SurveyArrow) {
  let finish=5
  if (geo.data.id==='korea-university') {
    const [u,v]=campusLocal(x,z)
    if (Math.abs(u)<23 && v> -22 && v< -13) finish=kuGatePaint
  }
  const half = length*.5
  const draw = (points: GroundPoint[]) => {
    fitToTerrain(batch,geo,points.map(([cross,forward]) =>
      [x+forward*dx-cross*dz,z+forward*dz+cross*dx]),.207,paint,finish)
  }
  const stroke = (ax: number,ay: number,bx: number,by: number) => {
    const span = Math.hypot(bx-ax,by-ay)
    const px = (by-ay)*.12/span, py = -(bx-ax)*.12/span
    draw([[ax+px,ay+py],[bx+px,by+py],[bx-px,by-py],[ax-px,ay-py]])
  }
  const tip = (at: number,along: number,ux: number,uz: number) => {
    const backX = at-ux*.66, backZ = along-uz*.66
    draw([[at,along],[backX+uz*.35,backZ-ux*.35],[backX-uz*.35,backZ+ux*.35]])
  }
  const straight = kind === 7 || kind === 8 || kind === 9 || kind === 14 || kind === 15
  const turn = half*.35
  stroke(0,-half,0,straight ? half-.57 : turn+.08)
  if (straight) tip(0,half,0,1)
  const left = kind === 5 || kind === 8 || kind === 11 || kind === 13 || kind === 14
  const right = kind === 6 || kind === 9 || kind === 13 || kind === 14
  const turns = []
  if (left) turns.push(-1)
  if (right) turns.push(1)
  for (const side of turns) {
    stroke(0,turn,side*.5,turn)
    tip(side*1.12,turn,side,0)
  }
  if (kind === 10 || kind === 11 || kind === 15 || kind === 20) {
    const side = kind === 20 ? 1 : -1
    stroke(0,turn,side*.17,turn+.42)
    stroke(side*.17,turn+.42,side*.60,turn+.42)
    stroke(side*.60,turn+.42,side*.78,turn)
    stroke(side*.78,turn,side*.78,turn-.51)
    tip(side*.78,turn-1.10,0,-1)
  }
}

function solidBox(batch: GeometryBatch,x: number,y: number,z: number,w: number,h: number,d: number,c: Color,kind = 6) {
  const a=x-w*.5, b=x+w*.5, m=z-d*.5, n=z+d*.5
  batch.quad([a,y,m],[b,y,m],[b,y+h,m],[a,y+h,m],c,[0,0,-1],kind)
  batch.quad([b,y,m],[b,y,n],[b,y+h,n],[b,y+h,m],c,[1,0,0],kind)
  batch.quad([b,y,n],[a,y,n],[a,y+h,n],[b,y+h,n],c,[0,0,1],kind)
  batch.quad([a,y,n],[a,y,m],[a,y+h,m],[a,y+h,n],c,[-1,0,0],kind)
  batch.quad([a,y+h,m],[b,y+h,m],[b,y+h,n],[a,y+h,n],c,UP,kind)
}

function trafficSignal(batch: GeometryBatch,geo: Geography,[x,z,armX,armZ,head,profile]: SurveySignal,
                       metal: Color,housing: Color,lamps: Color[],signOffset:number,plan:SignalPlan) {
  const base = geo.meshHeight(x,z)
  const span = Math.hypot(armX,armZ)
  const street = span <= .01 ? geo.nearest(x,z,true)?.segment : undefined
  const dx = span > .01 ? armX/span : street ? -street.dz/street.length : 1
  const dz = span > .01 ? armZ/span : street ? street.dx/street.length : 0
  const overhead = span >= .9
  const ganggamchan=profile==='ganggamchan'
  const height = ganggamchan ? 5.85 : head === 7 ? 2.83 : overhead ? 5.45 : 3.8
  const lights = head===7 ? 2 : ganggamchan || head===3 || head===6 ? 4 : 3
  const horizontal = head === 2 || head === 3
  const anchorX = x + armX
  const anchorZ = z + armZ
  const solid = (anchorX: number, anchorZ: number, y: number, width: number, h: number, depth: number, pigment: Color, type = 6) => {
    const pos = (across: number,front: number,lift: number): Vertex =>
      [anchorX+across*dx-front*dz,y+lift,anchorZ+across*dz+front*dx]
    const r=width*.5, s=depth*.5
    const a=pos(-r,-s,0), b=pos(r,-s,0), c=pos(r,s,0), d=pos(-r,s,0)
    const aa=pos(-r,-s,h), bb=pos(r,-s,h), cc=pos(r,s,h), dd=pos(-r,s,h)
    batch.quad(a,b,bb,aa,pigment,[dz,0,-dx],type)
    batch.quad(b,c,cc,bb,pigment,[dx,0,dz],type)
    batch.quad(c,d,dd,cc,pigment,[-dz,0,dx],type)
    batch.quad(d,a,aa,dd,pigment,[-dx,0,-dz],type)
    batch.quad(aa,bb,cc,dd,pigment,UP,type)
  }
  if(ganggamchan) naksGanggamchanFixtures(batch,geo,signOffset,x,z,base,dx,dz,height)
  else if (geo.data.id!=='nakseongdae' || !bongcheon244Poles.some(({position:[px,pz],transformer})=>
    transformer && Math.hypot(x-px,z-pz)<.02)) solidBox(batch,x,base,z,.165,height+.23,.165,metal)
  if (overhead) solid(x+armX*.5,z+armZ*.5,base+height,span+.11,.095,.095,metal)
  if(ganggamchan) {
    const anchor=(t:number,lift:number):Vertex=>[x+armX*t,base+height+lift,z+armZ*t]
    batch.quad(anchor(.016,.93),anchor(.98,.117),anchor(.98,.135),anchor(.016,.948),housing,[dz,0,-dx],6)
  }
  const caseW = horizontal ? lights*.25+.15 : .29
  const caseH = horizontal ? .31 : lights*.235+.115
  for(const at of ganggamchan ? [.56,1] : [1]) {
    const cx=at===1 ? anchorX : x+armX*at,cz=at===1 ? anchorZ : z+armZ*at
    solid(cx,cz,base+height-caseH,caseW,caseH,.23,housing)
    for (let lamp = 0; lamp < lights; lamp++) {
      const shift = horizontal ? (lamp-(lights-1)*.5)*.255 : 0
      const y = base+height-(horizontal ? .215 : .23+lamp*.235)
      const xx = cx+dx*shift, zz = cz+dz*shift
      for (const side of ganggamchan ? [-1] : [-1,1]) {
        const normal:Normal=[-dz*side,0,dx*side]
        const center=ganggamchan ? base+height-.162 : y+.076
        const isArrow=lights===4&&lamp===2
        const bulb=lamp===0 ? 0 : lamp===lights-1||isArrow ? 2 : 1
        const style=plan.lens(x,z,normal[0],normal[2],bulb,head===7,isArrow)
        const face=(angle:number,radius:number,depth:number):Vertex=>[
          xx+dx*Math.cos(angle)*radius+normal[0]*depth,center+Math.sin(angle)*radius,
          zz+dz*Math.cos(angle)*radius+normal[2]*depth,
        ]
        const outer=ganggamchan ? .103 : .083
        for(let i=0;i<12;i++) {
          const a=i*Math.PI/6,b=(i+1)*Math.PI/6
          if (!isArrow) batch.tri(face(0,0,.128),face(a,outer,.128),face(b,outer,.128),lamps[bulb],normal,41,style)
          if(i<6) batch.quad(face(a,outer+.008,.116),face(b,outer+.008,.116),
            face(b,outer+.008,.25),face(a,outer+.008,.25),housing,[dx*Math.cos((a+b)*.5),Math.sin((a+b)*.5),dz*Math.cos((a+b)*.5)],6)
        }
        if (isArrow) {
          const tip:Vertex=[xx+dx*.077*side+normal[0]*.135,center,zz+dz*.077*side+normal[2]*.135]
          const tail=face(side>0 ? Math.PI : 0,.05,.135)
          const root=face(0,0,.135)
          batch.tri(tip,[root[0],center+.048,root[2]],[root[0],center-.048,root[2]],lamps[2],normal,41,style)
          batch.quad([tail[0],center-.016,tail[2]],[root[0],center-.016,root[2]],
            [root[0],center+.016,root[2]],[tail[0],center+.016,tail[2]],lamps[2],normal,41,style)
        }
      }
    }
  }
}

const canopySteel = color('#929b9c')
const canopyGlass = color('#62797e')
const stairStone = color('#90908a')
const rubber = color('#494d4b')
const opening = color('#293130')

function subwayEntrance(batch: GeometryBatch, glazing: GeometryBatch, geo: Geography, point: Point) {
  const frame = entranceFrame(geo,point)
  if (frame.powered) {
    const pave=(polygon:[number,number][],y:number,pigment:Color,kind:number)=>fitToTerrain(batch,geo,polygon,y,pigment,kind)
    const flat=naksFlatEntries[point[3]]
    if(flat) naksFlatCanopy(batch,glazing,geo,point,frame,flat,pave)
    else if(point[3]===naksExit4Label) naksExitFourCanopy(batch,glazing,geo,point,frame,pave)
    return
  }
  const { local, width, profile, station, number, fx, fz, depth, standard } = frame
  const connected = naksWalkThroughExits.has(point[3])
  const half = width*.5
  const flatCanopy = station === '서울대입구' && number === '3'
  const flatRoof = flatCanopy
  const glazedSides = flatCanopy || (station === '사당' && number === '3')
  const deep = depth ?? (profile === 3 ? 7.7 : 6.6)
  const stairs = entranceStairs(geo).get(point)
  const back = -deep
  const across: Normal = [fz,0,-fx]
  const front: Normal = [fx,0,fz]
  const eave = profile === 1 ? 2.38 : 2.64
  const arc = flatRoof ? .028 : profile === 3 ? .42 : .17
  const ceiling = (w: number) => eave+Math.sqrt(Math.max(0,1-(w/half)**2))*arc
  const ground = (u: number,v: number,offset: number): Vertex => {
    const p = local(u,0,v)
    p[1] = geo.meshHeight(p[0],p[2])+offset
    return p
  }
  const face = (u1: number,u2: number,v: number,y1: number,y2: number,c: Color, kind = 6) => {
    batch.quad(local(u1,y1,v),local(u2,y1,v),local(u2,y2,v),local(u1,y2,v),c,front,kind)
  }
  const top = (u1: number,u2: number,v1: number,v2: number,y: number,c: Color,kind = 6) => {
    batch.quad(local(u1,y,v1),local(u2,y,v1),local(u2,y,v2),local(u1,y,v2),c,UP,kind)
  }
  const side = (u: number, v1: number, v2: number, y1: number, y2: number, c: Color, normal = across) => {
    batch.quad(local(u,y1,v1),local(u,y1,v2),local(u,y2,v2),local(u,y2,v1),c,normal,6)
  }
  for (const u of standard ? [] : [-half,half]) {
    side(u,back,.12,0,.71,stairStone)
    top(u-.115,u+.115,back,.14,.72,stairStone)
    side(u-.11,back,.14,.2,.72,stairStone)
  }
  const paving = (left: number,right: number,near: number,far: number,h: number,c: Color,kind: number) => {
    batch.quad(ground(left,near,h),ground(right,near,h),ground(right,far,h),ground(left,far,h),c,UP,kind)
  }
  if (stairs) {
    const span = stairs.halfWidth
    const lower = stairs.landingY-stairs.steps*stairRise
    const last = -streetStepDepth(stairs,stairs.steps)
    const grout = color('#4f514c')
    const tilePigment = color('#706e63')
    const shade = new Color()
    const band = new Color()
    const shoulder = flatCanopy ? 1.83 : 1.72
    const pad: GroundPoint[] = [
      local(-half-shoulder,0,7.1),local(half+shoulder,0,7.1),
      local(half+shoulder,0,back-.42),local(-half-shoulder,0,back-.42),
    ].map(([x,,z]) => [x,z])
    const road = geo.nearest(point[1],point[2],true)?.segment
    let plaza = pad
    if (road) {
      const nx = -road.dz/road.length, nz = road.dx/road.length
      const streetCenter = road.ax*nx+road.az*nz
      const side = Math.sign(point[1]*nx+point[2]*nz-streetCenter) || 1
      const curbEdge = side > 0 ? road.rightEdge : -road.leftEdge
      plaza = clipPlane(pad,nx*side,nz*side,streetCenter*side+curbEdge+.095)
    }
    if (plaza.length >= 3) fitToTerrain(batch,geo,plaza,.151,stairStone,8)
    if (!standard && point[3]!==kuStationOne.label) {
      paving(-half-.58,half+.58,1.5,stairFront,.156,stairStone,8)
      top(-span,span,stairFront,0,stairs.landingY,stairStone,8)
    }
    for (let step = 0; step < stairs.steps; step++) {
      const front = -streetStepDepth(stairs,step), end = front-stairs.tread
      const high = stairs.landingY-step*stairRise, low = high-stairRise
      const light = .73+.27*Math.exp(-step*.11)
      shade.copy(stairStone).multiplyScalar(light)
      top(-span,span,front,end,low,shade,8)
      face(-span,span,front,low,high,shade)
      top(-span+.014,span-.014,front-.017,front-.056,low+.004,rubber)
      if (stairs.rest && step+1 === stairs.rest.after) {
        top(-span,span,end,end-stairs.rest.length,low,shade,8)
      }
    }
    const portalHeight = lower+2.48
    const recess = back-1.75
    if(!connected) {
      top(-span,span,last,recess,lower,grout,8)
      top(-span,span,back+.59,recess,portalHeight,grout)
      face(-span,span,back,portalHeight,.18,grout)
      face(-span,span,recess,lower,portalHeight,opening)
      top(-.075,.075,back+.31,back-.57,portalHeight-.015,color('#c5c7b0'),5)
    }
    for (const direction of [-1,1]) {
      const edge = span*direction
      const inward: Normal = [-direction*fz,0,direction*fx]
      if(!connected) side(edge,recess,back,lower,portalHeight,grout,inward)
      if(point[3]===exitThree.label)side(edge+.012*direction,back,0,lower,.71,grout,inward)
      if (standard) {
        // Sub-centimeter joints are part of the surface shader. The wall stays a single quad.
        batch.quad(local(edge,lower,0),local(edge,lower,back),local(edge,standard.sill,back),
          local(edge,standard.sill,0),tilePigment,inward,39,0,deep,standard.sill-lower)
      } else {
        for (let offset = 0; offset < deep; offset += .54) {
          const far = Math.min(deep,offset+.534)
          const brightness = .62+.38*Math.exp(-offset*.18)
          for (let y = lower; y < .69; y += .27) {
            band.copy(tilePigment).multiplyScalar(brightness*(.79+.19*y/(.8+Math.abs(lower))))
            side(edge,-far,-offset,y,Math.min(.71,y+.266),band,inward)
          }
          side(edge,-Math.min(deep,offset+.54),-far,lower,.71,grout,inward)
        }
      }
      const u = edge-direction*.13
      const beam = (start: number,end: number,y0: number,y1: number) => {
        batch.quad(local(u,y0,start),local(u,y1,end),local(u,y1+.048,end),local(u,y0+.048,start),canopySteel,across,6)
        batch.quad(local(u-.024,y0+.048,start),local(u+.024,y0+.048,start),local(u+.024,y1+.048,end),
          local(u-.024,y1+.048,end),canopySteel,UP,6)
      }
      if (stairs.rest) {
        const start=-stairs.rest.after*stairs.tread
        const end=start-stairs.rest.length
        const height=stairs.landingY-stairs.rest.after*stairRise+.89
        beam(.12,start,stairs.landingY+.88,height)
        beam(start,end,height,height)
        beam(end,last,height,lower+.89)
      } else {
        beam(.12,last,stairs.landingY+.88,lower+.89)
      }
      beam(last,back+.16,lower+.89,lower+.89)
      for (let v = -.38; v > back+.2; v -= 1.18) {
        const y = Math.max(lower,stairs.landingY-streetStairDrop(stairs,-v))+.86
        face(Math.min(u,edge),Math.max(u,edge),v,y,y+.036,canopySteel)
      }
    }
  } else {
    face(-half,half,back,.14,2.23,opening)
    for (let along = 1.4; along > back; along -= .58) {
      paving(-half-.48,half+.48,along,Math.max(back,along-.58),.114,stairStone,8)
    }
    for (let step = 0; step < 10; step++) {
      const z = .62-step*.56
      const y = .42-step*.025
      paving(-half+.17,half-.17,z,z-.56,y,stairStone,8)
      paving(-half+.17,half-.17,z,z-.036,y+.008,rubber,6)
    }
  }
  if (standard) {
    const tactileStrip: GroundPoint[]=[
      local(-half+.08,0,2.23),local(half-.08,0,2.23),
      local(half-.08,0,2.58),local(-half+.08,0,2.58),
    ].map(([x,,z])=>[x,z])
    fitToTerrain(batch,geo,tactileStrip,.194,tactile,9)
    stationCanopy(batch,glazing,geo,point,frame)
    return
  }
  if (point[3]===kuStationOne.label) {
    stationOneCanopy(batch,glazing,frame,geo)
    return
  }
  paving(-half+.11,half-.11,.76,1.18,.159,tactile,9)
  if (point[3]===exitThree.label) {
    paving(-1.344,1.6,.27,3.64,.189,stairStone,8)
    paving(-half+.044,half-.044,.76,1.18,.203,tactile,9)
    drawExitThree(batch,frame)
    return
  }
  if (point[3]===kuAnamExit2.label) {
    kuAnamExit2Canopy(batch,glazing,frame)
    return
  }
  if(point[3]===exitSixLabel){
    const bronze=color('#92675b'),aqua=color('#478887')
    const roof=(v:number)=>3.066-.008*v-.0204*v*v
    const n=12
    for(let j=0;j<n;j++){
      const a=back*j/n,b=back*(j+1)/n
      const ha=roof(a),hb=roof(b)
      glazing.quad(local(-half,ha,a),local(half,ha,a),local(half,hb,b),local(-half,hb,b),aqua,UP,13)
      if(j%2===0)tube(batch,local(-half,ha-.043,a),local(half,ha-.043,a),.043,bronze,.043,7)
      for(const k of [-1,1]){
        const u=k*half,normal:Normal=[fz*k,0,-fx*k]
        const quad=(dest:GeometryBatch,l:number,r:number,c:Color,kind:number)=>{
          const p=local(u,l,a),q=local(u,r,b),s=local(u,ha,a),t=local(u,hb,b)
          if(k>0)dest.quad(p,q,t,s,c,normal,kind)
          else dest.quad(q,p,s,t,c,normal,kind)
        }
        quad(batch,ha-.185,hb-.185,bronze,6)
        const opaque=j===3||j===6
        quad(opaque?batch:glazing,.705,.705,opaque?aqua:canopyGlass,opaque?6:13)
        tube(batch,local(u,.69,a),local(u,ha,a),j%3===0?.054:.018,bronze,.046,7)
        const edge=k*(half+.123)
        side(edge,b+.012,a-.012,.281,.662,color(j%3===0?'#989085':'#a49d92'),normal)
        side(edge,b+.012,a-.012,.107,.267,stairStone,normal)
      }
    }
    face(-half,half,.355,2.13,2.77,rubber)
    face(-half,half,back,.71,roof(back),aqua,6)
    return
  }
  if (!profile) return
  const rib = (along: number, thick: number, material: Color) => {
    const segments = flatRoof ? 1 : 6
    for (let k = 0; k < segments; k++) {
      const a = (2*k/segments-1)*half
      const b = (2*(k+1)/segments-1)*half
      const glass = material === canopyGlass
      const rim = glass ? 0 : .055
      const span = Math.max(.03,(b-a)/2)
      const tilt = (ceiling(a)-ceiling(b)) / (2*span)
      const normal = new Vector3(fz*tilt,1,-fx*tilt).normalize()
      batch.quad(local(a,ceiling(a)+rim,along-thick),local(b,ceiling(b)+rim,along-thick),
        local(b,ceiling(b)+rim,along+thick),local(a,ceiling(a)+rim,along+thick),material,
        [normal.x,normal.y,normal.z],glass ? 11 : 6)
    }
  }
  rib(back*.5,deep*.5,flatRoof ? color('#5f6260') : canopyGlass)
  for (let at = 0; at > back; at -= 1.48) {
    rib(at,.048,canopySteel)
    for (const u of [-half,half]) {
      side(u,at-.045,at+.045,.69,eave+.009,canopySteel)
      face(u-.045,u+.045,at,.69,eave,canopySteel)
    }
  }
  for (const u of [-half,half]) {
    side(u,back,.13,eave-.084,eave+.016,canopySteel)
    side(u,back,.13,1.06,1.105,canopySteel)
    if (glazedSides) {
      const glassTop = eave-.11
      const glassBottom = 1.09
      batch.quad(local(u,glassBottom,back),local(u,glassBottom,-.3),local(u,glassTop,-.3),local(u,glassTop,back),canopyGlass,across,13)
    }
  }
  const h = profile === 1 ? 2.22 : 2.45
  const panel = flatCanopy ? 1.08 : Math.min(width*.43,1.37)
  face(-panel,panel,.355,h-.32,h+.32,flatCanopy ? stairStone : rubber)
  if (flatCanopy) {
    const p = local(-half-.34,0,1.55)
    solidBox(batch,p[0],p[1],p[2],.23,2.86,.24,color('#4b8184'))
    solidBox(batch,p[0],p[1]+2.52,p[2],.28,.36,.27,tactile)
  }
}

const lampGalvanized = new Color('#98a2a3')
const lampFlange = new Color('#747d7c')
const lampHousing = new Color('#a7aeac')
const lampDiffuser = new Color('#edf1e7')
const numberInk = new Color('#323735')

function drawRoadLamp(batch:GeometryBatch,lamp:StreetLamp,profile:NonNullable<ReturnType<typeof streetLampProfile>>) {
  const {x,y,z,dx,dz}=lamp
  const {radius,height,arm,rise,heads}=profile
  const poleTone=lamp.profile==='cj-north'?color('#414b4b'):lampGalvanized
  const at = (a:number,h:number,w=0):Vertex => [x+dx*a-dz*w,y+h,z+dz*a+dx*w]
  if(lamp.profile==='memorial') {
    const iron=color('#303336')
    const post=new Wall(batch,at(0,0,-.16),at(0,0,.16),[dx,0,dz],height)
    post.fixture(0,.32,-.04,.061,-.16,.16,iron)
    post.fixture(.06,.26,.06,1.55,-.088,.088,iron)
    post.fixture(.06,.26,height-.98,height,-.088,.088,iron)
    for(const side of [-1,1]) {
      const slot=.16+side*.076
      post.fixture(slot-.014,slot+.014,1.55,height-.98,-.052,.052,iron)
    }
    for(const z of [-.053,.053]) post.fixture(.151,.169,1.55,height-.98,z-.009,z+.009,iron)
    post.surface(.12,.20,height-.80,height-.12,lampDiffuser,.09,14)
    post.fixture(.098,.222,.31,.72,.088,.097,lampFlange)
    for(const h of [.373,.669]) post.surface(.152,.168,h,h+.015,iron,.099,6)
    return
  }
  if(lamp.profile==='dakjang') {
    const iron=color('#303938')
    tube(batch,at(0,-.14),at(0,.11),.142,iron,.142,10)
    tube(batch,at(0,.11),at(0,.56),.117,iron,radius,10)
    tube(batch,at(0,.56),at(0,height+.16),radius*.77,iron,.043,10)
    for(const h of [.15,.48,height-.09,height+.11]) tube(batch,at(0,h),at(0,h+.05),.09,iron,.09,10)
    for(const side of heads) {
      const center=side*arm
      const lantern=(h:number)=>at(center,height+rise+h)
      tube(batch,at(0,height),at(center,height+.07),.032,iron,.032,8)
      tube(batch,at(0,height-.19),at(center*.78,height+.04),.018,iron,.018,6)
      tube(batch,at(center,height),lantern(-.18),.041,iron,.064,8)
      tube(batch,lantern(-.18),lantern(-.14),.064,iron,.117,6)
      for(let i=0;i<6;i++) {
        const angle=i*Math.PI/3
        const rib=(r:number,h:number,t=angle)=>at(center+r*Math.cos(t),height+rise+h,r*Math.sin(t))
        const next=angle+Math.PI/3,mid=(angle+next)/2
        batch.quad(rib(.11,-.14),rib(.16,.15),rib(.16,.15,next),rib(.11,-.14,next),lampDiffuser,
          [dx*Math.cos(mid)-dz*Math.sin(mid),0,dz*Math.cos(mid)+dx*Math.sin(mid)],14)
        tube(batch,rib(.11,-.14),rib(.16,.15),.012,iron,.012,5)
      }
      tube(batch,lantern(.15),lantern(.19),.201,iron,.198,6)
      tube(batch,lantern(.19),lantern(.30),.198,iron,.035,6)
      tube(batch,lantern(.30),lantern(.405),.034,iron,.006,6)
    }
    return
  }
  tube(batch,at(0,-.22),at(0,.16),radius*1.65,lampFlange,radius*1.54,8)
  tube(batch,at(0,.12),at(0,height+.18),radius,poleTone,.044,10)
  tube(batch,at(0,1.08),at(0,1.14),radius*1.03,lampFlange,radius*1.03,10)
  if(lamp.profile==='business-globe') {
    tube(batch,at(0,height),at(arm,height),.027,poleTone)
    tube(batch,at(arm,height),at(arm,height-.14),.031,poleTone)
    tube(batch,at(arm,height-.14),at(arm,height-.22),.042,lampHousing,.145,16)
    const globe=(a:number,b:number)=>at(arm+.26*Math.cos(a)*Math.cos(b),
      height+rise+.22*Math.sin(b),.26*Math.sin(a)*Math.cos(b))
    for(let row=-4;row<4;row++) for(let i=0;i<16;i++) {
      const a=i*Math.PI/8,b=a+Math.PI/8,c=row*Math.PI/8,d=c+Math.PI/8
      const mid=(a+b)/2,alt=(c+d)/2
      const normal:Normal=[(dx*Math.cos(mid)-dz*Math.sin(mid))*Math.cos(alt),Math.sin(alt),
        (dz*Math.cos(mid)+dx*Math.sin(mid))*Math.cos(alt)]
      batch.quad(globe(a,c),globe(a,d),globe(b,d),globe(b,c),lampDiffuser,normal,14)
    }
    return
  }
  if (lamp.numberPlate === 3) {
    const h=1.24
    const point=(across:number,lift:number,facing:number)=>at(facing,h+lift,across)
    const front:Normal=[dx,0,dz]
    batch.quad(point(-.064,-.073,radius),point(.064,-.073,radius),
      point(.064,.073,radius),point(-.064,.073,radius),lampDiffuser,front,6)
    const ink=(a:number,b:number,c:number,d:number)=>batch.quad(point(a,b,radius+.002),
      point(c,b,radius+.002),point(c,d,radius+.002),point(a,d,radius+.002),numberInk,front,6)
    for (const y of [-.047,-.005,.037]) ink(-.026,y,.026,y+.010)
    ink(.016,-.047,.026,.047)
  }
  for (const side of heads) {
    tube(batch,at(0,height-.29),at(side*arm*.29,height-.02),.055,poleTone,.038,8)
    tube(batch,at(side*arm*.29,height-.02),at(side*(arm-.26),height+rise-.031),.039,poleTone,.024,8)
    const fixture = (u:number,v:number,h:number) => at(side*(arm+u),height+rise+h,v)
    const shell:Vertex[] = [fixture(-.31,0,0),fixture(-.18,-.12,0),fixture(.16,-.124,0),fixture(.29,0,0),
      fixture(.16,.124,0),fixture(-.18,.12,0)]
    const riseTop = fixture(-.035,0,.084)
    const shine = fixture(.018,0,-.027)
    for (let i=0;i<shell.length;i++) {
      const a=shell[i],b=shell[(i+1)%shell.length]
      batch.tri(a,b,riseTop,lampHousing,UP,6)
      batch.tri(b,a,shine,lampDiffuser,[0,-1,0],14)
    }
  }
}

function streetFurniture(group: Group,geo: Geography,material: Material) {
  const batch = new GeometryBatch()
  if (geo.data.id === 'korea-university') {
    kuAnamRoBoundary(batch,geo)
    kuGateTrafficSigns(batch,geo)
  }
  const pole = color('#6b7879'), metal = color('#7e8b89'), roof = color('#4c6d5a')
  const sign = color('#307f59'), yellow = color('#eed24b'), warm = color('#ffe6af'), dark = color('#262d30')
  const signals = geo.data.markings?.signals ?? []
  const replaced = new Set(geo.data.markings?.replacedSignals)
  const lamps = ['#fa160c','#ffc12b','#1df36b'].map(color)
  const plan=createSignalPlan(geo.data)
  const signOffset=geo.data.storefronts?.length ?? 0
  for (const signal of signals) {
    if (signal[5] === 'ganggamchan' || !hasSurveyedTraffic(geo.data.id,signal[0],signal[1])) {
      if (signal[4]===7) pedestrianSignalPole(batch,geo,plan,signal[0],signal[1])
      else trafficSignal(batch,geo,signal,metal,dark,lamps,signOffset,plan)
    }
  }
  for(const {x,z} of plan.extraPedestrianHeads) pedestrianSignalPole(batch,geo,plan,x,z)
  surveyTrafficFixtures(group,geo,material,()=>new GeometryBatch(),plan)
  for (const [i,point] of geo.data.points.entries()) {
    const [kind,x,z,label] = point
    if (kind !== 1 && kind !== 2) continue
    const base = geo.rawHeight(x,z)
    if (kind === 1 && label.includes('|')) {
      const glazing = new GeometryBatch()
      subwayEntrance(batch,glazing,geo,point)
      glazing.finish(group,material,canopyGlazingPrefix+label)
    } else if (kind === 1) {
      solidBox(batch,x,base,z,2.86,.20,3.12,metal)
      solidBox(batch,x-.33,base,z-1.43,.06,2.38,.06,pole)
      solidBox(batch,x+.88,base,z-1.43,.06,2.38,.06,pole)
      solidBox(batch,x-.33,base,z+1.43,.06,2.38,.06,pole)
      solidBox(batch,x+.88,base,z+1.43,.06,2.38,.06,pole)
      solidBox(batch,x+.27,base+2.33,z,2.08,.14,3.28,roof)
      solidBox(batch,x,base+1.97,z+1.62,1.38,.28,.05,sign)
      solidBox(batch,x-.52,base+2.01,z+1.66,.22,.20,.03,yellow)
    }
    if (kind === 2 && !replaced.has(i) && !hasSurveyedTraffic(geo.data.id,x,z)) {
      const link = geo.nearest(x,z,true)
      if (!link) continue
      const s = link.segment
      const edge = s.rightEdge+.95
      const x0 = link.x-s.dz/s.length*edge, z0 = link.z+s.dx/s.length*edge
      const ground = geo.rawHeight(x0,z0)
      solidBox(batch,x0,ground,z0,.13,5.6,.13,pole)
      solidBox(batch,x0,ground+4.83,z0,.24,.64,.24,dark)
      solidBox(batch,x0,ground+5.27,z0+.126,.11,.11,.025,color('#b7452c'),5)
    }
  }
  for (const lamp of streetLamps(geo)) {
    const profile=streetLampProfile(lamp)
    if (profile) {
      drawRoadLamp(batch,lamp,profile)
      continue
    }
    const {x,y,z,dx,dz}=lamp
    solidBox(batch,x,y,z,.108,streetLampHeight,.108,pole)
    const beam = (at: number, across: number, lift: number): Vertex => [
      x+dx*at-dz*across,y+streetLampHeight+lift,z+dz*at+dx*across,
    ]
    const beamEnd = .93
    batch.quad(beam(0,-.054,-.10),beam(beamEnd,-.054,-.10),beam(beamEnd,-.054,0),beam(0,-.054,0),pole,[dz,0,-dx],6)
    batch.quad(beam(0,.054,-.10),beam(beamEnd,.054,-.10),beam(beamEnd,.054,0),beam(0,.054,0),pole,[-dz,0,dx],6)
    batch.quad(beam(0,-.054,0),beam(beamEnd,-.054,0),beam(beamEnd,.054,0),beam(0,.054,0),pole,UP,6)
    batch.quad(beam(.73,-.105,-.102),beam(.99,-.105,-.102),beam(.99,.105,-.102),beam(.73,.105,-.102),warm,[0,-1,0],14)
  }
  if (geo.data.id==='korea-university') {
    anamUtilities(batch,geo,(x,y,z,w,h,d,tint)=>solidBox(batch,x,y,z,w,h,d,tint))
  }
  batch.finish(group,material,'Street fixtures')
}

const chamsariCanopies='Canopies Chamsari sidewalks'
const plazaGardenCanopies='Canopies KU Central Plaza'
const sangnamCanopies='Canopies Sangnam gate walk'
function treeCards(alignTrunks=false) {
  const geometry = new BufferGeometry()
  const position: number[] = [], uv: number[] = [], horizontal: number[] = []
  const index: number[] = []
  function plane(corners: Vertex[], column: number) {
    const base = position.length/3
    const u = column/4
    // The two side views in tree-canopies.webp have their roots at
    // 47% and 64.5% of the cell width. Pivot each plane at that root.
    if(alignTrunks)for(const vertex of corners){
      if(column===0)vertex[0]+=.03*half*2
      if(column===1)vertex[2]+=.145*half*2
    }
    position.push(...corners.flat())
    horizontal.push(...Array(4).fill(Number(column === 2)))
    uv.push(u,0,u+.25,0,u+.25,1,u,1)
    index.push(base,base+1,base+2,base,base+2,base+3)
  }
  // The three images are orthographic renders of the same tree.
  const half = .584
  const bottom = -.084
  const top = 1.084
  plane([[-half,bottom,0],[half,bottom,0],[half,top,0],[-half,top,0]],0)
  plane([[0,bottom,half],[0,bottom,-half],[0,top,-half],[0,top,half]],1)
  plane([[-half,.70,half],[half,.70,half],[half,.70,-half],[-half,.70,-half]],2)
  geometry.setAttribute('position',new BufferAttribute(Float32Array.from(position),3))
  geometry.setAttribute('uv',new BufferAttribute(Float32Array.from(uv),2))
  geometry.setAttribute('horizontalCard',new BufferAttribute(Float32Array.from(horizontal),1))
  geometry.setIndex(index)
  geometry.computeVertexNormals()
  return geometry
}

type Tree = { x: number; z: number; h: number; shape: number; species: string; lift: number }

function plantTrees(group: Group, geo: Geography) {
  const tiles = new Map<string,Tree[]>()
  const planeTrees = geo.data.id === 'nakseongdae' ? naksPlaneTrees : []
  const random = (a: number, b: number) => {
    const raw = Math.sin(a * 14.123 + b * 81.015) * 4137.17
    return raw - Math.floor(raw)
  }
  const place = (x: number, z: number, h: number, species = '', lift = 0,
                 key = 'Canopies '+Math.floor(x/360) + '/' + Math.floor(z/360)) => {
    if (geo.data.id==='korea-university' && (ringContains(hwajeongPlaza,x,z) || sudangDeckClearsTrees(x,z))) return
    if(geo.data.id==='korea-university' && (forestFloor(x,z)!==undefined || scienceZones.some(zone=>zone.excludeTree?.(x,z))))return
    const tree = { x,z,h,shape:random(x,z),species,lift }
    const tile = tiles.get(key)
    if (tile) tile.push(tree)
    else tiles.set(key,[tree])
  }
  for (const [kind,x,z,species] of geo.data.points) {
    if (!streetTreeVisible(geo,kind,x,z)) continue
    const stationTree = kind === 4 && species === '양버즘나무' && planeTrees.find(tree => tree.x === x && tree.z === z)
    if (stationTree) {
      place(x,z,stationTree.height,species,.19,naksPlaneTreeFallback)
      continue
    }
    const shrub=geo.data.id==='nakseongdae'&&kind===4 ? naksStreetShrub(x,z,species) : undefined
    const height=shrub?.low ? .68+random(x,z)*.36 : 5.7+random(x+31,z)*4.5
    // Center both crossed tree images on the same trunk used by StreetMotion.
    if(geo.data.id==='korea-university' && kind===4 && x>-555 && x< -526 && z>380 && z<742){
      const road=geo.nearest(x,z,false)
      if(road && isChamsariMain(road.segment) && road.distance<8){
        place(x,z,height,species,.16,chamsariCanopies)
        continue
      }
    }
    const wall=shrub?.retainingWall
    const lift=wall ? Math.max(0,geo.meshHeight(x,wall.edge)+wall.rise-geo.meshHeight(x,z)-.16) : 0
    place(x,z,height,species,lift)
  }
  if(geo.hasSamho) for(const [x,z,h,species] of samhoTrees) {
    if(geo.walkable(x,z) && !geo.data.points.some(point=>point[0]===4 && Math.hypot(point[1]-x,point[2]-z)<1.45)) {
      place(x,z,h,species,.19)
    }
  }
  if (geo.data.id === 'nakseongdae') {
    for (const {x,z,height} of kkachiWoodland()) {
      if (geo.walkable(x,z) && !geo.kkachiSouthPavement(x,z)) place(x,z,height)
    }
    for (const [x,z,h,species] of civicTrees) {
      if (geo.walkable(x,z)) place(x,z,h,species)
    }
  }
  if (geo.data.id === 'korea-university') {
    for (const {point:[x,z],height,species} of [...kuMonumentPlanting,...tigerPlanting]) {
      if (geo.walkable(x,z)) place(x,z,height,species)
    }
    for(const [i,[u,v]] of plazaSaplings.entries())place(...campusWorld(u,v),5.8+Math.sin(i*2.6),'은행나무',.24,plazaGardenCanopies)
    for(const [u,v,h] of [...eastVergeTrees,...westTrees]) place(...campusWorld(u,v),h,'단풍나무')
    for (const [x,z,height,species] of [...exitOneApproachTrees,...centennialTrees]) place(x,z,height,species)
    place(...homeNPlanterTree,2.89,'',.40)
    for (const {u,d,height} of nakwonPlanterTrees) place(...nakwonPoint(u,d),height,'',.55)
    for(const [u,d,h] of [[23.61,8.64,4.34],[25.18,8.52,4.08]]) place(...futurePlazaPoint(u,d),h,'단풍나무',.32)
    const terrace=futurePlazaFloor((x,z)=>geo.meshHeight(x,z))+futureRoofHeight+.41
    for(const [u,d,h] of futureRoofTrees) {
      const [x,z]=futurePlazaPoint(u,d)
      place(x,z,h,'',terrace-geo.rawHeight(x,z))
    }
    for (const [offset,depth,height,species] of kuFutureTrees) place(...kuFutureFrontPoint(kuFutureDoorCenter+offset,depth),height,species,.25)
    for(const [along,depth,height] of [[-6.4,52.4,4.36],[4.8,52.1,3.15],[-14.2,28.3,6.2]]) {
      place(...mainHallCourtPoint(along,depth),height,'',.10)
    }
    for (const [x,z,height] of kuBusinessMainPines) if (geo.walkable(x,z)) place(x,z,height,'소나무')
    for(const {x,z,height,lift} of plazaTrees) {
      place(x,z,height,'',geo.meshHeight(x,z)+lift-geo.rawHeight(x,z),dakjangPlaneFallback)
    }
    for (const [u,d,height] of dakjangBackTrees) {
      const [x,z]=dakjangPoint(u,d)
      if (geo.walkable(x,z)) place(x,z,height,'소나무')
    }
    for (const {u,d,height} of lawApproachTrees) place(...kuLawCafePoint(u,d),height,'소나무',.13)
    for (const [u,d,height] of newLawStairPines) place(...newLawStairPoint(u,d),height,'소나무')
    for (const [u,d,height] of newLawStairShrubs) place(...newLawStairPoint(u,d),height,'주목')
    for (const [u,d,height] of alumniParkingTrees) if (geo.walkable(...alumniPoint(u,d))) place(...alumniPoint(u,d),height,'')
    for (const [u,d,height] of graduateLibraryPlanting) place(...graduateLibraryPoint(u,d),height,'주목')
    for (const [u,d,height] of squirrelWoodland) place(...exchangePoint(u,d),height,'소나무')
    for (const [u,d,height] of kuOldLawPines) place(...kuOldLawPoint(u,d),height,'소나무',.20)
    for (const [u,d,height] of libraryBikeCourtTrees) place(...kuOldLawPoint(u,d),height,'느티나무',.16)
    for (const [u,d,height,species] of [...politicalParkingTrees,...politicalTerraceTrees]) {
      const [x,z]=politicalParkingPoint(u,d)
      if (geo.walkable(x,z)) place(x,z,height,species)
    }
    for(const [u,d,h] of tigerShade)place(...uphillPoint(u,d),h,'느티나무',.18,sangnamCanopies)
    for(const {offset,d,height} of uphillTrees)place(...uphillPoint(offset,d),height,'느티나무',.19,sangnamCanopies)
    for(const bed of uphillBeds){
      for(let d=bed.start+.37;d<bed.end-.15;d+=.62){
        const [x,z]=uphillPoint(bed.side*(uphillEdge+.4+.14*random(d,2)),d)
        place(x,z,.59+.36*random(x,z),'회양목',.21,sangnamCanopies)
      }
    }
    for(const [x,z] of gateHedge){
      place(x,z,3.12+random(x,z)*.96,'회양목',.12,sangnamCanopies)
    }
    for (const [u,d,height] of politicalGateTrees) {
      const [x,z]=politicalGatePoint(u,d)
      if (geo.walkable(x,z)) place(x,z,height,'느티나무',0,sangnamCanopies)
    }
    for(let i=0;i<11;i++){
      const [x,z]=politicalGatePoint(3.94+.27*Math.sin(i*1.8),1.45+i*.62)
      place(x,z,2.2+random(x,z)*1.39,'회양목',.08,sangnamCanopies)
    }
    for (const [u,v,height] of kuLawGateTrees) {
      if (u<0) continue // West group is built from the same roots in drawLawPines.
      const [x,z]=kuLawGatePoint(u,v)
      if (geo.walkable(x,z)) place(x,z,height,'소나무')
    }
    for (const [u,v,height,species] of kuLawGateRoadsideTrees) {
      const [x,z]=kuLawGatePoint(u,v)
      if (geo.walkable(x,z)) place(x,z,height,species)
    }
    for (const [x,z,height,species] of jongamJunctionPlantings) {
      if (geo.walkable(x,z)) place(x,z,height,species)
    }
    place(...point86(6.647,1.187),6.05,'느티나무')
    place(...point86(5.203,2.176),4.356,'느티나무')
    for (const [x,z,height,species] of jongamAlleyTrees) {
      if (geo.walkable(x,z)) place(x,z,height,species)
    }
    for (const [along,across,height,species] of bukaksanPlantings) {
      const [x,z]=bukaksanPoint(along,across)
      if (geo.walkable(x,z)) place(x,z,height,species)
    }
    for (let station=bukaksanHedge.start;station<bukaksanHedge.end;station+=.67) {
      const [x,z]=bukaksanPoint(station,bukaksanHedge.across+.15*random(station,5))
      if (geo.walkable(x,z)) place(x,z,.67+.36*random(x,z),'회양목')
    }
    for (const [x,z,height,species] of kuLanguageApproachTrees) place(x,z,height,species)
    for(const [i,u] of shadeTrees.entries())place(...garden.point(u,1.24),i%2?2.43:2.86,'소나무',3.61)
    for(const [i,h] of [1.32,1.94,1.61,2.13,1.54].entries())place(...suite.point(15.6+.39*i,-.63),h,'',.65)
    for(const [i,h] of [1.61,1.28,1.45,1.18,1.33,1.59,1.72,1.39,1.54].entries())
      place(...fishRow.point(7.62+i*.426,-.54),h,'',.88)
    for(const [x,z,height] of laneTrees)place(x,z,height)
    for (const [x,z,height] of [...ridgeTrees,...dormWoodland,...courtTrees,...hillTrees]) if (geo.walkable(x,z)) place(x,z,height)
    for (const [x,z,height] of anamIslandPines) place(x,z,height,'소나무',.24)
    for (const [x,z,height,species] of kuAnamRoWoodland) {
      const route=geo.nearest(x,z,false)
      if (geo.walkable(x,z) && (!route || route.distance > route.segment.road[1]*.5+.6)) place(x,z,height,species)
    }
    for (const {point:[x,z],height} of [...kuInternationalPines,...kuCinemaPines]) {
      if (geo.walkable(x,z)) place(x,z,height,'소나무',.17)
    }
    for (const {point:[x,z],height} of studentUnionTrees) {
      place(x,z,height,'',.10)
    }
    const inchonGrade=(x:number,z:number)=>geo.meshHeight(x,z)
    const inchonBase=inchonFloor(inchonGrade)
    for(const [u,d,height] of inchonPines) {
      const [x,z]=inchonPoint(u,d)
      place(x,z,height,'소나무',inchonBase-inchonGrade(x,z)-.13)
    }
    for(const [x,z,height] of inchonRockTrees) place(x,z,height,'느티나무',.08)
    for (const {u,depth,height} of kuMemorialTrees) {
      const [x,z]=kuMemorialPoint(u,depth)
      place(x,z,height,'',.56)
    }
    const terrain = (x:number,z:number)=>geo.meshHeight(x,z)
    for (const [i,[u,depth]] of jayuTrees.entries()) {
      const [x,z]=jayuPoint(u,depth)
      const lift=jayuDatum(u,terrain)+jayuTop+.073-terrain(x,z)
      place(x,z,9.45+(i%3)*.75,'양버즘나무',lift)
    }
    for (const {x,z,height,lift} of plazaPlanes) {
      place(x,z,height,'',geo.meshHeight(x,z)+lift-geo.rawHeight(x,z),dakjangPlaneFallback)
    }
    for (const [x,z,height,species] of democracyPlazaCanopies) {
      if (geo.walkable(x,z)) place(x,z,height,species)
    }
  }
  let generated = 0
  for (const [kind, area] of geo.data.areas) {
    if (kind !== 1 && kind !== 2) continue
    const [x0,z0,x1,z1] = boundsOf(area[0])
    const spacing = kind === 2 ? 19 : 16
    for (let i = 0; i <= (x1-x0)/spacing && generated < 1450; i++) {
      for (let j = 0; j <= (z1-z0)/spacing && generated < 1450; j++) {
        const x = x0+(i+.15+.65*random(i,j))*spacing, z = z0+(j+.15+.65*random(j+4,i))*spacing
        if (random(x,z) < (kind === 2 ? .21 : .55) || !polygonContains(area,x,z) || !geo.walkable(x,z) || geo.kkachiSouthPavement(x,z)) continue
        if (geo.data.id === 'korea-university') {
          if (Math.hypot(x-anamFiveWayCenter[0],z-anamFiveWayCenter[1])<42) continue
          // Dedicated planting follows the perimeter and crosswalk of the Main Hall lawns.
          const [u,v]=campusLocal(x,z)
          if(v>135 && v<202 && u>-43 && u<37)continue
        }
        const nearby = geo.nearest(x,z,false)
        if (nearby && nearby.distance < nearby.segment.road[1]*.5+1.2) continue
        place(x,z,4+random(x+31,z)*7.1)
        generated++
      }
    }
  }
  const matrix = new Matrix4(), position = new Vector3(), scale = new Vector3(), rotation = new Quaternion()
  const axis = new Vector3(0,1,0), tint = new Color()
  for (const [id,trees] of tiles) {
    const alignTrunks=id===plazaGardenCanopies || id===sangnamCanopies || id===chamsariCanopies
    const crowns = new InstancedMesh(treeCards(alignTrunks),leafMaterial,trees.length)
    crowns.name = id
    for (const [i,{x,z,h,shape,species,lift}] of trees.entries()) {
      const ground = (alignTrunks ? geo.meshHeight(x,z) : geo.rawHeight(x,z))+lift
      const narrow = species.includes('소나무') || species.includes('메타세')
      const ginkgo = species.includes('은행')
      const spread = id===sangnamCanopies && species==='회양목' ? h*1.38 :
        id === naksPlaneTreeFallback ? h*.47 : h*((narrow ? .55 : ginkgo ? .65 : .77)+.22*shape)
      rotation.setFromAxisAngle(axis,shape*Math.PI*2)
      matrix.compose(position.set(x,ground,z),rotation,scale.set(spread,h,spread))
      crowns.setMatrixAt(i,matrix)
      tint.setHSL(ginkgo ? .145 : .25,.11,.80+shape*.12)
      crowns.setColorAt(i,tint)
    }
    crowns.computeBoundingSphere()
    group.add(crowns)
  }
}

export async function buildMeshes(
  geo: Geography, material: Material, signal: AbortSignal,
  pause = () => new Promise<void>(resolve => requestAnimationFrame(() => resolve())),
  progress?: (stage:WorldBuildStage)=>void,
) {
  const scene = new Group()
  try {
    terrainMesh(scene,geo,material)
    const tiles = new Map<string, GeometryBatch>()
    // Building batches participate in the same cube and shadow passes as
    // the campus facades. Keep lane paint and plaza paving out of both.
    const structures = new Map<string, GeometryBatch>()
    const tileFor=(pool:Map<string,GeometryBatch>)=>(x:number,z:number)=>{
      // Larger batches keep the expanded banks in view without a draw per small block.
      const tileSize = 220
      const key = tileSize+'/'+Math.floor(x/tileSize)+'/'+Math.floor(z/tileSize)
      let batch = pool.get(key)
      if (!batch) {
        batch = new GeometryBatch()
        batch.scienceSignBase=marniSignIndex(geo.data.storefronts?.length ?? 0)+kuMarniSigns.length
        pool.set(key, batch)
      }
      return batch
    }
    const tile=tileFor(tiles)
    const waterAreas = new GeometryBatch()
    for (const [kind,shape] of geo.data.areas) {
      if (geo.data.id==='korea-university' && kind===0 && (isKuStreamArea(shape) || isInchonRockCatchment(shape))) continue
      const [x0,z0,x1,z1] = boundsOf(shape[0])
      const batch = kind === 0 ? waterAreas : tile((x0+x1)*.5,(z0+z1)*.5)
      surfacePatch(batch,geo,kind,shape)
    }
    if (geo.data.id === 'korea-university') {
      const plaza = new GeometryBatch()
      democracyPlazaPaving((outline,lift,pigment,kind) => fitToTerrain(plaza,geo,outline,lift,pigment,kind))
      drawJayuMaru(tile(...jayuPoint(0,5)),geo)
      kuCinemaApproach(plaza,geo,(outline,lift,pigment,kind) => fitToTerrain(plaza,geo,outline,lift,pigment,kind))
      piVilleApproach((outline,lift,pigment,kind) => fitToTerrain(plaza,geo,outline,lift,pigment,kind))
      kuMediaEntryApproach((outline,lift,pigment,kind) => fitToTerrain(plaza,geo,outline,lift,pigment,kind))
      kuMemorialApproach((outline,lift,pigment,kind) => fitToTerrain(plaza,geo,outline,lift,pigment,kind))
      plaza.finish(scene,material,'Democracy Plaza paving')
      const court = new GeometryBatch()
      dakjangStreetPaving((outline,lift,pigment,kind)=>fitToTerrain(court,geo,outline,lift,pigment,kind))
      dakjangPaving((outline,lift,pigment,kind)=>fitToTerrain(court,geo,outline,lift,pigment,kind))
      dakjangFixtures(court,(x,z)=>geo.meshHeight(x,z),dakjangSignIndex(geo.data.storefronts?.length ?? 0))
      dakjangStreetFurniture(court,(x,z)=>geo.meshHeight(x,z))
      court.finish(scene,material,'Dakjang courts and parking exit')
      const garden = new GeometryBatch()
      woodangApproach((outline,lift,pigment,kind)=>fitToTerrain(garden,geo,outline,lift,pigment,kind))
      woodangGarden(garden,(x,z)=>geo.meshHeight(x,z),geo.data.storefronts?.length ?? 0)
      garden.finish(scene,material,'Woodang Hall planters')
    }
    if (geo.data.id==='korea-university') {
      const channel=new GeometryBatch()
      drawKuJeongneungStream(geo,channel,waterAreas)
      channel.finish(scene,material,'Jeongneung stream banks')
    }
    waterAreas.finish(scene,material,'Water')
    for (const [name,batch] of tiles) batch.finish(scene,material,'Land tile '+name)
    tiles.clear()
    progress?.('roads')
    if(geo.data.id==='korea-university'){
      drawForest(tile(-324,22),geo)
      const garden=tile(-354,111)
      drawWestGarden(garden,geo,(outline,lift,tint,kind)=>fitToTerrain(garden,geo,outline,lift,tint,kind))
    }
    for(const flights of geo.footFlights.values())for(const f of flights){
      drawFootFlight(tile(...f.at(.5,0)),f,(x,z)=>geo.meshHeight(x,z))
    }
    await pause()
    signal.throwIfAborted()
    // Lower class numbers represent through roads. Claim their pavement before
    // side streets and pedestrian links, without reordering the navigation data.
    const coverage = geo.data.id==='korea-university' ? new RoadCoverage() : undefined
    const pavementPlanes=new Map<number,number[]>()
    const priority=(s:RoadSegment)=>s.road[3] && kuJongamBridgeRoad(s.road[5],s.road[3],s.ax,s.az,s.bx,s.bz) ? -1 : s.road[0]
    const segments = coverage ? geo.segments.slice().sort((a,b)=>priority(a)-priority(b)) : geo.segments
    for (let i = 0; i < segments.length; i++) {
      const segment = segments[i]
      if(!geo.footFlights.has(segment.road))streetSurface(tile(segment.ax,segment.az),geo,segment,coverage)
      if (i % 1536 === 1535) {
        await pause()
        signal.throwIfAborted()
      }
    }
    if (geo.data.id === 'nakseongdae') {
      kkachiCut(geo,tile,geo.data.storefronts?.length ?? 0,(batch,outline,lift,pigment,kind)=>fitToTerrain(batch,geo,outline,lift,pigment,kind))
      const namhyeonCrossingTile=tile(855,144)
      namhyeonCrossingStreet(namhyeonCrossingTile,geo,
        (outline,lift,pigment,kind)=>fitToTerrain(namhyeonCrossingTile,geo,outline,lift,pigment,kind))
      const whiteCubeTile=tile(794,166)
      whiteCubeForecourt((outline,lift,pigment,kind)=>fitToTerrain(whiteCubeTile,geo,outline,lift,pigment,kind))
      const engineeringTile=tile(825,117), engineeringGlass=new GeometryBatch()
      const engineeringSignOffset=geo.data.storefronts?.length ?? 0
      engineeringStreet(engineeringTile,engineeringGlass,geo,engineeringSignOffset,
        (outline,height,pigment,kind)=>fitToTerrain(engineeringTile,geo,outline,height,pigment,kind))
      engineeringGlass.finish(scene,material,canopyGlazingPrefix+'20142')
      const artWestTile=tile(181,78)
      artHighSchoolWestStreet(artWestTile,geo,engineeringSignOffset,
        (outline,height,pigment,kind)=>fitToTerrain(artWestTile,geo,outline,height,pigment,kind))
      const inheonStopTile=tile(273,155), inheonGlass=new GeometryBatch()
      inheonSouthSidewalk(inheonStopTile,geo,(outline,lift,tint,kind)=>fitToTerrain(inheonStopTile,geo,outline,lift,tint,kind))
      inheonShelter(inheonStopTile,inheonGlass,geo,geo.data.storefronts?.length ?? 0,
        (outline,lift,tint,kind)=>fitToTerrain(inheonStopTile,geo,outline,lift,tint,kind))
      inheonGlass.finish(scene,material,canopyGlazingPrefix+'21124')
      const schoolBridgeTile=tile(945,98)
      sadangSchoolBridge(schoolBridgeTile,geo,geo.data.storefronts?.length ?? 0)
      sadangSchoolMedianRail(schoolBridgeTile,geo)
      namhyeonSouthStreet(geo,tile,(batch,outline,lift,pigment,kind)=>fitToTerrain(batch,geo,outline,lift,pigment,kind))
      const publicParking=tile(1370,23)
      sadangParking(geo,publicParking,(outline,lift,pigment,kind)=>fitToTerrain(publicParking,geo,outline,lift,pigment,kind),geo.data.storefronts?.length ?? 0)
      sadangSchoolNorthStreet(geo,tile,(batch,outline,lift,pigment,kind)=>fitToTerrain(batch,geo,outline,lift,pigment,kind))
      const namhyeonShelterGlass=new GeometryBatch()
      namhyeonStop(tile(1218,68),namhyeonShelterGlass,geo,geo.data.storefronts?.length ?? 0)
      namhyeonShelterGlass.finish(scene,material,canopyGlazingPrefix+'21126')
      const artistsStop=tile(917,122)
      const artistsGlass=new GeometryBatch()
      sadangArtistsStreet(artistsStop,artistsGlass,geo,geo.data.storefronts?.length ?? 0,
        (outline,y,pigment,kind)=>fitToTerrain(artistsStop,geo,outline,y,pigment,kind))
      artistsGlass.finish(scene,material,canopyGlazingPrefix+'21125')
      const busStop = tile(1635,310)
      sadangBusStop(busStop,geo,(outline,y,pigment,kind) => fitToTerrain(busStop,geo,outline,y,pigment,kind))
      const museum = tile(1410,92)
      namSeoulForecourt(museum,geo,(outline,y,pigment,kind) => fitToTerrain(museum,geo,outline,y,pigment,kind))
      const signOffset = geo.data.storefronts?.length ?? 0
      const civic = tile(-1026,-136), memorial = tile(-233,244), meeting = tile(1520,21)
      const station = tile(...naksFuelCenter)
      naksStationStreet(station,geo,(outline,y,pigment,kind)=>fitToTerrain(station,geo,outline,y,pigment,kind),signOffset)
      const solbat = tile(-36,-102)
      solbatAlleyStreet(solbat,geo,(outline,y,pigment,kind)=>fitToTerrain(solbat,geo,outline,y,pigment,kind))
      const solbatFront=tile(-73,-94)
      solbatFourStreet(solbatFront,geo,(outline,y,pigment,kind)=>fitToTerrain(solbatFront,geo,outline,y,pigment,kind))
      solbatTwoStreet(solbatFront,geo,(outline,y,pigment,kind)=>fitToTerrain(solbatFront,geo,outline,y,pigment,kind))
      const solbatWest=tile(-89,-92)
      solbatOneStreet(solbatWest,geo,(outline,y,pigment,kind)=>fitToTerrain(solbatWest,geo,outline,y,pigment,kind))
      const gateLane = tile(26,-76)
      gateLanePavement(gateLane,geo,(outline,y,pigment,kind)=>fitToTerrain(gateLane,geo,outline,y,pigment,kind))
      buildNaksStreetLift(tile(naksStreetLift.x,naksStreetLift.z),geo)
      const exitForecourts = tile(39,15)
      naksStationForecourts(exitForecourts,geo,(outline,y,pigment,kind)=>fitToTerrain(exitForecourts,geo,outline,y,pigment,kind),signOffset)
      const corner244=tile(4,17)
      naks244Corner(corner244,geo,(outline,y,pigment,kind)=>fitToTerrain(corner244,geo,outline,y,pigment,kind),signOffset)
      const exitSix = tile(-23,-26)
      naksDaangnDisplay(exitSix,geo,signOffset)
      naksExitSixSidewalk(exitSix,geo,(outline,y,pigment,kind)=>fitToTerrain(exitSix,geo,outline,y,pigment,kind),stationAsphalt)
      const exitThree=tile(-25,13)
      naksExitThreePlaza(exitThree,geo,(outline,y,pigment,kind)=>fitToTerrain(exitThree,geo,outline,y,pigment,kind))
      const kyungdongRearTile=tile(-34,52)
      kyungdongRearPaving(kyungdongRearTile,geo,(outline,y,pigment,kind)=>fitToTerrain(kyungdongRearTile,geo,outline,y,pigment,kind))
      if (geo.hyeongjeFront) {
        const {x,z}=geo.hyeongjeFront
        const frontage=tile(x,z)
        hyeongjePaving(geo.hyeongjeFront,(outline,y,pigment,kind)=>fitToTerrain(frontage,geo,outline,y,pigment,kind))
      }
      const burnett=geo.burnettFront
      if(burnett) {
        const frontage=tile(burnett.x,burnett.z)
        burnettForecourt(burnett,(outline,y,pigment,kind)=>fitToTerrain(frontage,geo,outline,y,pigment,kind))
      }
      const tugari=geo.tugariFront
      if(tugari) {
        const frontage=tile(tugari.x,tugari.z)
        tugariForecourt(tugari,(outline,y,pigment,kind)=>fitToTerrain(frontage,geo,outline,y,pigment,kind))
      }
      const front597=geo.bongcheon597Front
      if(front597) {
        const frontage=tile(front597.x,front597.z)
        bongcheon597Forecourt(front597,(outline,y,pigment,kind)=>fitToTerrain(frontage,geo,outline,y,pigment,kind))
      }
      if(geo.wowFront && geo.gopchangFront) {
        const yeokgil=tile(-150,45)
        yeokgilShopStreet(yeokgil,geo,(outline,y,pigment,kind)=>fitToTerrain(yeokgil,geo,outline,y,pigment,kind),signOffset)
      }
      if(geo.hasSamho) {
        const court=tile(-166,66)
        samhoCourt(court,geo,(outline,y,pigment,kind)=>fitToTerrain(court,geo,outline,y,pigment,kind),signOffset)
      }
      if(geo.samilFront) {
        const office=tile(geo.samilFront.x,geo.samilFront.z)
        samilPaving(geo.samilFront,(outline,y,pigment,kind)=>fitToTerrain(office,geo,outline,y,pigment,kind))
      }
      const donga=geo.dongaFront
      if(donga){
        const frontage=tile(donga.x,donga.z)
        dongaForecourt(frontage,geo,(outline,y,pigment,kind)=>fitToTerrain(frontage,geo,outline,y,pigment,kind))
      }
      const tapeo=geo.bongcheon580Front
      if(tapeo){
        const frontage=tile(tapeo.x,tapeo.z)
        bongcheon580Paving(tapeo,(outline,y,pigment,kind)=>fitToTerrain(frontage,geo,outline,y,pigment,kind))
      }
      const front582=geo.bongcheon582Front
      if(front582) {
        const frontage=tile(front582.x,front582.z)
        bongcheon582Paving(front582,geo,frontage,(outline,y,pigment,kind)=>fitToTerrain(frontage,geo,outline,y,pigment,kind))
      }
      const front584=geo.bongcheon584Front
      if(front584) {
        const frontage=tile(front584.x,front584.z)
        jangDonkkaseuPaving(front584,(outline,y,pigment,kind)=>fitToTerrain(frontage,geo,outline,y,pigment,kind))
      }
      const front601=geo.bongcheon601Front
      if(front601) {
        const frontage=tile(front601.x,front601.z)
        gukminUdonForecourt(front601,(outline,y,pigment,kind)=>fitToTerrain(frontage,geo,outline,y,pigment,kind))
      }
      const front599=geo.bongcheon599Front
      if(front599) {
        const frontage=tile(front599.x,front599.z)
        bongcheon599Forecourt(front599,(outline,y,pigment,kind)=>fitToTerrain(frontage,geo,outline,y,pigment,kind))
      }
      const bongcheon244=tile(...bongcheon244Center)
      bongcheon244Street(bongcheon244,geo,(outline,y,pigment,kind)=>fitToTerrain(bongcheon244,geo,outline,y,pigment,kind))
      const donglim=tile(-50,-6)
      naksDonglimForecourt(donglim,geo,(outline,y,pigment,kind)=>fitToTerrain(donglim,geo,outline,y,pigment,kind))
      const seaApproach=tile(77,19)
      naksSeaApproach(seaApproach,geo,(outline,y,pigment,kind)=>fitToTerrain(seaApproach,geo,outline,y,pigment,kind),signOffset)
      const exit8=tile(119,38)
      naksExit8Corner(exit8,geo,signOffset)
      const eastFronts=tile(149,57)
      naksEightEastStreet(eastFronts,geo,signOffset,(outline,y,pigment,kind)=>fitToTerrain(eastFronts,geo,outline,y,pigment,kind))
      surveyCrossing(exit8,geo,naksExit8Crossing)
      const corner246=tile(103,72)
      naks246Corner(corner246,geo,(outline,y,pigment,kind)=>fitToTerrain(corner246,geo,outline,y,pigment,kind),signOffset)
      snuSidewalk(geo,tile,(batch,outline,y,pigment,kind)=>fitToTerrain(batch,geo,outline,y,pigment,kind))
      officeForecourt(civic,geo,(outline,y,pigment,kind)=>fitToTerrain(civic,geo,outline,y,pigment,kind),signOffset)
      gamchanMemorial(memorial,geo,(outline,y,pigment,kind)=>fitToTerrain(memorial,geo,outline,y,pigment,kind),signOffset)
      sadangMeetingPark(meeting,geo,(outline,y,pigment,kind)=>fitToTerrain(meeting,geo,outline,y,pigment,kind),signOffset)
    }
    if (geo.data.id === 'korea-university') {
      const fiveWay = tile(...anamFiveWayCenter)
      anamFiveWay(fiveWay,geo,(outline,y,tint,kind)=>fitToTerrain(fiveWay,geo,outline,y,tint,kind),
        (x,y,z,w,h,d,tint)=>solidBox(fiveWay,x,y,z,w,h,d,tint))
      const yeopsari = tile(...yeopsariJunction)
      yeopsariStreet(yeopsari,geo,(outline,y,tint,kind)=>fitToTerrain(yeopsari,geo,outline,y,tint,kind),geo.data.storefronts?.length ?? 0)
      const jjokkiCorner=tile(-522,411)
      jjokkiCornerGround(geo,(outline,y,tint,kind)=>fitToTerrain(jjokkiCorner,geo,outline,y,tint,kind),
        (x,y,z,w,h,d,tint)=>solidBox(jjokkiCorner,x,y,z,w,h,d,tint))
      const shopForecourt = tile(-572,747)
      anamSouthForecourt((outline,y,tint,kind)=>fitToTerrain(shopForecourt,geo,outline,y,tint,kind))
      const gaeunsaShops = tile(-550,221)
      gaeunsaShopStreet(geo,(outline,y,tint,kind)=>fitToTerrain(gaeunsaShops,geo,outline,y,tint,kind),
        (x,y,z,w,h,d,tint)=>solidBox(gaeunsaShops,x,y,z,w,h,d,tint))
      const bakeryLane=tile(-592,258)
      gaeunsaBakeryLaneGround(geo,(outline,y,tint,kind)=>fitToTerrain(bakeryLane,geo,outline,y,tint,kind),
        (x,y,z,w,h,d,tint)=>solidBox(bakeryLane,x,y,z,w,h,d,tint))
      stationNorthPavers((outline,y,tint,kind)=>fitToTerrain(tile(-548,349),geo,outline,y,tint,kind))
      templeJunction((outline,y,tint,kind)=>fitToTerrain(tile(-561,76.8),geo,outline,y,tint,kind))
      const corner = tile(...gaeunsaCenter)
      gaeunsaCrossing((outline,y,tint,kind)=>fitToTerrain(corner,geo,outline,y,tint,kind))
      const hill=tile(-618,-108)
      hillPaving((outline,y,tint,kind)=>fitToTerrain(hill,geo,outline,y,tint,kind))
      hillFixtures(hill,geo)
      const dorm = tile(...dormGateCenter)
      dormApproachGround((outline,y,tint,kind)=>fitToTerrain(dorm,geo,outline,y,tint,kind))
      dormApproachFixtures(dorm,geo,(x,y,z,w,h,d,tint,kind)=>solidBox(dorm,x,y,z,w,h,d,tint,kind),geo.data.storefronts?.length ?? 0)
      ridgeStreet(geo,tile,fitToTerrain,solidBox)
      const gym = tile(-871,-261)
      hwajeongForecourt(gym,geo,(outline,y,tint,kind)=>fitToTerrain(gym,geo,outline,y,tint,kind))
      const entry=tile(-892,-283)
      gymEntry(entry,geo,(outline,y,tint,kind)=>fitToTerrain(entry,geo,outline,y,tint,kind))
      const driveway = tile(...hwajeongDrivewayStart)
      hwajeongDriveway(driveway,geo,(outline,y,tint,kind)=>fitToTerrain(driveway,geo,outline,y,tint,kind),
        (x,y,z,w,h,d,tint)=>solidBox(driveway,x,y,z,w,h,d,tint),geo.data.storefronts?.length ?? 0)

      const chamsariEntrance=tile(-545.6,407.2)
      chamsariEntrancePaint((outline,lift,tint,kind)=>fitToTerrain(chamsariEntrance,geo,outline,lift,tint,kind),
        chamsariEntrance,geo,lawRoadSignIndex(geo.data.storefronts?.length ?? 0))
      const count=geo.data.storefronts?.length ?? 0
      yeopsariPaving(geo,tile,(outline,lift,tint,kind)=>fitToTerrain(tile(...outline[0]),geo,outline,lift,tint,kind),count)
      exitPaving((outline,lift,tint,kind)=>fitToTerrain(tile(...outline[0]),geo,outline,lift,tint,kind))
      chamsariSouthPaint(geo,tile,(batch,outline,lift,tint,kind)=>fitToTerrain(batch,geo,outline,lift,tint,kind),
        [lawRoadSignIndex(count),anamSign('chamsariLimit',count),anamSign('chamsariBike',count),anamSign('chamsariPriority',count)])
      for(const banner of chamsariBanners) {
        chamsariBannerMesh(tile(...banner.west),geo,banner,geo.data.storefronts?.length ?? 0)
      }

      for (const [index,[x,z]] of chamsariCrossings.entries()) {
        const batch = tile(x,z)
        anamStreetDetails(geo,(outline,y,tint,kind)=>fitToTerrain(batch,geo,outline,y,tint,kind),
          (x,y,z,w,h,d,tint)=>solidBox(batch,x,y,z,w,h,d,tint),index)
      }

      kuRearUtilities(tile(-501.64,314.04),geo)
      // The surveyed kerbs sit outside the lane polygon on this bend.
      const printTile=tile(...printPoint(6,0))
      const verge=[darlingPoint(0,0),darlingPoint(darlingWidth,0),printPoint(0,0),printPoint(14.64,0)]
      const road=[darlingPoint(0,-3.1),darlingPoint(darlingWidth,-3.1),printPoint(0,-3.5),printPoint(14.64,-3.5)]
      for(let i=0;i<3;i++) {
        fitToTerrain(printTile,geo,[verge[i],verge[i+1],road[i+1],road[i]],.043,color('#696562'),8)
      }
      kuPrintWalkway(printTile,geo)
      kuDarlingWalkway(tile(...darlingPoint(4.75,0)),geo)
      kuRearUtilities(tile(...darlingStreetPole),geo,'print')
      kuRearUtilities(tile(...marniPole),geo,'marni')
      kuMarniStreet(tile(...marniPoint(2.50,0)),geo,marniSignIndex(geo.data.storefronts?.length ?? 0))
      kuAnamMedian(tile(-402,373),geo,(outline,lift,pigment,kind)=>fitToTerrain(tile(-402,373),geo,outline,lift,pigment,kind))
      const politics=tile(-450,289)
      kuPoliticsSteps(politics,geo,(outline,lift,pigment,kind)=>fitToTerrain(politics,geo,outline,lift,pigment,kind))
      const mainHall=tile(-281,28)
      kuMainHallForecourt(mainHall,geo,(outline,lift,pigment,kind)=>fitToTerrain(mainHall,geo,outline,lift,pigment,kind))
      drawKuMonument(tile(...kuMonumentCenter),geo)
      drawKuTigerCourt(tile(...tigerCenter),geo)
      const international = tile(-408,188)
      const bannerFixtures=new GeometryBatch()
      internationalWalk(bannerFixtures,geo,(outline,lift,pigment,kind)=>fitToTerrain(international,geo,outline,lift,pigment,kind))
      bannerFixtures.finish(scene,material,'Street fixtures International Hall banner walk')
      kuInternationalPaving((outline,lift,pigment,kind)=>fitToTerrain(international,geo,outline,lift,pigment,kind))
      const politicalParking = tile(...politicalParkingPoint(0,18))
      drawPoliticalTerrace(politicalParking,geo)
      drawPoliticalParking(politicalParking,geo,(outline,lift,pigment,kind)=>fitToTerrain(politicalParking,geo,outline,lift,pigment,kind))
      const rearPolitical = tile(...politicalGatePoint(0,0))
      const bend=new GeometryBatch(),bendRoad=tile(...uphillPoint(0,83))
      drawTigerBend(bend,geo,(outline,lift,pigment,kind)=>fitToTerrain(bendRoad,geo,outline,lift,pigment,kind))
      bend.finish(scene,material,'Street fixtures Tiger Plaza directory and kerb')
      drawPoliticalGate(rearPolitical,geo,(outline,lift,pigment,kind)=>fitToTerrain(rearPolitical,geo,outline,lift,pigment,kind))
      paintPoliticalLaneSidewalk((outline,lift,pigment,kind)=>fitToTerrain(rearPolitical,geo,outline,lift,pigment,kind))
      drawRearSixParking(rearPolitical,geo,(outline,lift,pigment,kind)=>fitToTerrain(rearPolitical,geo,outline,lift,pigment,kind))
      paintJuniperSidewalk((outline,lift,pigment,kind)=>fitToTerrain(rearPolitical,geo,outline,lift,pigment,kind))
      const rearLaw = tile(...kuLanguageCrosswalk)
      const centerSigns=geo.data.storefronts?.length ?? 0
      const languageStopGlass=new GeometryBatch()
      kuLawRearStreet(rearLaw,languageStopGlass,geo,(outline,lift,tint,kind)=>fitToTerrain(rearLaw,geo,outline,lift,tint,kind),
        [anamSign('languageStopDorm',centerSigns),anamSign('languageStopLaw',centerSigns),anamSign('languageStopFlag',centerSigns)])
      languageStopGlass.finish(scene,material,canopyGlazingPrefix+'한국어교육관입구 정류장')
      kuLanguageBridgeMesh(rearLaw,geo)
      const lawGate = tile(...kuLawGatePoint(0,0))
      drawKuLawRearGate(lawGate,geo,(outline,lift,tint,kind)=>fitToTerrain(lawGate,geo,outline,lift,tint,kind))
      const jongamShops=tile(...dolchaePoint(7,-2))
      drawJongamShopPaving(jongamShops,geo,(outline,lift,tint,kind)=>fitToTerrain(jongamShops,geo,outline,lift,tint,kind))
      const sevenSeongbukTile=tile(...sevenSeongbukPoint(1.06,1.06))
      drawSevenSeongbukPaving((outline,lift,tint,kind)=>fitToTerrain(sevenSeongbukTile,geo,outline,lift,tint,kind))
      for(const villa of jongamVillas) {
        const frontage=tile(...villaPoint(villa,villa.width*.5,-4.1))
        drawJongamVillaPaving(villa,(outline,lift,tint,kind)=>fitToTerrain(frontage,geo,outline,lift,tint,kind))
      }
      const kamtForecourt=tile(...kamtPoint(8,-2))
      drawKamtForecourt((outline,lift,tint,kind)=>fitToTerrain(kamtForecourt,geo,outline,lift,tint,kind))
      const jongam39Front=tile(...jongam39Point(7,-2))
      drawJongam39Street(jongam39Front,geo,geo.data.storefronts?.length ?? 0,
        (outline,lift,tint,kind)=>fitToTerrain(jongam39Front,geo,outline,lift,tint,kind))
      const youthAlley=tile(...youthPoint(2,-4.3))
      drawYouthAlley(youthAlley,geo,(outline,lift,tint,kind)=>fitToTerrain(youthAlley,geo,outline,lift,tint,kind),
        geo.data.storefronts?.length ?? 0)
      const dongbuk=tile(...jongam39Point(45,-3.1))
      drawDongbukWorksite(dongbuk,geo,geo.data.storefronts?.length ?? 0,
        (outline,lift,tint,kind)=>fitToTerrain(dongbuk,geo,outline,lift,tint,kind))
      const allermanFront=tile(...allermanPoint(14,-1))
      drawAllermanPaving((outline,lift,tint,kind)=>fitToTerrain(allermanFront,geo,outline,lift,tint,kind))
      const yuseungFront=tile(...yuseungPoint(10,-1))
      drawYuseungPaving((outline,lift,tint,kind)=>fitToTerrain(yuseungFront,geo,outline,lift,tint,kind))
      const wonhwaFront=tile(...wonhwaPoint(9.40,-1))
      drawWonhwaPaving((outline,lift,tint,kind)=>fitToTerrain(wonhwaFront,geo,outline,lift,tint,kind))
      const jungangFront=tile(...jungang13Point(8,0))
      drawJungang13Paving((outline,lift,tint,kind)=>fitToTerrain(jungangFront,geo,outline,lift,tint,kind))
      const homeNFront=tile(...homeNPoint(1.5,0))
      drawHomeNPaving((outline,lift,tint,kind)=>fitToTerrain(homeNFront,geo,outline,lift,tint,kind))
      const nakwonFront=tile(...nakwonPoint(6,-1.2))
      drawNakwonPaving((outline,lift,tint,kind)=>fitToTerrain(nakwonFront,geo,outline,lift,tint,kind))
      const sungryeStop=tile(...sungryeStopAnchor),sungryeGlazing=new GeometryBatch()
      drawSungryeStop(sungryeStop,sungryeGlazing,geo,
        (outline,lift,tint,kind)=>fitToTerrain(sungryeStop,geo,outline,lift,tint,kind),geo.data.storefronts?.length ?? 0)
      drawSungryeApproach(sungryeStop,geo,
        (outline,lift,tint,kind)=>fitToTerrain(sungryeStop,geo,outline,lift,tint,kind),geo.data.storefronts?.length ?? 0)
      sungryeGlazing.finish(scene,material,canopyGlazingPrefix+'숭례초등학교')
      const gaeunsanCrossing=tile(...gaeunsanJunction)
      drawGaeunsanJunction(gaeunsanCrossing,geo,
        (outline,lift,tint,kind)=>fitToTerrain(gaeunsanCrossing,geo,outline,lift,tint,kind),geo.data.storefronts?.length ?? 0)
      const bukaksan31Crossing=tile(...bukaksan31Junction)
      drawBukaksan31Junction(bukaksan31Crossing,geo,geo.data.storefronts?.length ?? 0,
        (outline,lift,tint,kind)=>fitToTerrain(bukaksan31Crossing,geo,outline,lift,tint,kind))
      const bukaksan29Crossing=tile(...bukaksan29Junction)
      drawBukaksan29Junction(bukaksan29Crossing,geo,geo.data.storefronts?.length ?? 0,
        (outline,lift,tint,kind)=>fitToTerrain(bukaksan29Crossing,geo,outline,lift,tint,kind))
      const bukaksan2914Tile=tile(...bukaksan2914Point(4,-1.11))
      drawBukaksan2914Street(bukaksan2914Tile,geo,(outline,lift,tint,kind)=>fitToTerrain(bukaksan2914Tile,geo,outline,lift,tint,kind))
      const mihakStreetTile=tile(...mihakPoint(6,-1.58))
      drawMihakStreet(mihakStreetTile,geo,geo.data.storefronts?.length ?? 0,
        (outline,lift,tint,kind)=>fitToTerrain(mihakStreetTile,geo,outline,lift,tint,kind))
      const godaeDiningTile=tile(...godaeDiningPoint(4.70,-1.15))
      drawGodaeDiningPaving((outline,lift,tint,kind)=>fitToTerrain(godaeDiningTile,geo,outline,lift,tint,kind))
      const arttiFront=tile(...arttiPoint(4.53,-1.15))
      drawArttiPaving((outline,lift,tint,kind)=>fitToTerrain(arttiFront,geo,outline,lift,tint,kind))
      const hongppaoRoad=tile(...hongppaoRoadPaintPoint)
      drawHongppaoRoadPaint(hongppaoRoad,geo,geo.data.storefronts?.length ?? 0,
        (outline,lift,tint,kind)=>fitToTerrain(hongppaoRoad,geo,outline,lift,tint,kind))
      const jongamJunction=tile(-177.7,-210.5)
      drawJongamJunction(jongamJunction,geo,(outline,lift,tint,kind)=>fitToTerrain(jongamJunction,geo,outline,lift,tint,kind))
      const jongamAlley=tile(...jongamAlleyWallPoint(9))
      drawJongamAlley(jongamAlley,geo,(outline,lift,tint,kind)=>fitToTerrain(jongamAlley,geo,outline,lift,tint,kind))
      const bukaksanDescent=tile(...bukaksanPoint(37,0))
      drawBukaksanDescent(bukaksanDescent,geo,(outline,lift,tint,kind)=>fitToTerrain(bukaksanDescent,geo,outline,lift,tint,kind))
      const exitOneApproach=tile(-18,26)
      drawPoscoStreet(exitOneApproach,geo,(outline,lift,tint,kind)=>fitToTerrain(exitOneApproach,geo,outline,lift,tint,kind),oldLawSignIndex(geo.data.storefronts?.length ?? 0)+2)
      drawExitOneApproach(exitOneApproach,geo,(outline,lift,tint,kind)=>fitToTerrain(exitOneApproach,geo,outline,lift,tint,kind))
      const loungeGlazing=new GeometryBatch()
      drawLoungeGlazing(loungeGlazing)
      loungeGlazing.finish(scene,material,canopyGlazingPrefix+'LG-POSCO 2층 라운지')
      const exitOneGlazing=new GeometryBatch()
      drawExitOneStreetFixtures(exitOneApproach,exitOneGlazing,geo)
      exitOneGlazing.finish(scene,material,canopyGlazingPrefix+'고려대역 1번 출구 택시 승차대')

      const futureGlassRail=new GeometryBatch()
      drawFutureRail(tile(...futurePlazaPoint(21,7)),futureGlassRail,(x,z)=>geo.meshHeight(x,z))
      futureGlassRail.finish(scene,material,canopyGlazingPrefix+'SK미래관 민주광장 난간')
      const futureForecourt=tile(...kuFutureFrontPoint(kuFutureDoorCenter,2))
      drawKuFutureForecourt(futureForecourt,geo,(outline,lift,tint,kind)=>fitToTerrain(futureForecourt,geo,outline,lift,tint,kind))
      const centennialAprons=tile(-99,36)
      centennialPaving((outline,lift,tint,kind)=>fitToTerrain(centennialAprons,geo,outline,lift,tint,kind))
      const businessCourt = tile(-65,-68)
      drawBusinessGarden(businessCourt,geo)
      drawPoscoCourt(businessCourt,geo)
      kuBusinessMainCourt((outline,lift,tint,kind)=>fitToTerrain(businessCourt,geo,outline,lift,tint,kind))
      const newLaw = tile(...newLawStairPoint(0,0))
      drawNewLawStairs(newLaw,geo,(outline,lift,tint,kind)=>fitToTerrain(newLaw,geo,outline,lift,tint,kind),
        anamSign('newLawStone',geo.data.storefronts?.length ?? 0))
      const alumniCourt = tile(...alumniPoint(19,-11))
      drawAlumniForecourt(alumniCourt,geo,(outline,lift,tint,kind)=>fitToTerrain(alumniCourt,geo,outline,lift,tint,kind))
      const graduateCourt = tile(...graduateLibraryPoint(5,14))
      graduateLibraryPaving((outline,lift,tint,kind)=>fitToTerrain(graduateCourt,geo,outline,lift,tint,kind))
      const westLibrary=tile(...libraryWestPoint(5,3))
      drawLibraryWestCourt(westLibrary,geo,(outline,lift,tint,kind)=>fitToTerrain(westLibrary,geo,outline,lift,tint,kind),
        libraryParkingSignIndex(geo.data.storefronts?.length ?? 0))
      const libraryEntry=tile(...libraryEntryPoint(0,4))
      drawLibraryEntryCourt(libraryEntry,(x,z)=>geo.meshHeight(x,z),
        (outline,lift,tint,kind)=>fitToTerrain(libraryEntry,geo,outline,lift,tint,kind))
      const asiatic = tile(...asiaticPoint(0,0))
      drawAsiaticApproach(asiatic,geo,(outline,lift,tint,kind)=>fitToTerrain(asiatic,geo,outline,lift,tint,kind),
        asiaticSignIndex(geo.data.storefronts?.length ?? 0))
      const oldLaw = tile(...kuOldLawPoint(0,0))
      const paveOldLaw=(outline:GroundPoint[],lift:number,tint:Color,kind:number)=>fitToTerrain(oldLaw,geo,outline,lift,tint,kind)
      kuOldLawApproach(oldLaw,geo,paveOldLaw)
      const lawStreet=tile(...lawStreetPoint(0,0))
      drawLawStreet(lawStreet,geo,(outline,lift,tint,kind)=>fitToTerrain(lawStreet,geo,outline,lift,tint,kind),
        lawRoadSignIndex(geo.data.storefronts?.length ?? 0))
      drawLibraryWalk(oldLaw,geo,paveOldLaw)
      const storeCount=geo.data.storefronts?.length ?? 0
      drawLibraryAccessibleParking(oldLaw,geo,paveOldLaw,anamSign('libraryAccessibleParking',storeCount))
      drawLibraryBikeCourt(oldLaw,geo,paveOldLaw)
      const jongamWalk=tile(86,-96)
      jongamCornerSidewalk((outline,lift,tint,kind)=>fitToTerrain(jongamWalk,geo,outline,lift,tint,kind))
      const gosanjaSidewalk=tile(...gosanjaPoint(6,-2))
      gosanjaShopSidewalk((outline,lift,tint,kind)=>fitToTerrain(gosanjaSidewalk,geo,outline,lift,tint,kind))
      const jongamCafe = tile(...kuJongamCoffeeDoor)
      kuJongamCoffeeStreet((outline,lift,tint,kind)=>fitToTerrain(jongamCafe,geo,outline,lift,tint,kind))
      const cjLaw = tile(...kuLawCafePoint(0,-3))
      drawLawGarage(cjLaw,geo,(outline,lift,tint,kind)=>fitToTerrain(cjLaw,geo,outline,lift,tint,kind))
      drawLawApproach(cjLaw,geo,(outline,lift,tint,kind)=>fitToTerrain(cjLaw,geo,outline,lift,tint,kind))
      kuLawCafeForecourt(cjLaw,geo,(outline,lift,tint,kind)=>fitToTerrain(cjLaw,geo,outline,lift,tint,kind))
      const cjNorth=tile(-184,-197)
      const paveCjNorth=(outline:GroundPoint[],lift:number,tint:Color,kind:number)=>fitToTerrain(cjNorth,geo,outline,lift,tint,kind)
      drawCjNorthStreet(cjNorth,geo,paveCjNorth)
      drawCjUtilities(cjNorth,geo,paveCjNorth,storeCount)
      const unchou=tile(-86,-246)
      const paveUnchou=(outline:GroundPoint[],lift:number,tint:Color,kind:number)=>fitToTerrain(unchou,geo,outline,lift,tint,kind)
      drawUnchouPortico(unchou,geo,paveUnchou,storeCount)
      drawUnchouRoadside(unchou,geo,paveUnchou)
      drawUnchouUpperCourt(tile(-122,-171),geo,storeCount)
      const educationGlazing=new GeometryBatch()
      const educationCourt=tile(-96,-168)
      drawEducationNewCourt(educationCourt,educationGlazing,geo,storeCount)
      drawEducationNewBridge(educationCourt,educationGlazing)
      educationGlazing.finish(scene,material,canopyGlazingPrefix+'사범대학 신관 난간')
      const sports=tile(-19,-272)
      const sportsGlazing=new GeometryBatch()
      drawSportsBuilding(sports,sportsGlazing,storeCount,geo,(outline,lift,tint,kind)=>fitToTerrain(sports,geo,outline,lift,tint,kind))
      drawSportsInterior(sports,sportsGlazing,storeCount)
      sportsGlazing.finish(scene,material,canopyGlazingPrefix+'체육생활관 유리')
      const educationMainCourt=tile(-88,-132)
      drawEducationMainCourt(educationMainCourt,
        (outline,lift,tint,kind)=>fitToTerrain(educationMainCourt,geo,outline,lift,tint,kind),storeCount)
      const languageCenter = tile(-229,-219)
      const paveLanguageCenter=(outline:GroundPoint[],lift:number,tint:Color,kind:number)=>fitToTerrain(languageCenter,geo,outline,lift,tint,kind)
      kuLanguageCenterParking(paveLanguageCenter)
      drawKuLanguageParkingDeck(languageCenter,paveLanguageCenter,anamSign('languageParkingNotice',storeCount))
      drawSeyeongStreet(languageCenter,geo,paveLanguageCenter)
      drawBugaksanWall(tile(-197,-206),geo,storeCount)
      const lyceum=tile(40,-51)
      kuLyceumForecourt((outline,lift,tint,kind)=>fitToTerrain(lyceum,geo,outline,lift,tint,kind))
      const scienceContext:ScienceContext={
        geo,tile,buildingTile:tileFor(structures),pave:(batch,outline,lift,tint,kind)=>fitToTerrain(batch,geo,outline,lift,tint,kind)
      }
      drawWorksBoundary(scienceContext)
      for(const zone of scienceZones)zone.draw?.(scienceContext)
      const plaza=tile(-170,130)
      plantPlazaEdges(plaza,geo)
      kuCampusPaving((outline,lift,pigment,kind)=>fitToTerrain(plaza,geo,outline,lift,pigment,kind))
      drawEastVerge(plaza,geo,(outline,lift,pigment,kind)=>fitToTerrain(plaza,geo,outline,lift,pigment,kind))
      drawKuGateForecourt(plaza,geo,(outline,lift,pigment,kind)=>fitToTerrain(plaza,geo,outline,lift,pigment,kind))
      const gateFixtures=new GeometryBatch()
      drawJegiIsland(gateFixtures,geo,(outline,lift,pigment,kind)=>fitToTerrain(plaza,geo,outline,lift,pigment,kind))
      drawGateIslands(gateFixtures,geo,(outline,lift,pigment,kind)=>fitToTerrain(plaza,geo,outline,lift,pigment,kind))
      drawCentennialDrive(gateFixtures,geo,(outline,lift,pigment,kind)=>fitToTerrain(plaza,geo,outline,lift,pigment,kind))
      drawGateInner(gateFixtures,geo,(outline,lift,pigment,kind)=>fitToTerrain(plaza,geo,outline,lift,pigment,kind))
      drawKuExpresswayMedian(geo,tile)
      drawKuExpresswaySoffits(geo,tile)
      drawJongamBridge(tile(298,-172))
      drawKuExpresswayPiers(geo,tile)
      drawKuRiverParapet(geo,tile)
      const soundBarrierGlazing = new GeometryBatch()
      drawKuExpresswaySoundBarrier(geo,tile,soundBarrierGlazing)
      soundBarrierGlazing.finish(scene,material,canopyGlazingPrefix+'Jeongneung sound barrier')
      const anamRo = tile(-40,95)
      drawKuAnamRoVerge(anamRo,geo,(outline,lift,pigment,kind)=>fitToTerrain(anamRo,geo,outline,lift,pigment,kind))
      drawKuGateBank(gateFixtures,geo,(outline,lift,pigment,kind)=>fitToTerrain(plaza,geo,outline,lift,pigment,kind))
      // Only vertical geometry casts shadows. Keep paving in the road tile.
      gateFixtures.finish(scene,material,'Street fixtures KU gate banks and islands')
    }
    const markings = geo.data.markings
    const replaced = new Set(markings?.replacedPoints)
    for (const [i,[kind,x,z]] of geo.data.points.entries()) {
      if (kind !== 3 && kind !== 5 || replaced.has(i)) continue
      // Anam-ro 81-4 has an inbound arrow and two tactile ramps here.
      if(geo.data.id==='korea-university' && kind===3 && x===-481.5 && z===695.7)continue
      // Jegi-ro has tactile paving but no painted zebra at the Anam-ro mouth.
      if(geo.data.id==='korea-university' && kind===3 && x===-173.6 && z===294.9)continue
      // This point lands on the print-shop sidewalk, with no crossing in the September panoramas.
      if(geo.data.id==='korea-university' && kind===3 && x===-108.6 && z===214.9)continue
      if (geo.data.id === 'korea-university' && chamsariCrossings.some(([cx,cz])=>Math.hypot(cx-x,cz-z)<7)) continue
      if (geo.data.id==='korea-university' && Math.hypot(x-gaeunsaCenter[0],z-gaeunsaCenter[1])<13) continue
      if (geo.data.id==='korea-university' && (campusGateHasSurveyCrossing(x,z) || isPoliticalLaneCrossing(x,z))) continue
      crosswalk(tile(x,z),geo,x,z,kind === 5)
    }
    if (markings) {
      const lineCoverage = coverage ? new GroundCoverage() : undefined
      for (const line of markings.lines) {
        const [ink,pattern,[x,z]]=line
        if (geo.data.id==='korea-university' && replacesGateLine(x,z,ink,pattern)) continue
        surveyLine(tile(x,z),geo,line,lineCoverage)
      }
      for (const crossing of markings.crossings) {
        if(geo.data.id==='korea-university' && (lawGateSurveyReplaced(crossing[2][0]) || exitCrossing(crossing[2][0])))continue
        surveyCrossing(tile(crossing[2][0][0],crossing[2][0][1]),geo,crossing,coverage)
      }
      for (const arrow of markings.arrows) {
        const [x,z,dx,dz,length,kind]=arrow
        // The west exit arrow's surveyed tail overlaps the island splitter.
        if (geo.data.id==='korea-university' && kind===5 && Math.hypot(x+119.89,z-186.25)<.25) {
          surveyArrow(tile(x,z),geo,[x+.88*dz,z-.88*dx,dx,dz,length,kind])
        } else surveyArrow(tile(x,z),geo,arrow)
      }
      for (const ring of markings.stopBoxes ?? []) surveyStopBox(tile(ring[0],ring[1]),geo,ring)
    }
    if (geo.data.id === 'korea-university') {
      const crossings = new GeometryBatch()
      const bankLane=new Color('#656568')
      fitToTerrain(crossings,geo,[hanaPlazaPoint(-1,-17.51),hanaPlazaPoint(23.44,-17.51),
        hanaPlazaPoint(23.44,-23.92),hanaPlazaPoint(-1,-23.92)],.142,bankLane,kuRoadAsphalt)
      fitToTerrain(crossings,geo,[hanaPlazaPoint(-1,-17.51),hanaPlazaPoint(23.44,-17.51),
        hanaPlazaPoint(23.44,-15.65),hanaPlazaPoint(-1,-15.65)],.041,bankLane,kuRoadAsphalt)
      democracyPlazaCrossings((outline,lift,pigment,kind) => fitToTerrain(crossings,geo,outline,lift,pigment,kind))
      plazaCornerPaving((outline,lift,pigment,kind) => fitToTerrain(crossings,geo,outline,lift,pigment,kind))
      drawPlazaCorner(crossings,(x,z)=>geo.meshHeight(x,z))
      crossings.finish(scene,material,'Democracy Plaza crossings')
      const stairs = new GeometryBatch()
      democracyPlazaSteps(stairs,(x,z) => geo.meshHeight(x,z))
      stairs.finish(scene,material,'Democracy Plaza steps')
      const forecourt = new GeometryBatch()
      studentUnionForecourtMesh(forecourt,(x,z)=>geo.meshHeight(x,z),(x,z)=>geo.rawHeight(x,z))
      forecourt.finish(scene,material,'Student Union sunken forecourt')
    }
    for (const [name,batch] of tiles) {
      if(coverage) batch.partitionFloorFaces(pavementPlanes,true)
      batch.finish(scene,material,'Road tile ' + name)
      tiles.delete(name)
    }
    tiles.clear()
    for(const [key,batch] of structures)tiles.set(key,batch)
    structures.clear()
    progress?.('buildings')
    await pause()
    signal.throwIfAborted()
    const landmarkBases = new Map<string,number>()
    for (const [, , , quality, name, polygon, , roof] of geo.data.buildings) {
      if (quality !== 5 || roof === 'skillion') continue
      const [x0,z0,x1,z1] = boundsOf(polygon[0])
      landmarkBases.set(name,geo.rawHeight((x0+x1)*.5,(z0+z1)*.5)-.24)
    }
    const shopGlazing = new Map<string,GeometryBatch>()
    for (let i = 0; i < geo.data.buildings.length; i++) {
      const building = geo.data.buildings[i]
      const name = building[4]
      const glassFront = geo.data.id === 'nakseongdae' ? hasNaksShop(name) || name === naksBakeryName || name === gateBuilding : name === jeongName || name === bohemianName || name === sobaName || name === elimName || name === politicalFlowerName || name === politicalGachaName || name === politicalCuName || name === kuHaesongLibrary || name === kuAlumniHall || name === sudangName || name === printHouseName || name === mammothBuilding || name === marniBuilding || name === hanaPlazaName || name === kuMediaHallName || name === '우당교양관' || name === orinaldakAddress || name === oozyAddress || name === anamBurgerAddress || name === nakwonAddress || name === jungang13Name || name === wonhwaName || name === yuseungName || name === kbJongamName || name === allermanAddress || name === youthName || isYeopsariFrontage(name) || isGaeunsaShopFrontage(name)
      const unionGlass = geo.data.id==='korea-university' && (name===studentUnionName || name==='학생회관')
      const cjGlass = geo.data.id==='korea-university' && name===kuCjLawHall
      const glazing = glassFront || unionGlass || cjGlass || (geo.data.id==='korea-university' && name===tigerPlazaName) ? new GeometryBatch() : undefined
      if (glazing) shopGlazing.set(name,glazing)
      buildingMesh(tile(building[5][0][0],building[5][0][1]),geo,building,landmarkBases.get(name),glazing)
      if (i % 256 === 255) {
        await pause()
        signal.throwIfAborted()
      }
    }
    progress?.('details')
    await pause()
    signal.throwIfAborted()
    const storefronts = geo.data.storefronts ?? []
    for (const [i,shop] of storefronts.entries()) {
      if(geo.data.id==='korea-university' && shop[7]==='철판남자' && shop[0]===-584.48)continue
      if(geo.data.id==='korea-university' && shop[7]==='샐러드박스' && shop[0]===-600.82)continue
      if(geo.data.id==='korea-university' && shop[7]==='밀플랜비고려대점' && shop[0]===-549.25)continue
      if(geo.data.id==='korea-university' && replaces27Frontage(shop[0],shop[1],shop[7]))continue
      if(geo.data.id==='korea-university' && westHallShop(shop[0],shop[1]))continue
      if(geo.data.id==='korea-university' && shop[7]==='연어집' && Math.hypot(shop[0]+490.82,shop[1]-649.26)<.6)continue
      if(geo.data.id==='korea-university' && shop[7]==='모퉁이' && Math.hypot(shop[0]+510.94,shop[1]-591.99)<.6)continue
      if(geo.data.id==='korea-university' && shop[7]==='바카우마카레안암점' && Math.hypot(shop[0]+508.99,shop[1]-601.53)<.6)continue
      if(geo.data.id==='korea-university' && shop[7]==='더벤티고대점' && Math.hypot(shop[0]+529.2,shop[1]-606.38)<.6)continue
      if(geo.data.id==='korea-university' && shop[0]>-501 && shop[0]<-465 && shop[1]>499 && shop[1]<578 &&
        ['고래','골목집','돼야지','오육st','호굴','희야'].includes(shop[7]))continue
      if(geo.data.id==='korea-university' && shop[7]==='OLIVE YOUNG' && shop[0]===-543.68 && shop[1]===611.1)continue
      if(geo.data.id==='korea-university' && shop[7]==='세븐일레븐고대' && Math.hypot(shop[0]+542.7,shop[1]-652.52)<.6)continue
      // The old POIs face into the cafe and the neighboring basement stairs.
      // Skip only their meshes so the other storefront atlas indices stay intact.
      if(geo.data.id==='korea-university' && shop[7]==='역전할머니맥주고려대점' && Math.hypot(shop[0]+549.57,shop[1]-449.69)<.45)continue
      if(geo.data.id==='korea-university' && shop[7]==='인생설렁탕' && Math.hypot(shop[0]+549.39,shop[1]-503.01)<.45)continue
      if(geo.data.id==='korea-university' && shop[7]==='언더' && Math.hypot(shop[0]+527.82,shop[1]-433.75)<.45)continue
      if(geo.data.id==='korea-university' && shop[7]==='또렷안경원' && Math.hypot(shop[0]+528.13,shop[1]-447.44)<.45)continue
      if(geo.data.id==='korea-university' && shop[7]==='공차고대' && Math.hypot(shop[0]+535.94,shop[1]-474.73)<.45)continue
      if(geo.data.id==='korea-university' && shop[7]==='지에스25고대타운점' && Math.hypot(shop[0]+500.8,shop[1]-487.73)<.45)continue
      if(geo.data.id==='korea-university' && shop[7]==='강다짐고대점' && Math.hypot(shop[0]+525.61,shop[1]-502.62)<.45)continue
      if(geo.data.id==='korea-university' && shop[7]==='베스킨라빈스' && Math.hypot(shop[0]+524.75,shop[1]-518.42)<.45)continue
      if(geo.data.id==='korea-university' && shop[7]==='맛닭꼬' && Math.hypot(shop[0]+524.34,shop[1]-532.13)<.45)continue
      if(geo.data.id==='korea-university' && shop[7]==='이디야커피고대점' && Math.hypot(shop[0]+523.59,shop[1]-560.06)<.6)continue
      if(geo.data.id==='korea-university' && shop[7]==='프랭크버거고대안암점' && Math.hypot(shop[0]+529,shop[1]-582.3)<.6)continue
      if(geo.data.id==='korea-university' && shop[7]==='와이엘푸드' && Math.hypot(shop[0]+547.26,shop[1]-238.36)<.6)continue
      if(geo.data.id==='korea-university' && shop[7]==='옥두헌손두부' && Math.hypot(shop[0]+542.39,shop[1]-285.18)<.6)continue
      if(geo.data.id==='korea-university' && shop[7]==='팁씨TIPSY' && Math.hypot(shop[0]+540.52,shop[1]-314.87)<.6)continue
      if(geo.data.id==='korea-university' && shop[7]==='소원약국' && Math.hypot(shop[0]+538.56,shop[1]-355.85)<.6)continue
      if (geo.data.id==='korea-university' && shop[7]==='러프오프' && Math.hypot(shop[0]+285.99,shop[1]-355.91)<.6) continue
      if (geo.data.id==='korea-university' && shop[7]==='메가커피고대점' && Math.hypot(shop[0]+510.77,shop[1]-302.34)<.6) continue
      if (geo.data.id==='korea-university' && shop[7]==='성북K마트' && Math.hypot(shop[0]-4.98,shop[1]+402.97)<.60) continue
      if (geo.data.id==='korea-university' && shop[7]==='뚜레쥬르' && Math.hypot(shop[0]+38.06,shop[1]+404.47)<.56) continue
      if (geo.data.id==='korea-university' && shop[7]==='문홍마트' && Math.hypot(shop[0]-88.49,shop[1]+74.23)<.56) continue
      if (geo.data.id==='korea-university' && ((shop[7]==='판다통신고려대점' && Math.hypot(shop[0]+124.15,shop[1]-245.17)<.6) ||
        (shop[7]==='샌디앤샐리' && Math.hypot(shop[0]+119.67,shop[1]-239.03)<.6)))continue
      if (geo.data.id==='korea-university' && shop[7]==='세븐고대본점주' && shop[0]===-569.16 && shop[1]===670.61)continue
      if (geo.data.id==='korea-university' && shop[7]==='어글리머그' && Math.hypot(shop[0]+112.28,shop[1]-226.82)<.6)continue
      if (geo.data.id==='korea-university' && shop[7]==='아르떼헤어' && Math.hypot(shop[0]+100.89,shop[1]-209.51)<.6)continue
      if (geo.data.id==='korea-university' && ['비에이치씨고려대역점','고씨네','투투식당','고래돈가스'].includes(shop[7])){
        const u=(shop[0]-northFrame.x)*northFrame.ax+(shop[1]-northFrame.z)*northFrame.az
        const d=(shop[0]-northFrame.x)*northFrame.az-(shop[1]-northFrame.z)*northFrame.ax
        if(u< -47 && u> -167 && Math.abs(d)<3)continue
      }
      if (geo.data.id==='korea-university' && shop[7]==='볼볼티' && Math.hypot(shop[0]+73.7,shop[1]-176.4)<.6)continue
      if (geo.data.id === 'nakseongdae' && isBasementShop(shop)) continue
      if (geo.data.id === 'korea-university' && shop[7] === '로프트') {
        const [x,z]=marniPoint(2.48,0)
        if (Math.hypot(shop[0]-x,shop[1]-z)<3) continue
      }
      if (geo.data.id === 'korea-university' && shop[7] === '안북스스튜디오') {
        const [x,z]=mammothPoint(2.5,0)
        // The old bookstore record predates the surveyed cafe and would cover its entrances.
        if (Math.hypot(shop[0]-x,shop[1]-z)<3) continue
      }
      const lensme=geo.donglimLensme
      if (lensme && (shop[7]==='렌즈미' || shop[7]==='오인자아구찜') &&
          Math.hypot(shop[0]-lensme.x,shop[1]-lensme.z)<lensme.width) continue
      const hyeongje=geo.hyeongjeFront
      if (hyeongje && shop[7]==='밀향기' && Math.hypot(shop[0]-hyeongje.x,shop[1]-hyeongje.z)<hyeongje.width) continue
      const burnett=geo.burnettFront
      if (burnett && shop[7]==='커피버넷' && Math.hypot(shop[0]-burnett.x,shop[1]-burnett.z)<burnett.width) continue
      const tugari=geo.tugariFront
      if (tugari && shop[7]==='청년밥집' && Math.hypot(shop[0]-tugari.x,shop[1]-tugari.z)<tugari.width) continue
      if (geo.dongaFront && (shop[7]==='지에스리테일주' || shop[7]==='맑은서울가정의원' || shop[7]==='아이마') &&
          shop[0]>-224 && shop[0]<-162 && shop[1]>-7 && shop[1]<19) continue
      const front580=geo.bongcheon580Front
      if (front580 && shop[7]==='폰&Love' && Math.hypot(shop[0]-front580.x,shop[1]-front580.z)<front580.width) continue
      const front597=geo.bongcheon597Front
      if (front597 && shop[7]==='한국통닭' && Math.hypot(shop[0]-front597.x,shop[1]-front597.z)<front597.width) continue
      const front584=geo.bongcheon584Front
      if (front584 && shop[7]==='왕냉면;왕돈까스' && Math.hypot(shop[0]-front584.x,shop[1]-front584.z)<front584.width) continue
      const front601=geo.bongcheon601Front
      if (front601 && shop[7]==='국민우동' && Math.hypot(shop[0]-front601.x,shop[1]-front601.z)<front601.width) continue
      const front599=geo.bongcheon599Front
      if (front599 && shop[7]==='면식당' && Math.hypot(shop[0]-front599.x,shop[1]-front599.z)<front599.width) continue
      const batch = tile(shop[0],shop[1])
      if (!inheonStorefront(batch,geo,shop,i,storefronts.length) && !sarosuStorefront(batch,geo,shop,storefronts.length)) {
        storefrontMesh(batch,geo,shop,i)
      }
    }
    if (geo.data.id === 'nakseongdae') neighborhoodFixtures(geo,tile,storefronts.length)
    for (const [name,batch] of tiles) {
      if(coverage) batch.partitionFloorFaces(pavementPlanes)
      batch.finish(scene,material,'Building tile ' + name)
      tiles.delete(name)
    }
    for (const [name,batch] of shopGlazing) batch.finish(scene,material,shopGlazingPrefix+name)
    plantTrees(scene,geo)
    streetFurniture(scene,geo,material)
    return scene
  } catch (error) {
    disposeWorld(scene)
    throw error
  }
}
