import { plazaGardenBlocks, gardenLift } from './ku-plaza-garden-layout'
import {avenueTrees} from './ku-natural-05-road'
import {cjName,cjOpening} from './anam-cj-layout'
import {boundaryTrees,infillObstruction,westTrees} from './chamsari-infill-layout'
import {east25,south25,levelMom,pass25,blocks25,y25} from './ku-27-mom-layout'
import {dining27Blocks} from './ku-27-dining-layout'
import {tigerName,tigerHeight,tigerAllows,hillFixtures} from './ku-27-hill-layout'
import {flowerBlocks,garden27Blocks} from './ku-27-layout'
import {teaName,teaHeight,teaPassage,teaOutside} from './ku-27-tea-layout'
import {bridgeName,funName,phoyaFloor,phoyaHeight,phoyaPassage} from './ku-27-phoya-layout'
import {malaEntry,malaHeight,malaPassage} from './ku-27-mala-layout'
import {pocha,pochaLevel,pochaAccess,pochaOutside,lower as pochaY} from './chamsari-pocha-layout'
import {outside86} from './chamsari-86-layout'
import {terraceShop,terraceLevel,allowsTerrace,outsideTerrace} from './chamsari-terrace-layout'
import {shop81,level81,allows81,outside81} from './chamsari-81-layout'
import {shop83,level83,allows83,outside83} from './chamsari-83-layout'
import {ramp49Blocks,ramp49Height} from './chamsari-ramp49-layout'
import {shop87,allows87,outside87,level87,trees87} from './chamsari-87-layout'
import {allows85,outside85,level85,shop85} from './chamsari-85-layout'
import {kongShop,allowsKong,kongLevel,outsideKong} from './chamsari-kong-layout'
import {pavingBlocks} from './chamsari-paving-layout'
import {butcherShop,butcherLevel,allowsButcher,outsideButcher} from './chamsari-butcher-layout'
import {salmonShop,salmonLevel,allowsSalmon,outsideSalmon} from './chamsari-26-55-layout'
import {shop50,level50,allows50,outside50,soupShop,allowsSoup,soupLevel} from './chamsari-50-layout'
import {shop49,level49,allows49,outside49} from './chamsari-49-layout'
import {woonShop,woonLevel,allowsWoon,outsideWoon} from './chamsari-woon-layout'
import {shop39,level39,allows39,outside39} from './chamsari-39-layout'
import {dollShop,dollLevel,allowsDoll,outsideDoll} from './chamsari-doll-layout'
import {octShop,octLevel,allowsOct,outsideOct} from './chamsari-octopus-layout'
import {hotShop,hotLevel,allowsHot,outsideHot} from './chamsari-hoyeon-layout'
import {curryShop,curryLevel,allowsCurry,outsideCurry} from './chamsari-curry-layout'
import {shop45,level45,allows45,outside45} from './chamsari-45-layout'
import {yeokjeon,pubAllows,pubLevel,pubOutside} from './chamsari-yeokjeon-layout'
import {yardGrade,trimYard,yardTree} from './chamsari-yard24-layout'
import {hillRoad,hillCrossing,hillPointFeature,hillTrees,oldHillLine} from './chamsari-hill'
import {trees as soupTrees,oldTree24,shop24,level24,allows24,outside24} from './chamsari-insaeng-layout'
import {shop20,level20,allows20,outside20} from './chamsari-moirita-layout'
import {indiyaShop,indiyaAllows,indiyaLevel,indiyaOutside} from './chamsari-indiya-layout'
import {palos,palosAllows,palosLevel,palosOutside} from './chamsari-palos-layout'
import {tree9,shop9,level9,allows9,outside9} from './chamsari-baguette-layout'
import {shop11,level11,allows11,outside11} from './chamsari-ttoryeot-layout'
import {shop15,level15,allows15,outside15} from './chamsari-polaris-layout'
import {shop17,level17,allows17,outside17} from './chamsari-tea-layout'
import {shop1,level1,allows1,outside1} from './chamsari-cherry-layout'
import {shop5,level5,allows5,outside5} from './chamsari-jipsin-layout'
import {shop7,level7,allows7,outside7} from './chamsari-town-layout'
import {shop8,level8,allows8,outside8} from './chamsari-hub-layout'
import {shop6,level6,allows6,outside6} from './chamsari-squid-layout'
import {shop23,level23,allows23,outside23} from './chamsari-photolab-layout'
import {shop25,level25,allows25,outside25,tree25} from './chamsari-preppers-layout'
import {shop27,level27,allows27,outside27,tree27} from './chamsari-mattacco-layout'
import {shop31,level31,allows31,outside31} from './chamsari-baskin-layout'
import {shop35,level35,allows35,outside35} from './chamsari-ediya-layout'
import {shop37,level37,allows37,outside37} from './chamsari-frank-layout'
import {isaacShop,isaacLevel,allowsIsaac,outsideIsaac} from './chamsari-isaac-layout'
import {shop47,level47,allows47,outside47} from './chamsari-47-layout'
import {shop51,level51,allows51,outside51} from './chamsari-51-layout'
import {sevenShop,sevenLevel,sevenAllows} from './chamsari-seven-layout'
import {monthlyShop,monthLevel,monthPassage,monthOutside} from './chamsari-monthliv-layout'
import {langBoardHits,langShop,langLevel,langAllows} from './chamsari-lang-layout'
import {junctionPostBlocks,samsung,samsungPassage,samsungLevel} from './chamsari-samsung-layout'
import {coffeeObstruction,solid,hair,salonLevel,editHairPassage,salonY} from './chamsari-coffee-layout'
import {exitBlocks} from './chamsari-mouth-layout'
import {centerRamp,centerRails} from './chamsari-center-layout'
import {fiveShop,fivePassage,fiveLevel} from './chamsari-five-layout'
import {lens90,passage90,level90} from './chamsari-90-layout'
import {oldGaeunsaBlock,worksBlocks} from './gaeunsa-works-layout'
import {shabuBlocks,manbokAllows,manbokLevel} from './gaeunsa-manbok-layout'
import {sangunFloor,sangunAccess,sangunBlocks} from './gaeunsa-sangun-layout'
import {daeheungFloor,baekPassage,gardenBlocks} from './gaeunsa-daeheung-layout'
import {gaeunsaDaeheungAddress,gaeunsaAdanaAddress,gaeunsaShabuAddress} from './anam-shop-layout'
import {jeje,hyeinPassage,hyeinFloor,hyeinBlocks} from './gaeunsa-hyein-layout'
import { salonDoor,salonHeight,salonPassage,salonFloor } from './ku-vivas-layout'
import { gukbapDoor,gukbapHeight,gukbapPassage,gukbapFloor } from './ku-gukbap-layout'
import { hansot,tacoBooth } from './ku-goryeodae-100-layout'
import {wonyoung,suiteLevel,suiteAccess,suiteBlocks} from './gaeunsa-wonyoung-layout'
import { alignExitThree } from './ku-anam-exit3-layout'
import { jegiRing } from './ku-jegi-island-layout'
import { gardenTrees } from './ku-goryeodae-114-layout'
import { sideGateFloor,southWalkTree } from './ku-anam-south-walk'
import { cafeFront,sealEntrance,sealInteriorFloor,sealInteriorPassage,sealTop,sealTree } from './ku-goryeodae-117-layout'
import { southTree } from './ku-anam134-layout'
import { bannerWalkBlocks,internationalBlocks,internationalHeight } from './ku-international-layout'
import { humanitiesBlocks,humanitiesMapName,humanitiesRoof } from './ku-humanities-layout'
import { tigerPlazaName, tigerBase, tigerRoof, tigerPlazaAllows, tigerPlazaBlocks, tigerPlazaWalk } from './ku-tiger-plaza-layout'
import { laneFixtureBlocks } from './ku-pedestrian-lane-layout'
import { gateAllows as poscoGateAllows, gateSurface as poscoGateSurface } from './ku-posco-front-layout'
import { courtObstruction, courtSurface } from './ku-posco-court-layout'
import { onPassage, passageAllows, passageEdgeBlocks, passageY } from './ku-business-passage-layout'
import { atriumFloor } from './ku-lyceum-atrium-layout'
import { todamPassage,todamSurface,sunnyBlocks } from './ku-todam-layout'
import { jeongBuilding,jeongName,jeongSurface,jeongBlocks,jeongPassage } from './ku-jeonggadon-layout'
import { bohemianBuilding,bohemianName,oldBohemianRoof,bohemianSurface,bohemianBlocks,bohemianPassage } from './ku-bohemian-layout'
import { businessCourtBlocks, businessEntry, businessVestibule } from './ku-business-court-layout'
import { businessBridgeBlocks, businessBridgeFootway } from './ku-business-route'
import { driveBlocks, driveGrade, driveLift } from './ku-centennial-drive-layout'
import { eastVergeBlocks, eastVergeLift } from './ku-plaza-east-layout'
import { fromzeroFloor, goryeodae103Allows, goryeodae103Building, goryeodae103Name, goryeodae103Surface } from './ku-goryeodae-103-layout'
import { kuCentralLibrary, libraryEntryAllows, libraryEntryApproachBlocks, libraryEntryHeight, libraryEntryTowerBlocks, libraryInteriorBlocks, libraryInteriorHeight } from './ku-library-entry-layout'
import { libraryWestFixturesBlock, libraryWestHeight } from './ku-library-west-layout'
import { asiaticFixturesBlock, asiaticHeight, asiaticName, asiaticPortalAllows } from './ku-asiatic-layout'
import { roadside162, gatePaving, gateRowBuildings, gateRowShop, oldGateRoof } from './ku-gate-row-layout'
import { garageBlocks, garageHeight } from './ku-law-garage-layout'
import { lawApproachLift, lawApproachBlocked } from './ku-law-approach-layout'
import { lawStreetLift } from './ku-law-road-layout'
import { goryeodae101Building, goryeodae101Front, goryeodae101Name } from './ku-goryeodae-101-layout'
import { alphaAllows, alphaBlocks, alphaSurface, juniperBuilding, juniperName } from './ku-juniper-layout'
import { rearSixAllows, rearSixBlocks, rearSixBuilding, rearSixName, rearSixSurface } from './ku-rear-six-layout'
import { forestFloor,forestWallBlocks,forestFixturesBlock } from './ku-forest-layout'
import { stairFlights, type FootFlight } from './ku-footways-layout'
import { exchangeName, printWorksFootprintStart, printWorksName, squirrelStairBlocks, squirrelStairHeight } from './ku-squirrel-lane-layout'
import { annexEntryHeight, annexLawnHeight, mainServiceBlocks } from './ku-main-service-layout'
import { dongwonBlocks, dongwonSurface } from './ku-dongwon-layout'
import { songrimAccess, songrimSurface, sudangDeckHeight, sudangLowerHeight, sudangName, sudangObstacles } from './ku-sudang-layout'
import { inchonRockBlocks, inchonRockPavingHeight } from './ku-inchon-rock-layout'
import { inchonBasinBlocks, inchonCourtHeight, isInchonRockCatchment } from './ku-inchon-court-layout'
import { inchonFloor, inchonHallName, inchonPlanterBlocks, inchonPorchAllows, inchonTowerTop, inchonWalkHeight } from './ku-inchon-hall-layout'
import { jayuFixturesBlock, jayuWalkHeight } from './ku-jayu-maru-layout'
import { isFutureBikeCourt, kuFutureFrontBlocks, kuFutureFrontFloor, kuFutureHallName, kuFuturePortalAllows } from './ku-future-front-layout'
import { marniBuilding, marniFrontBlocks, marniPrintPassage, marniSurface } from './ku-marni-layout'
import { mammothBuilding, mammothAllows, mammothFrontBlocks, mammothSurface } from './ku-mammoth-layout'
import { darlingName, darlingShopPassage, darlingStreetBlocks, darlingSurface } from './ku-darling-layout'
import { sobaName, sobaBuilding, oldSobaRoof, sobaSurface, sobaBlocks, sobaPassage } from './ku-soba-layout'
import { printHouseName, inPrintHouse, printStreetBlocks, printSurface } from './ku-print-house-layout'
import { tigerBlocks, tigerCourtY } from './ku-tiger-layout'
import { cjLobbyFixtureBlocks, cjLobbyHeight, cjLobbyPassage } from './ku-cj-lobby-layout'
import { crimsonDiningBlocks, crimsonDiningHeight, crimsonDiningInside } from './ku-crimson-dining-layout'
import { alumniEntryAllows, alumniFixtureBlocks, alumniFloor, kuAlumniHall } from './ku-alumni-hall-layout'
import { graduateLibraryMarkerBlocks, graduateLibraryName, graduatePorchAllows, graduatePorchHeight } from './ku-graduate-library-layout'
import { haesong, haesongCourtyardBlocks, haesongDatum, haesongHeight, haesongLobbyAllows, haesongLowerShape, kuHaesongLibrary } from './ku-haesong-layout'
import { studentUnionSidePiersBlock } from './ku-student-union-end-layout'
import { politicalTerraceBlocks, politicalTerraceHeight } from './ku-political-terrace-layout'
import { politicalParkingBlocks, politicalParkingHeight } from './ku-political-parking-layout'
import { newLawStairHeight, newLawStairRailBlocks } from './ku-new-law-stairs-layout'
import { elimBlocks, elimRoof, politicalFlowerName, politicalFlowerBucketsBlock, politicalGateShopBuildings, politicalGateShopFront } from './ku-political-gate-shops-layout'
import { dakjangBlocks, dakjangSurface } from './ku-dakjang-layout'
import { laneStreetPoint, politicalBankFront, politicalBankName, politicalBankStopBlocks, politicalCuAlleyBlocks, politicalCuFront, politicalCuName, politicalCuRailBlocks, politicalLaneBuildings, politicalSalonAllows, politicalSalonBlocks, politicalSalonHeight } from './ku-political-lane-layout'
import { centennialAllows, centennialExteriorBlocks, centennialHeight, centennialName } from './ku-centennial-layout'
import { politicalGateBlocks, politicalGateHeight, politicalGatePoint } from './ku-political-gate-layout'
import { loungeFloorAt, lyceumThird, lyceumUpperContains, lyceumPorch, lyceumPorchContains, lyceumPorchAllows, stationLinkBlocks, stationShellBlocks } from './ku-station-court-layout'
import { gateBlocks, gateHeightOffset } from './ku-centennial-gate-layout'
import { poscoStreetLift, poscoWestBikeBlocks, poscoWestHeight, poscoWestVestibule } from './ku-posco-west-layout'
import { kuExitOneApproachBlocks, kuExitOneApproachY } from './ku-exit-one-approach-layout'
import { jongamCornerFixtureBlocks, jongamCornerStore } from './ku-jongam-corner-layout'
import { hanaGsAllows, hanaGsBlocks, hanaGsSurface } from './ku-hana-gs-layout'
import { gosanjaShopsFront, isGosanjaShops } from './ku-gosanja-shops-layout'
import { hanaPlazaAllows, hanaPlazaFixturesBlock, hanaPlazaHeight, hanaPlazaName } from './ku-hana-plaza-layout'
import { kuJongamCoffee, kuJongamCoffeeFront, kuJongamCoffeeHeight, kuJongamCoffeeUpperPassage, kuJongamDrivePassage } from './ku-jongam-coffee-layout'
import { mediaLobbyAllows, mediaLobbyFixturesBlock, mediaLobbyHeight } from './ku-media-lobby-layout'
import { sportsCenter, sportsCenterAllows, sportsCenterName, sportsHeight } from './ku-sports-center-layout'
import { educationMainEntryAllows, educationMainFixtureBlocks, educationMainHeight, educationMainName } from './ku-education-main-layout'
import {
  educationNewBridgeBottom, educationNewBridgeRoof, educationNewEntryAllows, educationNewFixtureBlocks, educationNewHeight,
  educationNewName, isEducationNewBridge,
} from './ku-education-new-layout'
import { unchouUpperCourtHeight, unchouUpperFixtureBlocks, unchouUpperPassageAllows } from './ku-unchou-upper-layout'
import { unchouEntrance, unchouName, unchouPorticoAllows, unchouPorticoBlocks, unchouRoadRailBlocks, unchouWalkHeight } from './ku-unchou-layout'
import { cjUpperRoadTerrain, cjUtilityBlocks } from './ku-cj-utilities-layout'
import { cjFrontageHeight, cjFrontageRailBlocks } from './ku-cj-north'
import { bugaksanWallBlocks, bugaksanWallTerrain } from './ku-bugaksan-wall-layout'
import { seyeongFenceBlocks, seyeongSurfaceHeight } from './ku-seyeong-layout'
import { libraryBikeCourtBlocks, libraryBikeCourtHeight } from './ku-library-bike-layout'
import { kuOldLawHeight, kuOldLawName, kuOldLawRailBlocks, oldLawExteriorBlocks, oldLawPortalAllows } from './ku-old-law-layout'
import { piVilleBlocks, piVilleCourtHeight, piVilleName } from './ku-piville-layout'
import { kuCjLawHall, kuLawCafeFront, kuLawCafeRailBlocks } from './ku-law-cafe-layout'
import { kuMediaEntryAllows, kuMediaEntryHeight, kuMediaPorchFixturesBlock } from './ku-media-entry-layout'
import { isSevenSeongbukRoofFootprint, sevenSeongbukAddress, sevenSeongbukBuilding, sevenSeongbukFixturesBlock, sevenSeongbukPassage, sevenSeongbukSurface } from './ku-seven-seongbuk-layout'
import { isTStationRoof, tStationBlocks, tStationBuilding, tStationFront, tStationName } from './ku-seongbuk-tstation-layout'
import { jongam45AnnexBuilding, jongam45Blocks, jongam45Building, jongam45Crossing, jongam45Surface } from './ku-jongam45-layout'
import { youthAlleyFenceBlocks, youthBuilding, youthFront, youthName } from './ku-seongbuk-youth-layout'
import { dongbukWorksiteBlocks } from './ku-dongbuk-worksite-layout'
import { jongam39Building, jongam39FrontBlocks } from './ku-jongam39-layout'
import { kamtBuilding } from './ku-kamt-hall-layout'
import { allermanAddress, allermanBuilding, allermanFront } from './ku-allerman-layout'
import { kbJongamAllows, kbJongamBase, kbJongamBuilding, kbJongamName, kbJongamStepHeight } from './ku-kb-jongam-layout'
import { hansauFront, yuseungBuilding, yuseungName } from './ku-yuseung-layout'
import { isWonhwaRoof, kmartBlocks, kmartFront, wonhwaBuilding, wonhwaName } from './ku-wonhwa-layout'
import { isJongamVillaRoof, jongamVillaBuildings, villaPorchHeight, villaStreetObstruction } from './ku-jongam-villas-layout'
import {
  achimAllows, achimEntryFloor, achimLowerY, achimSurface, isJungang13Roof, jungang13Building, jungang13Name, muaFront,
} from './ku-jungang13-layout'
import { homeNBuilding, homeNPlanterShape, homeNRailsBlock, isHomeNRoof } from './ku-home-n-layout'
import { sungryeLines, sungryeRoadSection, sungryeStopBlocks, sungryeStopAnchor, sungryeApproachBlocks } from './ku-sungrye-stop-layout'
import { gaeunsanArrows, gaeunsanFixtureBlocks, gaeunsanLines, gaeunsanRoadSection, isGaeunsanOldLine, surveyedGaeunsanCrossing } from './ku-gaeunsan-junction-layout'
import { bukaksan31Crosswalks, bukaksan31FixtureBlocks, trimBukaksan31Curb } from './ku-bukaksan-31-crossing-layout'
import { bukaksan29Crosswalks, bukaksan29JunctionBlocks, isBukaksan29OldCurb } from './ku-bukaksan-29-crossing-layout'
import { bukaksan2914Address, bukaksan2914Building, bukaksan2914FixturesBlock, bukaksan2914Front, isBukaksan2914RoofFootprint } from './ku-bukaksan-29-14-layout'
import { isMihakRoofFootprint, mihakAddress, mihakBuilding, mihakFoyerFront, mihakUtilityBlocks } from './ku-mihak-layout'
import { godaeAlleyWallBlocks, godaeDiningAddress, godaeDiningShop, nameGodaeDining } from './ku-godae-dining-layout'
import { isNakwonRoofFootprint, nakwonAddress, nakwonBuilding, tljFront, nakwonFixturesBlock } from './ku-tlj-jongam-layout'
import { arttiAddress, arttiBuilding, arttiPlantersBlock, arttiShop, isArttiRoofFootprint } from './ku-cafe-artti-layout'
import { hongppaoAddress, hongppaoBuilding, hongppaoShop, isHongppaoRoofFootprint } from './ku-hongppao-layout'
import { dolchaeIiPassage, dolchaeIiSurface } from './ku-dolchae-ii-layout'
import { dolchaeCoolersBlock, dolchaeGsFront, dolchaeHeight, jongamShopBuilding, jongamShopWallBlocks } from './ku-jongam-shopfronts-layout'
import { jongamJunctionBlocks } from './ku-jongam-junction-layout'
import { jongamAlleyHome, jongamAlleyWallBlocks, jongamRedBrickHeight } from './ku-jongam-alley-layout'
import { bukaksanDescentBlocks } from './ku-bukaksan-descent-layout'
import { kuLawGateFixturesBlock, lawGateLift } from './ku-law-rear-gate-layout'
import { kuMemorialFixturesBlock, kuMemorialFloor, kuMemorialHallName, kuMemorialPorchAllows, kuMemorialWalkHeight } from './ku-memorial-hall-layout'
import { kuLanguageBridgeHeight, kuLanguageBridgeRailBlocks, kuLanguageParkingAllows, kuLanguageParkingHeight, kuLanguageStopBlocks, kuLawGuardRailBlocks } from './ku-language-center-access'
import { dormApproachBlocks, dormStepHeight } from './anam-dorm-approach-layout'
import { kuCinemaHeight, kuCinemaRailBlocks, kuMediaHallName } from './ku-media-hall-layout'
import { woodangFrontBlocks, woodangPlantingBlocks } from './ku-woodang-garden-layout'
import { studentUnionInteriorFront, studentUnionInteriorHeight, studentUnionInteriorPassage } from './ku-student-union-interior-layout'
import { studentUnionForecourtHeight, studentUnionForecourtBlocks } from './ku-student-union-forecourt'
import { anamFiveWayBlocks } from './anam-five-way'
import { hillBlocks } from './anam-hill'
import {captain,captainLevel,captainAccess,stopBlocks,stopHumpRise} from './gaeunsa-stop-layout'
import {towerSite,towerHeight,towerPassage} from './gaeunsa-towers-layout'
import {haEun,haEunFloor,haEunPassage} from './gaeunsa-west-layout'
import { sehanDisplayBlocks } from './anam-station-north-layout'
import { display56Blocks } from './anam-56-layout'
import { templeBlocks,oldTemple } from './anam-temple-layout'
import { cuGround,cuBlocks } from './anam-cu-layout'
import { frontierDorm,frontierBlocks,underFrontier } from './anam-frontier-layout'
import { anamUtilityBlocks } from './anam-utilities'
import { oozyAddress, chunjaRailBlocks, chunjaSideHeight, anamShopBase, anamShopFront, cafeJFixtureBlocks } from './anam-shop-layout'
import { ridgeBlocks, ridgeGrade, templeLane } from './anam-ridge-layout'
import { gymGrade, gymEntryBlocks, hwajeongDrivewayBlocks, hwajeongWalkHeight } from './anam-gym-layout'
import { plazaCornerBlocks, plazaCornerHeight } from './ku-democracy-corner-layout'
import { democracyStairHeight } from './ku-democracy-plaza-layout'
import { wisteriaBlocks } from './ku-wisteria-layout'
import { boardBlocks } from './features/guestbook/locations'
import { campusGateBlocks, campusLocal, campusNonSurfaceBuilding } from './ku-campus-layout'
import { fountain, fountainGrade, fountainX, fountainZ } from './ku-plaza-fountain-layout'
import { lawnGrade, lawnWalk, lawnCheekBlocks } from './ku-main-hall-lawn-layout'
import { mainHallStairHeight, mainHallTowerBlocks, rearHallApproachBlocks, rearHallHeight } from './ku-main-hall-layout'
import { kuMonumentBlocks, kuMonumentWalk } from './ku-monument-layout'
import { westHallPorchBlocks,westRearFloor } from './ku-liberal-arts-layout'
import { kuPoliticsHallName, politicsStepsHeight, northStairBlocks, southPorchAllows, southStairBlocks } from './ku-politics-hall-layout'
import { kuRearUtilityBlocks } from './ku-rear-utilities'
import { kuAnamMedianBlocks } from './ku-anam-median'
import { alignExitTwo,exit2Paving,kuAnamExit2Blocks } from './ku-anam-exit2-layout'
import { gateIslandBlocks, gatePostBlocks, kuGateForecourtHeight } from './ku-gate-forecourt'
import { kuExpresswayRoadHeight, kuExpresswayTerrain, kuJongamBridgeRoad, kuJongamRoadHeight, kuRoadTerrain } from './ku-road-elevations'
import { kuExpresswayName } from './ku-expressway'
import { jongamBridgeFootway, jongamBridgeRailsBlock, jongamBridgeWalkHeight, jongamBridgeWalkLift } from './ku-jongam-bridge-layout'
import { isKuStreamArea, kuStreamTerrainHeight, kuStreamWaterLevel } from './ku-jeongneung-stream-layout'
import { kuExpresswayPierBlocks, kuRiverParapetBlocks } from './ku-expressway-structure'
import { gateBankBlocks, gateWalkLift, kuAnamRoBoundaryBlocks } from './ku-anam-ro-boundary'
import { namhyeonCrossingBlocks } from './namhyeon-crossing-layout'
import { whiteCubeName, whiteCubeParkingPassage } from './namhyeon-white-cube-layout'
import { artHighSchoolWestPole, engineeringScope, engineeringStopBlocks, engineeringStopPoint } from './engineering-stop-layout'
import { inheonStopBlocks, inheonStopCenter, inheonStopLift } from './inheon-stop-layout'
import { sadangGarageBuilding } from './naks-shop-layout'
import { sadangParkingBlocks } from './sadang-parking-layout'
import { namhyeonStopBlocks, namhyeonStopCenter } from './namhyeon-street-layout'
import { artistsShelterBlocks, artistsShelterDepth, artistsShelterLength, artistsShelterPoint } from './sadang-artists-stop-layout'
import { schoolBridgeBlocks, schoolBridgeLevel, schoolBridgeSurface } from './sadang-school-bridge-layout'
import { bongcheon597, bongcheon597Location, burnettTerraceBlocks, daehoBuilding, daehoLocation, donglimBuilding, hyeongjeBuilding, hyeongjeLocation, tugariBuilding, tugariLocation, tugariTrafficPost } from './naks-shop-layout'
import { wowBuilding, gopchangBuilding, wowLocation, gopchangLocation, wowRoofRise, samilBuilding, samilLocation } from './naks-shop-layout'
import { samhoBuilding, samhoFixtureBlocks } from './naks-samho-layout'
import { yeokgilFixtureBlocks, yeokgilHumpRise } from './naks-yeokgil-layout'
import { dongaTown, dongaVolumes, dongaBasePosition, dongaPoleBlocks, isDongaUpper } from './naks-shop-layout'
import { bongcheon580, bongcheon580Location } from './naks-shop-layout'
import { bongcheon582, bongcheon582Location, bongcheon582RailBlocks } from './naks-shop-layout'
import { bongcheon584, bongcheon584Location } from './naks-shop-layout'
import { bongcheon601, bongcheon601Location } from './naks-shop-layout'
import { bongcheon599, bongcheon599Location } from './naks-shop-layout'
import { evergreenAudreyPlan, evergreenBuilding, haengunBuilding, hansolBuilding, hansolGroundDrop, paichichiBuilding, solbatSixBuilding } from './naks-shop-layout'
import { gateBuilding, gateEastPlan, gateLunaHeight, gateLunaPassage, gateNorthPlan } from './naks-gate-layout'
import { kkachiBridgeEnds, kkachiBridgeName, kkachiBridgeSoffit, kkachiGround, kkachiPathWidth, kkachiPierBlocks, kkachiServiceCleared, kkachiServiceBarrierBlocks, kkachiServiceTerrace, kkachiSouthService, kkachiWallBlocks } from './kkachigogae-layout'
import { snackFloor, snackObstructs, snackWallPassage } from './naks-namjeong-layout'
import { bukHeight, bukPassage } from './naks-bukgyeong-layout'
import { donghaeBuilding, kikoBuilding, saeinBuilding, solbatWestBuilding, ahnmillBuilding, spaghettiStoryBuilding, cheeseBuilding, cheongdongBuilding, exitSixCornerBuilding, minervaBuilding, phoBuilding, shopAllowsPassage, shopFloor, shopFront, solCityBuilding, type ShopFront } from './naks-shop-layout'
import { hongKongHeight, hongKongObstacle } from './naks-cheongdong-layout'
import { minervaHeight, minervaPassage } from './naks-minerva-layout'
import { insideLift } from './metro-lift-layout'
import { naksStreetLift } from './naks-lift-layout'
import { civicObstacle } from './civic-layout'
import { inheonObstacle } from './inheon-layout'
import { bikeStationObstacle } from './bike-station-layout'
import { insideNaksExitOneTreeBed, insideNaksExitSixTreeBed, naks244MedianRailBlocks, naksCanopyName, naksDriveSurfaceRise, naksFuelOffice, naksStationObstacle } from './naks-station-layout'

import type { Region } from './regions'
import { nakseongdaeGilCrossingMarkings } from './naks-nakseongdae-gil-crossing'
import { bongcheon244Markings, bongcheon244Obstacle, bongcheon244TreePoints } from './naks-bongcheon-244-layout'

import {replacedScienceDeck,scienceFallbacks,scienceZones} from './ku-sci'
import {scienceRoad,detour,rearStairs,worksRing,worksMinX,worksMaxX,worksMinZ,worksMaxZ} from './ku-sci-f-access'

export type { Region } from './regions'
export type Mode = 'drive' | 'walk' | 'fly'
export type Bounds = [number, number, number, number]
export type Ring = number[]
export type Polygon = Ring[]
export type Road = [kind: number, width: number, lanes: number, layer: number, oneway: number, name: string, points: Ring]
export type Building = [
  height: number, floors: number, style: number, quality: number, name: string, shape: Polygon,
  bottom?: number, roof?: string, roofHeight?: number, roofBearing?: number | null, roofMaterial?: number,
]
export type Storefront = [x: number, z: number, normalX: number, normalZ: number, width: number, storey: number, palette: number, name: string]
export type Area = [kind: number, shape: Polygon]
export type Point = [kind: number, x: number, z: number, label: string, width?: number, profile?: number, line?: number, canopyAxis?: [fx: number, fz: number, depth: number]]
export type SurveyLine = [ink: number, pattern: number, points: Ring]
export type SurveyCrossing = [acrossX: number, acrossZ: number, shape: Polygon, centerGap?: number,
  marking?: {paint:'yellow'|'white'|'yellow-white'; stripes:number}]
export type SurveySignal = [x: number, z: number, armX: number, armZ: number, head: number, profile?: 'ganggamchan']
export type SurveyArrow = [x: number, z: number, forwardX: number, forwardZ: number, length: number, kind: number]

export interface WorldData {
  version: 1
  id: Region
  origin: [number, number]
  bbox: Bounds
  bounds: Bounds
  spawn: [number, number, number]
  terrain: [columns: number, rows: number, elevations: number[]]
  roads: Road[]
  roadSources?: Record<number, [wayId:string, tags:Record<string,string>]>
  buildings: Building[]
  storefronts?: Storefront[]
  areas: Area[]
  points: Point[]
  markings?: {
    lines: SurveyLine[]
    crossings: SurveyCrossing[]
    stopBoxes?: Ring[]
    replacedPoints: number[]
    paintedRanges: [number,number[]][]
    roadEdges: [number,number,number][]
    signals: SurveySignal[]
    replacedSignals: number[]
    arrows: SurveyArrow[]
  }
  stats: Record<string, number>
  overture?: string
}

export function limit(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value))
}

export function ringContains(ring: Ring, x: number, z: number) {
  let inside = false
  for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
    const zi = ring[i + 1], zj = ring[j + 1]
    if ((zi > z) !== (zj > z) && x < (ring[j] - ring[i]) * (z - zi) / (zj - zi) + ring[i]) inside = !inside
  }
  return inside
}

export function polygonContains(polygon: Polygon, x: number, z: number) {
  if (!ringContains(polygon[0], x, z)) return false
  for (let i = 1; i < polygon.length; i++) {
    if (ringContains(polygon[i], x, z)) return false
  }
  return true
}

export function boundsOf(ring: Ring): Bounds {
  let xmin = Infinity, zmin = Infinity, xmax = -Infinity, zmax = -Infinity
  for (let i = 0; i < ring.length; i += 2) {
    xmin = Math.min(xmin, ring[i])
    xmax = Math.max(xmax, ring[i])
    zmin = Math.min(zmin, ring[i + 1])
    zmax = Math.max(zmax, ring[i + 1])
  }
  return [xmin, zmin, xmax, zmax]
}

export class Grid<T> {
  private readonly cells = new Map<number, T[]>()
  constructor(private readonly spacing: number) {}

  private id(x: number, z: number) {
    return x * 16384 + z
  }

  add(bounds: Bounds, value: T) {
    const [x0, z0, x1, z1] = bounds.map(v => Math.floor(v / this.spacing))
    for (let x = x0; x <= x1; x++) {
      for (let z = z0; z <= z1; z++) {
        const key = this.id(x, z)
        const bucket = this.cells.get(key)
        if (bucket) bucket.push(value)
        else this.cells.set(key, [value])
      }
    }
  }

  candidates(bounds: Bounds) {
    const [x0,z0,x1,z1] = bounds.map(v => Math.floor(v / this.spacing))
    const found = new Set<T>()
    for (let x = x0; x <= x1; x++) {
      for (let z = z0; z <= z1; z++) {
        const bucket = this.cells.get(this.id(x,z))
        if (bucket) for (const value of bucket) found.add(value)
      }
    }
    return found
  }

  at(x: number, z: number) {
    return this.cells.get(this.id(Math.floor(x / this.spacing), Math.floor(z / this.spacing)))
  }
}


export interface RoadSegment {
  road: Road
  ax: number
  az: number
  bx: number
  bz: number
  ay: number
  by: number
  dx: number
  dz: number
  length: number
  angle: number
  offset: number
  surveyedPaint: boolean
  leftEdge: number
  rightEdge: number
}

export interface RoadHit {
  segment: RoadSegment
  x: number
  z: number
  y: number
  distance: number
}

function roadFraction(segment:RoadSegment,x:number,z:number) {
  return limit(((x-segment.ax)*segment.dx+(z-segment.az)*segment.dz)/(segment.length*segment.length),0,1)
}

interface BuildingObstacle {
  rearSix?:boolean
  juniper?:boolean
  goryeodae103?:boolean
  jeongHouse?:boolean
  bohemianHouse?:boolean
  sobaHouse?:boolean
  printHouse?:boolean
  darlingHouse?:boolean
  mammothHouse?:boolean
  marniHouse?:boolean
  alumniHall?:boolean
  oldLaw?:boolean
  centralLibrary?:boolean
  kbJongam?:boolean
  asiatic?:boolean
  languageCenter?:boolean
  unchou?:boolean
  educationNew?:boolean
  educationMain?:boolean
  sportsCenter?:boolean
  sudangHall?:boolean
  graduateLibrary?:boolean
  haesongLobby?:boolean
  hanaPlaza?:boolean
  tigerPlaza?:boolean
  memorialPorch?:boolean
  mediaEntry?:boolean
  dolchaeIi?:boolean
  sevenSeongbuk?:boolean
  achimBase?:number
  kuJongam?:boolean
  cjPassage?:boolean
  frontier?:boolean
  inchonHall?:boolean
  politicsHall?:boolean
  futureHall?:boolean
  lyceum?:boolean
  hyundaiWing?:boolean
  businessMain?:boolean
  poscoWest?:boolean
  centennial?:boolean
  woodangLobby?:boolean
  whiteCubeParking?:boolean
  shape: Polygon
  elevation: number
  bottom: number
  top: number
  open: boolean
  shop?: ShopFront
  rearShop?: ShopFront
}

function circleTouchesPolygon(shape: Polygon, x: number, z: number, radius: number) {
  if (polygonContains(shape,x,z)) return true
  if (!radius) return false
  const radiusSq = radius*radius
  for (const ring of shape) {
    for (let i=0,j=ring.length-2;i<ring.length;j=i,i+=2) {
      const ax=ring[j], az=ring[j+1], dx=ring[i]-ax, dz=ring[i+1]-az
      const lengthSq=dx*dx+dz*dz
      const t=lengthSq ? limit(((x-ax)*dx+(z-az)*dz)/lengthSq,0,1) : 0
      if ((x-ax-dx*t)**2+(z-az-dz*t)**2<radiusSq) return true
    }
  }
  return false
}

export class Geography {
  readonly achimBase?:number
  readonly hasSamho: boolean
  readonly samilFront?: ShopFront
  readonly wowFront?: ShopFront
  readonly gopchangFront?: ShopFront
  readonly dongaFront?: ShopFront
  readonly bongcheon580Front?: ShopFront
  readonly bongcheon582Front?: ShopFront
  readonly bongcheon584Front?: ShopFront
  readonly bongcheon601Front?: ShopFront
  readonly bongcheon599Front?: ShopFront
  readonly bongcheon597Front?: ShopFront
  readonly tugariFront?: ShopFront
  readonly hyeongjeFront?: ShopFront
  readonly burnettFront?: ShopFront
  readonly kkachiServiceRoad?: Road
  readonly segments: RoadSegment[] = []
  readonly donglimLensme?: ShopFront
  readonly schoolBridgeDeck: number
  readonly waterLevel: number
  readonly cheongdong?: ShopFront
  readonly haengunShops?: ShopFront
  readonly hansolGarage?: ShopFront
  readonly evergreenMarket?: ShopFront
  readonly evergreenAudrey?: ShopFront
  readonly basementMens?: ShopFront
  readonly solbatSix?: ShopFront
  readonly solCity?: ShopFront
  readonly exitSixCorner?: ShopFront
  readonly shopsWithTerrainOpenings: ShopFront[]=[]
  readonly gateEast?: ShopFront
  readonly gateNorth?: ShopFront
  private readonly minerva?: ShopFront
  private readonly bukgyeong?: ShopFront
  private readonly namjeong?: ShopFront
  private readonly rawHeights: number[]
  private readonly meshHeights: Float32Array
  private readonly width: number
  private readonly height: number
  private readonly dx: number
  private readonly dz: number
  private readonly roadGrid = new Grid<RoadSegment>(48)
  private readonly buildingGrid = new Grid<BuildingObstacle>(36)
  private readonly shops: ShopFront[] = []
  private readonly elevatedGrid = new Grid<RoadSegment>(48)
  private readonly waterGrid = new Grid<Polygon>(125)
  private readonly water: Polygon[] = []

  readonly footFlights = new Map<Road,FootFlight[]>()
  readonly footMaterials = new Map<Road,string>()
  private readonly footGrid = new Grid<FootFlight>(12)

  constructor(readonly data: WorldData) {
    this.hasSamho=data.id==='nakseongdae' && data.buildings.some(building=>building[4]===samhoBuilding)
    if (data.id==='nakseongdae') {
      const buildings=data.buildings.map((building):Building=>{
        const [,,...details]=building
        if (building[4]===naksFuelOffice.name) return [naksFuelOffice.height,naksFuelOffice.floors,...details]
        const [height,floors,style,quality,name,shape,...roof]=building
        if (!name && polygonContains(shape,...hyeongjeLocation)) {
          return [height,floors,style,quality,hyeongjeBuilding,shape,...roof]
        }
        if (!name && polygonContains(shape,...daehoLocation)) {
          return [height,floors,style,quality,daehoBuilding,shape,...roof]
        }
        if (!name && polygonContains(shape,...tugariLocation)) {
          return [12.7,4,style,quality,tugariBuilding,shape,...roof]
        }
        if (!name && polygonContains(shape,...samilLocation)) {
          return [16,5,style,quality,samilBuilding,shape,...roof]
        }
        if (!name && polygonContains(shape,...wowLocation)) {
          return [13.15,4,style,quality,wowBuilding,shape,0,'registered-ridge',wowRoofRise,28.8]
        }
        if (!name && polygonContains(shape,...gopchangLocation)) {
          return [9.60,3,style,quality,gopchangBuilding,shape,...roof]
        }
        if (!name && polygonContains(shape,...bongcheon580Location)) {
          return [13.35,4,style,quality,bongcheon580,shape,...roof]
        }
        if (!name && polygonContains(shape,...bongcheon582Location)) {
          return [13.1,4,style,quality,bongcheon582,shape,...roof]
        }
        if (!name && polygonContains(shape,...bongcheon584Location)) {
          return [12.35,4,style,quality,bongcheon584,shape,...roof]
        }
        if (!name && polygonContains(shape,...bongcheon601Location)) {
          return [height,floors,style,quality,bongcheon601,shape,...roof]
        }
        if (!name && polygonContains(shape,...bongcheon599Location)) {
          return [13.4,4,style,quality,bongcheon599,shape,...roof]
        }
        if (!name && polygonContains(shape,...bongcheon597Location)) {
          return [13.48,4,style,quality,bongcheon597,shape,...roof]
        }
        return building
      }).flatMap<Building>(building=>{
        const [,,style,quality,name]=building
        return name===dongaTown ? dongaVolumes.map<Building>(volume=>
          [volume.high,volume.floors,style,quality,volume.name,[[...volume.ring]],volume.low]) : [building]
      })
      this.data={...data,buildings,points:bongcheon244TreePoints(data.points),
        markings:nakseongdaeGilCrossingMarkings(bongcheon244Markings(data.markings,data.points))}
    }
    if (data.id==='korea-university') {
      const surveyed=[jeongBuilding,bohemianBuilding,sobaBuilding,...politicalLaneBuildings,...politicalGateShopBuildings,hongppaoBuilding,arttiBuilding,mihakBuilding,bukaksan2914Building,sevenSeongbukBuilding,nakwonBuilding,homeNBuilding,jungang13Building,...jongamVillaBuildings,wonhwaBuilding,yuseungBuilding,kbJongamBuilding,allermanBuilding,jongam39Building,kamtBuilding,youthBuilding,jongam45Building,jongam45AnnexBuilding,tStationBuilding,rearSixBuilding,juniperBuilding,goryeodae101Building,goryeodae103Building]
      const names=new Set(surveyed.map(building=>building[4]))
      const mapped=scienceFallbacks(data.buildings).filter(building=>!oldGaeunsaBlock(building)&&!oldTemple(building) && !campusNonSurfaceBuilding(building[4],building[5][0]) && !names.has(building[4]) && !oldBohemianRoof(building) && !oldSobaRoof(building) && !elimRoof(building) && !isHongppaoRoofFootprint(building) && !isArttiRoofFootprint(building) && !isMihakRoofFootprint(building) && !isBukaksan2914RoofFootprint(building) && !isSevenSeongbukRoofFootprint(building) && !isNakwonRoofFootprint(building) && !isHomeNRoof(building) && !isJungang13Roof(building) && !isJongamVillaRoof(building) && !isWonhwaRoof(building) && !isTStationRoof(building)).map(trimYard).map(nameGodaeDining).map((building):Building=>{
        const [,floors,style,quality,name,footprint,...roof]=building
        if(name==='화정체육관')return [14.1,floors,style,quality,name,footprint,...roof]
        if(name===gaeunsaAdanaAddress)return [18.02,6,style,quality,name,footprint,...roof]
        // The estimated outline left under one metre between the CU stairs and
        // the west wing. Reserve the vehicle lane visible in the September view.
        if(name===frontierDorm){
          const ring=footprint[0].slice()
          for(let i=0;i<ring.length;i+=2){
            if(ring[i]< -600 && ring[i+1]< -160)ring[i+1]+=4.4
          }
          return [building[0],floors,style,quality,name,[ring],...roof]
        }
        if(name==='고려대학교 인권센터') return [6.51,floors,style,quality,exchangeName,footprint,...roof]
        if(name==='창고' && footprint[0][0]===printWorksFootprintStart[0] && footprint[0][1]===printWorksFootprintStart[1])
          return [6.02,floors,style,quality,printWorksName,footprint,...roof]
        return building
      })
      const markings=data.markings
      // The 81-4 spur runs from Anam-ro into the junction. Preserve the
      // imported road indices and leave the other Anam-ro carriageways alone.
      data={...data,roads:data.roads.map((road):Road=>{
        const [kind,width,,,,name,r]=road
        if(kind===4&&name==='안암로'&&r[0]===-474&&r[1]===700.5&&r.at(-2)===-506.7&&r.at(-1)===677.8)
          return [kind,width,1,0,1,name,r]
        return templeLane(hillRoad(road))
      })}
      // Surveyed crossing replacements refer to indices before the tree swap.
      const replaced=new Set(markings?.replacedPoints)
      const replacedPoints:number[]=[]
      let removed=0
      const retained=data.points.filter((p,i)=>{
        if(oldTree24(p)){removed++;return false}
        if(replaced.has(i))replacedPoints.push(i-removed)
        return true
      })
      this.data={...data,buildings:[...mapped.filter(b=>!oldGateRoof(b)),...surveyed,...gateRowBuildings],points:[...retained.map(hillPointFeature).map(alignExitTwo).map(p=>southWalkTree(sealTree(southTree(laneStreetPoint(alignExitThree(trees87(tree27(tree25(tree9(p)))))))))),...soupTrees,...westTrees,...boundaryTrees,yardTree,...hillTrees,...gardenTrees,...roadside162,...avenueTrees(data.points)],
        markings:markings && {
          ...markings,replacedPoints,lines:[...markings.lines.filter(line=>!oldHillLine(line) && !isBukaksan29OldCurb(line) && !isGaeunsanOldLine(line)).flatMap(trimBukaksan31Curb),...gaeunsanLines,...sungryeLines],
          crossings:[...markings.crossings.map(hillCrossing).map(surveyedGaeunsanCrossing).map(jongam45Crossing),...bukaksan29Crosswalks,...bukaksan31Crosswalks],
          arrows:[...(markings.arrows ?? []),...gaeunsanArrows],
        }}
    }
    const [xmin, zmin, xmax, zmax] = data.bounds
    this.width = data.terrain[0]
    this.height = data.terrain[1]
    this.dx = (xmax - xmin) / (this.width - 1)
    this.dz = (zmax - zmin) / (this.height - 1)

    const expresswayDecks=data.id==='korea-university' ? data.roads.filter(road=>road[5]===kuExpresswayName && road[3]>0) : []
    this.rawHeights = data.terrain[2].map((height,i)=>{
      const x=xmin+i%this.width*this.dx,z=zmin+Math.floor(i/this.width)*this.dz
      const elevation=height*.1
      const adjusted=data.id==='nakseongdae' ? kkachiGround(x,z,elevation) :
        kuExpresswayTerrain(x,z,kuRoadTerrain(x,z,ridgeGrade(x,z,elevation)),expresswayDecks)
      return adjusted===elevation ? height : adjusted*10
    })

    const elevations: number[] = []
    for (const [kind, shape] of data.areas) {
      if (kind !== 0 || (data.id==='korea-university' && (isKuStreamArea(shape) || isInchonRockCatchment(shape)))) continue
      const bounds = boundsOf(shape[0])
      this.water.push(shape)
      this.waterGrid.add(bounds, shape)
      if ((bounds[2]-bounds[0])*(bounds[3]-bounds[1]) < 20000) continue
      for (let x = bounds[0] + 20; x < bounds[2]; x += 70) {
        for (let z = bounds[1] + 20; z < bounds[3]; z += 70) {
          if (polygonContains(shape, x, z)) elevations.push(this.rawHeight(x, z))
        }
      }
    }
    elevations.sort((a, b) => a - b)
    this.waterLevel = elevations[Math.floor(elevations.length*.28)] ?? 3
    this.meshHeights = Float32Array.from(this.rawHeights, (value, i) => {
      const x = xmin + (i % this.width) * this.dx
      const z = zmin + Math.floor(i / this.width) * this.dz
      if(data.id==='korea-university')for(const zone of scienceZones){
        const grade=zone.grade?.(x,z,(px,pz)=>this.rawHeight(px,pz))
        if(grade!==undefined)return grade
      }
      const elevation = value * .1
      return this.water.length && this.isMappedWater(x,z) ? Math.min(elevation,this.waterLevel - 1.15) : elevation
    })

    if(data.id==='nakseongdae') this.kkachiServiceRoad=data.roads.find(kkachiSouthService)
    this.schoolBridgeDeck=data.id==='nakseongdae'?schoolBridgeLevel((x,z)=>this.meshHeight(x,z)):0

    for (const [mappedHeight,,,,name,shape,elevation=0] of this.data.buildings) {
      if (data.id==='korea-university' && (name===piVilleName || (!name && isFutureBikeCourt(shape[0])))) continue
      const bounds = boundsOf(shape[0])
      const [left,near,right,far] = bounds
      const jongamShop=data.id==='korea-university' ? jongamShopBuilding(bounds) : undefined
      const dolchae=jongamShop==='dolchae'
      const height=dolchae ? dolchaeHeight : data.id==='korea-university' && jongamAlleyHome(name,bounds)==='red-brick' ? jongamRedBrickHeight : mappedHeight
      if(data.id==='korea-university' && name===humanitiesMapName){
        this.buildingGrid.add([left-1,near-1,right+1,far+1],{
          shape,elevation:0,bottom:28,top:humanitiesRoof,open:false,
        })
        continue
      }
      if(data.id==='korea-university' && name===tigerPlazaName){
        this.buildingGrid.add([left-1,near-1,right+1,far+1],{
          shape,elevation:0,bottom:tigerBase-3,top:tigerBase+tigerRoof,open:false,tigerPlaza:true,
        })
        continue
      }
      if(data.id==='korea-university' && name===sportsCenterName){
        this.buildingGrid.add([left-1,near-1,right+1,far+1],{
          shape,elevation:0,bottom:sportsCenter.base,top:sportsCenter.roof,open:false,sportsCenter:true,
        })
        continue
      }
      if(data.id==='korea-university' && !name && isEducationNewBridge(shape[0])){
        this.buildingGrid.add([left-1,near-1,right+1,far+1],{
          shape,elevation:0,bottom:educationNewBridgeBottom,top:educationNewBridgeRoof+1.09,open:false,
        })
        continue
      }
      if (data.id==='korea-university' && name===kuHaesongLibrary) {
        const entry=haesongDatum((x,z)=>this.meshHeight(x,z))
        const bounds:[number,number,number,number]=[left-1,near-1,right+1,far+1]
        this.buildingGrid.add(bounds,{shape,elevation:haesong.soffit,bottom:entry+haesong.soffit,top:entry+haesong.eaves,open:false})
        this.buildingGrid.add(bounds,{shape:haesongLowerShape,elevation:0,bottom:entry-haesong.courtDrop-.3,
          top:entry+haesong.soffit,open:false,haesongLobby:true})
        continue
      }
      const basePoint:[number,number]=name===dongaTown || isDongaUpper(name) ? [...dongaBasePosition] : [(left+right)*.5,(near+far)*.5]
      const base = anamShopBase(name,this.rawHeight(...basePoint)-.24-(name===hansolBuilding?hansolGroundDrop:0),(x,z)=>this.rawHeight(x,z))
      const achimBase=name===jungang13Name ? achimEntryFloor((x,z)=>this.meshHeight(x,z)) : undefined
      if(achimBase!==undefined) this.achimBase=achimBase
      const isGate = data.id==='nakseongdae' && name===gateBuilding
      const shop = data.id==='nakseongdae' ? shopFront(name,shape[0],base,isGate ? gateEastPlan : undefined) : (name===politicalCuName ? politicalCuFront((x,z)=>this.meshHeight(x,z)) : name===politicalBankName ? politicalBankFront((x,z)=>this.meshHeight(x,z)) : name===goryeodae101Name ? goryeodae101Front((x,z)=>this.meshHeight(x,z)) : undefined) ?? politicalGateShopFront(name,(x,z)=>this.meshHeight(x,z)) ?? studentUnionInteriorFront(name,base) ?? kuLawCafeFront(name) ?? kuJongamCoffeeFront(name) ?? (name===bukaksan2914Address ? bukaksan2914Front() : undefined) ?? (name===mihakAddress ? mihakFoyerFront() : undefined) ?? (name===godaeDiningAddress ? godaeDiningShop() : undefined) ?? (name===arttiAddress ? arttiShop() : undefined) ?? (name===nakwonAddress ? tljFront() : undefined) ?? (name===jungang13Name ? muaFront((x,z)=>this.meshHeight(x,z)) : undefined) ?? (name===wonhwaName ? kmartFront((x,z)=>this.meshHeight(x,z)) : undefined) ?? (name===youthName ? youthFront((x,z)=>this.meshHeight(x,z)) : undefined) ?? (name===tStationName ? tStationFront(this.surveyMeshHeight) : undefined) ?? (name===allermanAddress ? allermanFront((x,z)=>this.meshHeight(x,z)) : undefined) ?? (name===yuseungName ? hansauFront((x,z)=>this.meshHeight(x,z)) : undefined) ?? (name===hongppaoAddress ? hongppaoShop() : undefined) ?? (dolchae ? dolchaeGsFront() : undefined) ?? jongamCornerStore([left,near,right,far])?.front ?? (isGosanjaShops(left,near,right,far) ? gosanjaShopsFront() : undefined) ?? gateRowShop(name) ?? anamShopFront(name,shape[0],base)
      const rearShop = isGate ? shopFront(name,shape[0],base,gateNorthPlan) :
        name===evergreenBuilding ? shopFront(name,shape[0],base,evergreenAudreyPlan) : undefined
      if (shop) {
        this.shops.push(shop)
        if (name===donglimBuilding) this.donglimLensme=shop
        if (name===hyeongjeBuilding) this.hyeongjeFront=shop
        if (name===daehoBuilding) this.burnettFront=shop
        if (name===tugariBuilding) this.tugariFront=shop
        if (name===samilBuilding) this.samilFront=shop
        if (name===wowBuilding) this.wowFront=shop
        if (name===gopchangBuilding) this.gopchangFront=shop
        if (name===dongaTown) this.dongaFront=shop
        if (name===bongcheon580) this.bongcheon580Front=shop
        if (name===bongcheon582) this.bongcheon582Front=shop
        if (name===bongcheon584) this.bongcheon584Front=shop
        if (name===bongcheon601) this.bongcheon601Front=shop
        if (name===bongcheon599) this.bongcheon599Front=shop
        if (name===bongcheon597) this.bongcheon597Front=shop
      }
      if (rearShop) this.shops.push(rearShop)
      if (isGate) {
        this.gateEast=shop
        this.gateNorth=rearShop
      }
      if (name === exitSixCornerBuilding) this.exitSixCorner = shop
      if(shop && (data.id==='korea-university' || name===spaghettiStoryBuilding || name===ahnmillBuilding || name===solbatWestBuilding || name===saeinBuilding || name===donghaeBuilding || name===kikoBuilding || name===sadangGarageBuilding)) this.shopsWithTerrainOpenings.push(shop)
      if (name === evergreenBuilding) {
        this.evergreenMarket=shop
        this.evergreenAudrey=rearShop
      }
      if (name === haengunBuilding) this.haengunShops=shop
      if (name === hansolBuilding) this.hansolGarage=shop
      if (name === paichichiBuilding) this.basementMens = shop
      if (name === solbatSixBuilding) this.solbatSix = shop
      if (name === solCityBuilding) this.solCity = shop
      if (name === cheongdongBuilding) this.cheongdong = shop
      if (name === minervaBuilding) this.minerva = shop
      if (name === cheeseBuilding) this.bukgyeong = shop
      if (name === phoBuilding) this.namjeong = shop
      const memorialPorch=data.id==='korea-university' && name===kuMemorialHallName
      if(data.id==='korea-university' && name===inchonHallName) {
        const floor=inchonFloor((x,z)=>this.meshHeight(x,z))
        this.buildingGrid.add([left-1,near-1,right+1,far+1],{
          shape,elevation:0,bottom:floor-5,top:floor+inchonTowerTop,open:false,inchonHall:true,
        })
        continue
      }
      const unchou=data.id==='korea-university' && name===unchouName
      const goryeodae103=data.id==='korea-university' && name===goryeodae103Name
      const politicsHall=data.id==='korea-university' && name===kuPoliticsHallName
      const lyceum=data.id==='korea-university' && name==='라이시움'
      const frontier=data.id==='korea-university' && name===frontierDorm
      const roofDatum=memorialPorch ? kuMemorialFloor((x,z)=>this.meshHeight(x,z)) : base
      this.buildingGrid.add([left-1,near-1,right+1,far+1],{
        shape, elevation, politicsHall, frontier, cjPassage:data.id==='korea-university' && name===cjName,
        bottom:name===gaeunsaShabuAddress ? base-1.55 : name===gaeunsaAdanaAddress ? base-3.4 : shop===wonyoung ? wonyoung.base-3.65 : shop?.plan.basement ? shop.base+shop.plan.basement.bottom-.2 : frontier ? base-12 : data.id==='korea-university' && (name===politicalFlowerName || name===printHouseName || name===jeongName || name===bohemianName || name===sobaName) ? base-3.6 : politicsHall ? base-5 : lyceum ? lyceumPorch.floor-1.54 : goryeodae103 ? fromzeroFloor((x,z)=>this.meshHeight(x,z))-.36 :
          achimBase===undefined ? (unchou ? unchouEntrance.floor-.37 : base+elevation) : achimBase+achimLowerY-.29, top:roofDatum+height,
        goryeodae103,
        shop, rearShop, memorialPorch, achimBase,
        dolchaeIi:jongamShop==='pacem',
        sevenSeongbuk:data.id==='korea-university' && name===sevenSeongbukAddress,
        jeongHouse:data.id==='korea-university' && name===jeongName,
        bohemianHouse:data.id==='korea-university' && name===bohemianName,
        sobaHouse:data.id==='korea-university' && name===sobaName,
        printHouse:data.id==='korea-university' && name===printHouseName,
        darlingHouse:data.id==='korea-university' && name===darlingName,
        rearSix:data.id==='korea-university' && name===rearSixName,
        juniper:data.id==='korea-university' && name===juniperName,
        mammothHouse:data.id==='korea-university' && name===mammothBuilding,
        marniHouse:data.id==='korea-university' && name===marniBuilding,
        mediaEntry:data.id==='korea-university' && name===kuMediaHallName,
        woodangLobby:data.id==='korea-university' && name==='우당교양관',
        hanaPlaza:data.id==='korea-university' && name===hanaPlazaName,
        sudangHall:data.id==='korea-university' && name===sudangName,
        graduateLibrary:data.id==='korea-university' && name===graduateLibraryName,
        alumniHall:data.id==='korea-university' && name===kuAlumniHall,
        centralLibrary:data.id==='korea-university' && name===kuCentralLibrary,
        kbJongam:data.id==='korea-university' && name===kbJongamName,
        oldLaw:data.id==='korea-university' && name===kuOldLawName,
        unchou,
        educationNew:data.id==='korea-university' && name===educationNewName,
        educationMain:data.id==='korea-university' && name===educationMainName,
        languageCenter:data.id==='korea-university' && name==='한국어교육관',
        asiatic:data.id==='korea-university' && name===asiaticName,
        centennial:data.id==='korea-university' && name===centennialName,
        futureHall:data.id==='korea-university' && name===kuFutureHallName,
        lyceum,
        hyundaiWing:data.id==='korea-university' && name==='현대자동차경영관',
        businessMain:data.id==='korea-university' && name==='경영본관',
        poscoWest:data.id==='korea-university' && name==='LG-POSCO경영관',
        open:name===naksCanopyName, whiteCubeParking:name===whiteCubeName,kuJongam:data.id==='korea-university' && name===kuJongamCoffee,
      })
    }
    if(data.id==='korea-university' && data.roadSources){
      for(const [i,road] of data.roads.entries()){
        const source=data.roadSources[i]
        if(road[0]!==6 || !source)continue
        const [id,tags]=source
        if(tags.surface)this.footMaterials.set(road,tags.surface)
        if(tags.highway==='steps'&&replacedScienceDeck(road,(x,z)=>this.meshHeight(x,z)))continue
        const flights=stairFlights(road,id,tags,(x,z)=>this.meshHeight(x,z))
        if(!flights.length)continue
        this.footFlights.set(road,flights)
        for(const f of flights){
          const [x,z,u,v]=f.bounds
          this.footGrid.add([x-2,z-2,u+2,v+2],f)
        }
      }
    }
    const paintedRanges = new Map(data.markings?.paintedRanges)
    const roadEdges = new Map(data.markings?.roadEdges.map(([i,left,right]) => [i,[left,right] as const]))
    for (const [i,road] of data.roads.entries()) {
      if(data.id==='korea-university'&&replacedScienceDeck(road,(x,z)=>this.meshHeight(x,z)))continue
      const visible=data.id==='korea-university'?scienceRoad(road):road
      if(visible)this.buildRoad(visible,paintedRanges.get(i) ?? [],roadEdges.get(i))
    }
    if(data.id==='korea-university')this.buildRoad(detour,[])
  }

  get cells() {
    return { columns: this.width - 1, rows: this.height - 1, dx: this.dx, dz: this.dz }
  }

  elevationAtVertex(column: number, row: number) {
    return this.meshHeights[row * this.width + column]
  }

  private heightFrom(x: number, z: number, values: ArrayLike<number>, scale: number) {
    const [xmin, zmin] = this.data.bounds
    const tx = limit((x - xmin) / this.dx, 0, this.width - 1)
    const tz = limit((z - zmin) / this.dz, 0, this.height - 1)
    const col = Math.min(this.width - 2, Math.floor(tx))
    const row = Math.min(this.height - 2, Math.floor(tz))
    const f = tx - col, g = tz - row
    const i = row * this.width + col
    const a = values[i], b = values[i+1], c = values[i+this.width], d = values[i+this.width+1]
    return (f+g <= 1 ? a+(b-a)*f+(c-a)*g : d+(c-d)*(1-f)+(b-d)*(1-g))*scale
  }

  rawHeight(x: number, z: number) {
    return this.heightFrom(x,z,this.rawHeights,.1)
  }

  private readonly surveyMeshHeight=(x:number,z:number)=>this.heightFrom(x,z,this.meshHeights,1)

  private readonly riverDatum=(x:number,z:number)=>this.rawHeight(x,z)

  meshHeight(x: number, z: number) {
    if (this.data.id==='korea-university') {
      const height=gymGrade(x,z,this.surveyMeshHeight) ?? yardGrade(x,z,this.surveyMeshHeight) ?? fountainGrade(x,z,this.surveyMeshHeight) ?? lawnGrade(x,z,this.surveyMeshHeight) ?? driveGrade(x,z,this.surveyMeshHeight) ?? kuStreamTerrainHeight(x,z,this.riverDatum) ?? cjUpperRoadTerrain(x,z,this.surveyMeshHeight) ?? bugaksanWallTerrain(x,z,this.surveyMeshHeight)
      if (height!==undefined) return height
    }
    return this.kkachiServiceRoad ? kkachiServiceTerrace(this.kkachiServiceRoad,x,z,this.surveyMeshHeight) : this.surveyMeshHeight(x,z)
  }

  isWater(x: number, z: number) {
    if (this.data.id==='korea-university') {
      const level=kuStreamWaterLevel(x,z)
      if (level!==undefined && this.meshHeight(x,z)<level) return true
    }
    return this.isMappedWater(x,z)
  }

  private isMappedWater(x:number,z:number) {
    const polygons = this.waterGrid.at(x, z)
    if (!polygons) return false
    for (const polygon of polygons) {
      if (polygonContains(polygon, x, z)) return true
    }
    return false
  }

  private fixtureBlocks(x: number,z: number,drive=false) {
    if (this.data.id==='korea-university' && wisteriaBlocks(x,z)) return true
    if (this.data.id==='korea-university' && plazaCornerBlocks(x,z)) return true
    if (this.data.id === 'korea-university' && (studentUnionForecourtBlocks(x,z) || studentUnionSidePiersBlock(x,z) || woodangPlantingBlocks(x,z) || inchonPlanterBlocks(x,z,0) || inchonBasinBlocks(x,z,0) || kuMemorialFixturesBlock(x,z) || dakjangBlocks(x,z))) return true
    if (this.data.id==='korea-university') return kuMonumentBlocks(x,z,0,this.meshHeight(x,z),1.8,(a,b)=>this.meshHeight(a,b)) || tigerBlocks(x,z,0,this.meshHeight(x,z),1.8,(a,b)=>this.meshHeight(a,b)) || kuAnamRoBoundaryBlocks(x,z) || anamUtilityBlocks(x,z) ||
      mainHallTowerBlocks(x,z,0) || westHallPorchBlocks(x,z,0) || kuRearUtilityBlocks(x,z) || kuAnamExit2Blocks(x,z) || kuAnamMedianBlocks(x,z) || cafeJFixtureBlocks(x,z) || kuExitOneApproachBlocks(x,z,0) || gateBlocks(x,z,0) || poscoWestBikeBlocks(x,z,0)
    if(this.wowFront && x>-174 && x<-143 && z>31 && z<84 && yeokgilFixtureBlocks(x,z)) return true
    if(this.hasSamho && x>-179 && x<-154 && z>55 && z<86 && samhoFixtureBlocks(x,z)) return true
    if(this.dongaFront && x<-160 && x>-225 && z<25 && z>-12 && dongaPoleBlocks(x,z)) return true
    if (this.bongcheon582Front && bongcheon582RailBlocks(x,z)) return true
    return this.data.id==='nakseongdae' && ((Math.abs(x-naksStreetLift.x)<3 && insideLift(naksStreetLift,x,z)) ||
      civicObstacle(x,z) || inheonObstacle(x,z) || naksStationObstacle(x,z,drive) || bikeStationObstacle(x,z) || bongcheon244Obstacle(x,z))
  }

  flightRoof(x:number,z:number,from:number) {
    let roof=from
    for(const {shape,top} of this.buildingGrid.at(x,z) ?? []){
      if(top>roof && polygonContains(shape,x,z))roof=top
    }
    return roof
  }

  walkable(x: number, z: number) {
    if (this.isWater(x,z) || this.fixtureBlocks(x,z)) return false
    const buildings = this.buildingGrid.at(x, z)
    return !buildings?.some(({shape,elevation}) => elevation<2.1 && polygonContains(shape,x,z))
  }

  kkachiSouthPavement(x:number,z:number) {
    return this.data.id==='nakseongdae' && x>=440 && x<=750 && z>=164 && z<=224 &&
      (this.roadGrid.at(x,z)?.some(segment=>kkachiServiceCleared(segment,x,z)) ?? false)
  }

  private bridgeDeckHeight(x:number,z:number) {
    const [[ax,az],[bx,bz]]=kkachiBridgeEnds
    const dx=bx-ax,dz=bz-az
    const t=limit(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz),0,1)
    const a=this.rawHeight(ax,az),b=this.rawHeight(bx,bz)
    return a+(b-a)*t-kkachiBridgeSoffit
  }

  hitsBuilding(x: number, z: number, ground: number, radius: number, headroom: number) {
    if (this.data.id==='korea-university') {
      if(x>=worksMinX&&x<=worksMaxX&&z>=worksMinZ&&z<=worksMaxZ&&ringContains(worksRing,x,z))return true
      if(boardBlocks(this,x,z,ground,radius,headroom))return true
      if(scienceZones.some(zone=>zone.blocks?.(x,z,ground,radius,headroom)))return true
      if(blocks25(x,z,ground,radius)||dining27Blocks(x,z,ground,radius)||garden27Blocks(x,z,ground,radius)||hillFixtures(x,z,ground,radius))return true
      if(flowerBlocks(x,z,ground,radius)||teaOutside(x,z,ground,radius))return true
      if(infillObstruction(x,z,radius))return true
      if(outside85(x,z,radius)||outside87(x,z,radius)||outsideKong(x,z,radius)||outside86(x,z,radius)||outsideTerrace(x,z,radius)||outside81(x,z,radius)||outside83(x,z,radius)||ramp49Blocks(x,z,ground,radius)||pavingBlocks(x,z,radius,ground)||outsideButcher(x,z,radius)||outsideSalmon(x,z,radius)||outside50(x,z,radius)||outside49(x,z,radius)||outsideWoon(x,z,radius)||outside39(x,z,radius)||outsideDoll(x,z,radius)||outsideOct(x,z,radius)||outsideHot(x,z,radius)||outsideCurry(x,z,radius)||pochaOutside(x,z,radius)||pubOutside(x,z,radius)||outside20(x,z,radius)||outside24(x,z,radius)||indiyaOutside(x,z,radius)||palosOutside(x,z,radius)||outside9(x,z,radius)||outside11(x,z,radius)||outside15(x,z,radius)||outside17(x,z,radius)||outside1(x,z,radius)||outside5(x,z,radius)||outside7(x,z,radius)||outside8(x,z,radius)||outside6(x,z,radius)||outside23(x,z,radius)||outside25(x,z,radius)||outside27(x,z,radius)||outside31(x,z,radius)||outside35(x,z,radius)||outside37(x,z,radius)||outsideIsaac(x,z,radius)||outside45(x,z,radius)||outside47(x,z,radius)||outside51(x,z,radius)||monthOutside(x,z,radius)||langBoardHits(x,z,radius)||junctionPostBlocks(x,z,radius)||coffeeObstruction(x,z,radius)||exitBlocks(x,z,radius)||centerRails(x,z,radius))return true
      if(worksBlocks(x,z,radius)||shabuBlocks(x,z,radius)||sangunBlocks(x,z,radius))return true
      if(gardenBlocks(x,z,radius,ground,headroom))return true
      if(ridgeBlocks(x,z,radius)||gymEntryBlocks(x,z,radius)||hyeinBlocks(x,z,radius)||suiteBlocks(x,z,radius)||stopBlocks(x,z,radius)||hillBlocks(x,z,radius) || display56Blocks(x,z,radius) || sehanDisplayBlocks(x,z,radius))return true
      if(templeBlocks(x,z,radius,ground+headroom))return true
      if(frontierBlocks(x,z,radius) || cuBlocks(x,z,radius))return true
      if(bannerWalkBlocks(x,z,ground,radius,headroom))return true
      if(internationalBlocks(x,z,radius,ground))return true
      if(humanitiesBlocks(x,z,radius,ground,this.surveyMeshHeight))return true
      if(tigerPlazaBlocks(x,z,ground,radius))return true
      if(chunjaRailBlocks(x,z,radius) && ground<this.rawHeight(-466.4,596.1)+4.4)return true
      const step=chunjaSideHeight(x,z)
      if(step!==undefined && ground<this.rawHeight(-466.4,596.1)-.14+step-.24)return true
    }
    if (this.data.id === 'korea-university' && jongamShopWallBlocks(x,z,ground,radius,this.surveyMeshHeight)) return true
    if (this.data.id === 'korea-university' && dolchaeCoolersBlock(x,z,ground,radius)) return true
    if (this.data.id === 'korea-university' && jongamJunctionBlocks(x,z,ground,radius,this.surveyMeshHeight)) return true
    if (this.data.id === 'korea-university' && jongamAlleyWallBlocks(x,z,ground,radius,this.surveyMeshHeight)) return true
    if (this.data.id === 'korea-university' && bukaksanDescentBlocks(x,z,ground,radius,this.surveyMeshHeight)) return true
    if (this.data.id === 'korea-university' && (studentUnionForecourtBlocks(x,z,radius) || (studentUnionSidePiersBlock(x,z,radius) && ground<this.meshHeight(x,z)+13) || woodangPlantingBlocks(x,z,radius) || kuLawGateFixturesBlock(x,z,ground,radius,(px,pz)=>this.meshHeight(px,pz)) || kuMemorialFixturesBlock(x,z,radius) || (ground<this.meshHeight(x,z)+3.2 && dakjangBlocks(x,z,radius)))) return true
    if (this.data.id === 'korea-university') {
      if (x> -80-radius && x< -61+radius && z> -129-radius && z< -111+radius &&
          businessBridgeBlocks(...campusLocal(x,z),ground,radius,headroom)) return true
      if (woodangFrontBlocks(x,z,radius,ground,this.surveyMeshHeight))return true
      if(ground>30 && ground<37){
        const [u,v]=campusLocal(x,z)
        if(passageEdgeBlocks(u,v,radius) || courtObstruction(u,v,radius))return true
      }
      if (x> -123 && x< -65 && z>63 && z<132 && driveBlocks(x,z,ground-this.meshHeight(x,z),radius)) return true
      if(ground>23 && ground<32 && plazaGardenBlocks(...campusLocal(x,z),radius)){
        const delta=ground-this.meshHeight(x,z)
        if(delta>-.4 && delta<1)return true
      }
      if (eastVergeBlocks(x,z,ground,radius,this.surveyMeshHeight)) return true
      if (x>-151-radius && x<-99+radius && z>141-radius && z<190+radius &&
          campusGateBlocks(...campusLocal(x,z),radius) && ground<this.meshHeight(x,z)+7.05) return true
      if (gateBankBlocks(x,z,radius) && ground<this.meshHeight(x,z)+2.32) return true
      if (gatePostBlocks(x,z,ground,radius,this.surveyMeshHeight)) return true
      if (gateIslandBlocks(x,z,radius) && ground<this.meshHeight(x,z)+1.03) return true
      if (studentUnionForecourtBlocks(x,z,radius) || (studentUnionSidePiersBlock(x,z,radius) && ground<this.meshHeight(x,z)+13) || woodangPlantingBlocks(x,z,radius) || (ground<this.meshHeight(x,z)+5 && inchonPlanterBlocks(x,z,radius)) || (ground<this.meshHeight(x,z)+2.1 && inchonBasinBlocks(x,z,radius)) || kuMemorialFixturesBlock(x,z,radius) || (ground<this.meshHeight(x,z)+3.2 && dakjangBlocks(x,z,radius))) return true
      if (lawnCheekBlocks(x,z,radius) && Math.abs(ground-this.meshHeight(x,z))<.85) return true
      if (ground<this.meshHeight(x,z)+20.65 && mainHallTowerBlocks(x,z,radius)) return true
      if (ground < this.meshHeight(x,z)+2.7 && (westHallPorchBlocks(x,z,radius) || kuRearUtilityBlocks(x,z,radius) ||
          kuAnamExit2Blocks(x,z,radius) || kuAnamMedianBlocks(x,z,radius))) return true
      if (jongamBridgeRailsBlock(x,z,ground,radius,headroom)) return true
      const terrain = (px:number,pz:number)=>this.meshHeight(px,pz)
      if (libraryInteriorBlocks(x,z,ground,radius,terrain)) return true
      if ((libraryEntryApproachBlocks(x,z,radius) && ground<terrain(x,z)+1.8) || libraryEntryTowerBlocks(x,z,ground,radius,headroom,terrain) || libraryWestFixturesBlock(x,z,ground,radius,terrain) || asiaticFixturesBlock(x,z,ground,radius,terrain)) return true
      if (alphaBlocks(x,z,ground,radius,terrain) || rearSixBlocks(x,z,ground,radius,terrain) || politicalSalonBlocks(x,z,ground,radius,terrain)) return true
      if (rearHallApproachBlocks(x,z,ground,radius,terrain)) return true
      const flights=this.footGrid.at(x,z)
      if(flights)for(const f of flights){
        if(!f.rails.length)continue
        const {t,u}=f.local(x,z)
        if(t>=-radius/f.length && t<=1+radius/f.length && ground<f.height(t)+1 &&
          ground+headroom>f.height(t) && f.rails.some(rail=>Math.abs(rail-u)<radius+.035))return true
      }
      if (ground<terrain(x,z)+3 && (forestWallBlocks(x,z,radius)||forestFixturesBlock(x,z,radius)))return true
      if (squirrelStairBlocks(x,z,ground,radius,terrain)) return true
      if (mainServiceBlocks(x,z,ground,radius,terrain)) return true
      if (dongwonBlocks(x,z,ground,radius,terrain)) return true
      if (sudangObstacles(x,z,ground,radius,terrain)) return true
      if (inchonRockBlocks(x,z,radius,ground,terrain)) return true
      if (alumniFixtureBlocks(x,z,ground,radius,terrain) || crimsonDiningBlocks(x,z,ground,radius,terrain)) return true
      if (haesongCourtyardBlocks(x,z,ground,radius,terrain) || graduateLibraryMarkerBlocks(x,z,ground,radius,terrain) || jayuFixturesBlock(x,z,ground,radius,terrain)) return true
      if (kuExpresswayPierBlocks(this,x,z,ground,radius,headroom) || kuRiverParapetBlocks(this,x,z,ground,radius)) return true
      if (northStairBlocks(x,z,ground,radius,terrain)) return true
      if (southStairBlocks(x,z,ground,radius,terrain)) return true
      if (sunnyBlocks(x,z,ground,radius,terrain) || jeongBlocks(x,z,ground,radius,terrain) || bohemianBlocks(x,z,ground,radius,terrain) || sobaBlocks(x,z,ground,radius,terrain) || elimBlocks(x,z,ground,radius,terrain) || politicalTerraceBlocks(x,z,ground,radius,terrain) || politicalParkingBlocks(x,z,ground,radius,headroom,terrain) || laneFixtureBlocks(x,z,ground,radius,terrain,politicalGatePoint) || politicalGateBlocks(x,z,ground,radius,terrain) || politicalFlowerBucketsBlock(x,z,ground,radius,terrain) || politicalCuRailBlocks(x,z,ground,radius,terrain) || politicalCuAlleyBlocks(x,z,ground,radius,terrain) || politicalBankStopBlocks(x,z,ground,radius,terrain) || newLawStairRailBlocks(x,z,ground,radius,terrain)) return true
      if (piVilleBlocks(x,z,ground,radius,headroom,terrain)) return true
      if (hanaGsBlocks(x,z,ground,radius,headroom,terrain)) return true
      if (centennialExteriorBlocks(x,z,ground,radius,terrain)) return true
      if (plazaCornerBlocks(x,z,radius) && ground<terrain(x,z)+.81) return true
      if (x > -359-radius && x < -310+radius && z > 245-radius && z < 294+radius && wisteriaBlocks(x,z,radius,ground-terrain(x,z),headroom)) return true
      if (kuFutureFrontBlocks(x,z,ground,radius,headroom,terrain)) return true
      const stair=atriumFloor(x,z,ground)
      if(stair!==undefined) return headroom>2.75 || atriumFloor(x,z,ground,radius)===undefined
      const lounge=loungeFloorAt(x,z)
      if(lounge!==undefined && Math.abs(ground-lounge)<.3) return headroom>2.75 || !lyceumUpperContains(x,z,radius)
      if(Math.abs(ground-lyceumThird)<.3 && lyceumUpperContains(x,z)) {
        return headroom>2.75 || !lyceumUpperContains(x,z,radius)
      }
      if(businessCourtBlocks(x,z,ground,radius)) return true
      if (stationLinkBlocks(x,z,ground,headroom,radius) || (ground<28.43 && stationShellBlocks(x,z,radius))) return true
      if ((gateBlocks(x,z,radius) || poscoWestBikeBlocks(x,z,radius)) && ground<this.meshHeight(x,z)+1.32) return true
      if (kuExitOneApproachBlocks(x,z,radius) && ground<this.meshHeight(x,z)+2.5) return true
      if (hanaPlazaFixturesBlock(x,z,ground,radius,terrain)) return true
      if (mediaLobbyFixturesBlock(x,z,ground,radius,headroom,terrain)) return true
      if (piVilleBlocks(x,z,ground,radius,headroom,terrain)) return true
      if (kuMediaPorchFixturesBlock(x,z,ground,radius,terrain) || printStreetBlocks(x,z,radius,ground,headroom,terrain) || darlingStreetBlocks(x,z,ground,radius,headroom,terrain) || mammothFrontBlocks(x,z,ground,radius,headroom,terrain) || marniFrontBlocks(x,z,ground,radius,headroom,terrain)) return true
      if (kuLanguageBridgeRailBlocks(x,z,ground,radius,terrain) || kuLanguageStopBlocks(x,z,ground,radius,terrain) ||
          garageBlocks(x,z,ground,radius,terrain) || lawApproachBlocked(x,z,ground,radius,terrain) ||
          kuLawGuardRailBlocks(x,z,ground,radius,terrain) || kuLawCafeRailBlocks(x,z,ground,radius,terrain) ||
          kuMonumentBlocks(x,z,radius,ground,headroom,terrain) || tigerBlocks(x,z,radius,ground,headroom,terrain) ||
          kuOldLawRailBlocks(x,z,ground,radius,terrain) || oldLawExteriorBlocks(x,z,ground,radius,terrain) ||
          libraryBikeCourtBlocks(x,z,ground,radius,terrain) ||
          seyeongFenceBlocks(x,z,ground,radius,terrain) || bugaksanWallBlocks(x,z,ground,radius,terrain) ||
          educationMainFixtureBlocks(x,z,ground,radius) || educationNewFixtureBlocks(x,z,ground,radius) || unchouUpperFixtureBlocks(x,z,ground,radius) || unchouPorticoBlocks(x,z,ground,radius,terrain) || unchouRoadRailBlocks(x,z,ground,radius,terrain) || cjUtilityBlocks(x,z,ground,radius,terrain) || cjFrontageRailBlocks(x,z,ground,radius,terrain) || cjLobbyFixtureBlocks(x,z,ground,radius,terrain)) return true
    }
    if (this.data.id === 'korea-university' && kuCinemaRailBlocks(x,z,ground,radius,(px,pz)=>this.meshHeight(px,pz))) return true
    if (this.data.id === 'korea-university' && dormApproachBlocks(x,z,radius) && ground<this.meshHeight(x,z)+2.2) return true
    if (this.data.id === 'korea-university' && hwajeongDrivewayBlocks(x,z,ground,radius,(px,pz)=>this.meshHeight(px,pz))) return true
    const terrace=this.burnettFront && burnettTerraceBlocks(this.burnettFront,x,z,ground,radius)
    const tugariPost=this.tugariFront && Math.hypot(x-tugariTrafficPost[0],z-tugariTrafficPost[1])<radius+.103 &&
      ground<this.meshHeight(...tugariTrafficPost)+7.05
    if (terrace || tugariPost || this.data.id==='korea-university' && (anamUtilityBlocks(x,z,radius) && ground<this.meshHeight(x,z)+9.6 ||
      anamFiveWayBlocks(x,z,radius) && ground<this.meshHeight(x,z)+3)) return true
    if (this.data.id==='nakseongdae') {
      const terrain=(px:number,pz:number)=>this.meshHeight(px,pz)
      const pierTop=(px:number,pz:number)=>this.bridgeDeckHeight(px,pz)
      if (x>-28 && x<14 && z>-15 && z<11 && naks244MedianRailBlocks(x,z,radius) && ground<terrain(x,z)+.96) return true
      if(x>438 && x<752 && z>167 && z<224 &&
        this.roadGrid.at(x,z)?.some(segment=>kkachiServiceBarrierBlocks(segment,x,z,ground,radius,headroom,terrain))) return true
      if (kkachiWallBlocks(x,z,ground,radius,terrain,this.kkachiServiceRoad) || kkachiPierBlocks(x,z,ground,radius,pierTop) ||
        schoolBridgeBlocks(x,z,ground,radius,headroom,this.schoolBridgeDeck,terrain) ||
        sadangParkingBlocks(x,z,ground,radius,headroom,terrain)) return true
    }
    if(this.data.id==='nakseongdae' && x>834-radius && x<879+radius && z>133-radius && z<147+radius &&
      namhyeonCrossingBlocks(x,z,ground,radius,(px,pz)=>this.meshHeight(px,pz)))return true
    if(this.data.id==='nakseongdae' && x>820-radius && x<830+radius && z>113-radius && z<121+radius){
      const base=this.meshHeight(...engineeringStopPoint(engineeringScope.length*.5,engineeringScope.depth*.5))+.236
      if(engineeringStopBlocks(x,z,ground,radius,headroom,base))return true
    }
    if(this.data.id==='nakseongdae' && Math.hypot(x-artHighSchoolWestPole[0],z-artHighSchoolWestPole[1])<radius+.10 &&
      ground<this.meshHeight(...artHighSchoolWestPole)+2.29)return true
    if(this.data.id==='nakseongdae' && Math.abs(x-inheonStopCenter[0])<4+radius && Math.abs(z-inheonStopCenter[1])<3+radius){
      const base=this.meshHeight(...inheonStopCenter)+inheonStopLift
      if(inheonStopBlocks(x,z,ground,radius,headroom,base))return true
    }
    if (this.data.id==='nakseongdae' && x>913-radius && x<920+radius && z>119-radius && z<124.5+radius) {
      const base=this.meshHeight(...artistsShelterPoint(artistsShelterLength*.5,artistsShelterDepth*.5))+.247
      if (artistsShelterBlocks(x,z,ground,radius,headroom,base)) return true
    }
    if (this.data.id==='nakseongdae' && x>1215-radius&&x<1221+radius&&z>67-radius&&z<70+radius) {
      const base=this.meshHeight(...namhyeonStopCenter)+.249
      if (namhyeonStopBlocks(x,z,ground,radius,headroom,base)) return true
    }
    if (this.data.id==='korea-university' && sevenSeongbukFixturesBlock(x,z,ground,radius)) return true
    if (this.data.id==='korea-university' && kmartBlocks(x,z,ground,radius,(px,pz)=>this.meshHeight(px,pz))) return true
    if (this.data.id==='korea-university' && villaStreetObstruction(x,z,ground,radius,(px,pz)=>this.meshHeight(px,pz))) return true
    if (this.data.id==='korea-university' && x> -28-radius && x< -10+radius && z> -414-radius && z< -403+radius &&
      ground<this.meshHeight(x,z)+.83 && (circleTouchesPolygon(homeNPlanterShape,x,z,radius) || homeNRailsBlock(x,z,radius))) return true
    if (this.data.id==='korea-university' && Math.abs(x-sungryeStopAnchor[0])<12+radius && Math.abs(z-sungryeStopAnchor[1])<22+radius &&
      sungryeStopBlocks(x,z,ground,radius,headroom,this.meshHeight(...sungryeStopAnchor)+.19)) return true
    if (this.data.id==='korea-university' && sungryeApproachBlocks(x,z,ground,radius,(px,pz)=>this.meshHeight(px,pz))) return true
    if (this.data.id==='korea-university' && tStationBlocks(x,z,ground,radius,this.surveyMeshHeight)) return true
    if (this.data.id==='korea-university' && jongam45Blocks(x,z,ground,radius,this.surveyMeshHeight)) return true
    if (this.data.id==='korea-university' && youthAlleyFenceBlocks(x,z,ground,radius,(px,pz)=>this.meshHeight(px,pz))) return true
    if (this.data.id==='korea-university' && dongbukWorksiteBlocks(x,z,ground,radius,(px,pz)=>this.meshHeight(px,pz))) return true
    if (this.data.id==='korea-university' && jongam39FrontBlocks(x,z,ground,radius,(px,pz)=>this.meshHeight(px,pz))) return true
    if (this.data.id==='korea-university' && gaeunsanFixtureBlocks(x,z,ground,radius,(px,pz)=>this.meshHeight(px,pz))) return true
    if (this.data.id==='korea-university' && bukaksan31FixtureBlocks(x,z,ground,radius,(px,pz)=>this.meshHeight(px,pz))) return true
    if (this.data.id==='korea-university' && bukaksan29JunctionBlocks(x,z,ground,radius,(px,pz)=>this.meshHeight(px,pz))) return true
    if (this.data.id==='korea-university' && bukaksan2914FixturesBlock(x,z,ground,radius)) return true
    if (this.data.id==='korea-university' && mihakUtilityBlocks(x,z,ground,radius,(px,pz)=>this.meshHeight(px,pz))) return true
    if (this.data.id==='korea-university' && godaeAlleyWallBlocks(x,z,ground,radius)) return true
    if (this.data.id==='korea-university' && nakwonFixturesBlock(x,z,ground,radius,(px,pz)=>this.meshHeight(px,pz))) return true
    if (this.data.id==='korea-university' && arttiPlantersBlock(x,z,ground,radius)) return true
    if (this.data.id==='korea-university' && jongamCornerFixtureBlocks(x,z,radius) && ground<this.meshHeight(x,z)+1.6) return true
    if (this.cheongdong && hongKongObstacle(this.cheongdong,x,z,ground,radius,headroom)) return true
    if (this.namjeong && snackObstructs(this.namjeong,x,z,ground,radius,headroom)) return true
    return this.buildingGrid.at(x,z)?.some(({shape,bottom,top,open,frontier,cjPassage,shop,rearShop,whiteCubeParking,tigerPlaza,memorialPorch,mediaEntry,woodangLobby,kuJongam,dolchaeIi,sevenSeongbuk,achimBase,kbJongam,centralLibrary,hanaPlaza,jeongHouse,bohemianHouse,sobaHouse,printHouse,darlingHouse,rearSix,juniper,goryeodae103,mammothHouse,marniHouse,lyceum,hyundaiWing,businessMain,poscoWest,centennial,inchonHall,politicsHall,futureHall,haesongLobby,sudangHall,graduateLibrary,alumniHall,oldLaw,asiatic,languageCenter,unchou,educationNew,educationMain,sportsCenter}) =>
      !open && bottom<ground+headroom && top>ground+.08 && circleTouchesPolygon(shape,x,z,radius) &&
      !(cjPassage && cjOpening(x,z,radius,ground+headroom)) &&
      !(frontier && underFrontier(x,radius,ground+headroom)) &&
      !(inchonHall && inchonPorchAllows(x,z,radius,ground,headroom,bottom+5)) &&
      !(tigerPlaza && tigerPlazaAllows(x,z,ground,radius,headroom)) &&
      !(memorialPorch && ground+headroom<top-4 && kuMemorialPorchAllows(x,z,radius)) &&
      !(hanaPlaza && (hanaPlazaAllows(x,z,ground,radius,headroom,(px,pz)=>this.meshHeight(px,pz)) ||
        hanaGsAllows(x,z,ground,radius,headroom,(px,pz)=>this.meshHeight(px,pz)))) &&
      !((mediaEntry || woodangLobby) && mediaLobbyAllows(x,z,ground,radius,headroom,(px,pz)=>this.meshHeight(px,pz))) &&
      !(marniHouse && marniPrintPassage(x,z,ground,radius,headroom,(px,pz)=>this.meshHeight(px,pz))) &&
      !(rearSix && rearSixAllows(x,z,ground,radius,headroom,(px,pz)=>this.meshHeight(px,pz))) &&
      !(goryeodae103 && goryeodae103Allows(x,z,ground,radius,headroom,(px,pz)=>this.meshHeight(px,pz))) &&
      !(juniper && alphaAllows(x,z,ground,radius,headroom,(px,pz)=>this.meshHeight(px,pz))) &&
      !(mammothHouse && mammothAllows(x,z,ground,radius,headroom,(px,pz)=>this.meshHeight(px,pz))) &&
      !(darlingHouse && darlingShopPassage(x,z,ground,radius,headroom,(px,pz)=>this.meshHeight(px,pz))) &&
      !(shop?.name===politicalFlowerName && todamPassage(x,z,ground,radius,headroom,this.surveyMeshHeight)) &&
      !(jeongHouse && jeongPassage(x,z,ground,radius,headroom,this.surveyMeshHeight)) &&
      !(bohemianHouse && bohemianPassage(x,z,ground,radius,headroom,this.surveyMeshHeight)) &&
      !(sobaHouse && sobaPassage(x,z,ground,radius,headroom,this.surveyMeshHeight)) &&
      !(printHouse && inPrintHouse(x,z,ground,radius,headroom,(px,pz)=>this.meshHeight(px,pz))) &&
      !(mediaEntry && kuMediaEntryAllows(x,z,ground,radius,headroom,(px,pz)=>this.meshHeight(px,pz))) &&
      !(politicsHall && southPorchAllows(x,z,ground,radius,headroom,this.surveyMeshHeight)) &&
      !(futureHall && kuFuturePortalAllows(x,z,ground,radius,headroom,(px,pz)=>this.meshHeight(px,pz))) &&
      !(centennial && centennialAllows(x,z,ground,radius,headroom,(px,pz)=>this.meshHeight(px,pz))) &&
      !(alumniHall && (alumniEntryAllows(x,z,ground,radius,headroom,(px,pz)=>this.meshHeight(px,pz)) ||
        crimsonDiningInside(x,z,ground,(px,pz)=>this.meshHeight(px,pz)))) &&
      !(sudangHall && songrimAccess(x,z,ground,radius,headroom,(px,pz)=>this.meshHeight(px,pz))) &&
      !(graduateLibrary && graduatePorchAllows(x,z,ground,radius,headroom,(px,pz)=>this.meshHeight(px,pz))) &&
      !(haesongLobby && haesongLobbyAllows(x,z,ground,radius,headroom,(px,pz)=>this.meshHeight(px,pz))) &&
      !(lyceum && lyceumPorchAllows(x,z,ground,radius,headroom)) &&
      !(hyundaiWing && passageAllows(...campusLocal(x,z),ground,radius,headroom)) &&
      !(businessMain && Math.abs(ground-businessEntry.floor)<.48 && headroom<=businessEntry.head && businessVestibule(x,z,radius)) &&
      !(poscoWest && (poscoWestVestibule(x,z,ground,radius,headroom) || poscoGateAllows(x,z,ground,radius,headroom))) &&
      !(dolchaeIi && dolchaeIiPassage(x,z,ground,radius,headroom)) &&
      !(achimBase!==undefined && achimAllows(x,z,ground,radius,headroom,achimBase)) &&
      !(sevenSeongbuk && sevenSeongbukPassage(x,z,ground,radius,headroom)) &&
      !(kuJongam && (kuJongamDrivePassage(x,z,ground,radius,headroom) || kuJongamCoffeeUpperPassage(x,z,ground,radius,headroom))) &&
      !(whiteCubeParking && whiteCubeParkingPassage(x,z,ground,radius,headroom,bottom)) &&
      !(rearShop && (gateLunaPassage(rearShop,x,z,ground,radius,headroom) ||
        shopAllowsPassage(rearShop,x,z,ground,radius,headroom))) &&
      !(asiatic && asiaticPortalAllows(x,z,ground,radius,headroom)) &&
      !(kbJongam && kbJongamAllows(x,z,ground+headroom,radius,kbJongamBase((px,pz)=>this.meshHeight(px,pz)))) &&
      !(centralLibrary && libraryEntryAllows(x,z,ground,radius,headroom,(px,pz)=>this.meshHeight(px,pz))) &&
      !(oldLaw && oldLawPortalAllows(x,z,ground,radius,headroom)) &&
      !(unchou && (unchouUpperPassageAllows(x,z,ground,radius,headroom) || unchouPorticoAllows(x,z,ground,radius,headroom))) &&
      !(sportsCenter && sportsCenterAllows(x,z,ground,radius,headroom)) &&
      !(educationMain && educationMainEntryAllows(x,z,ground,radius,headroom)) &&
      !(educationNew && educationNewEntryAllows(x,z,ground,radius,headroom)) &&
      !(languageCenter && kuLanguageParkingAllows(x,z,ground,radius,headroom)) &&
      !(shop?.name===kuCjLawHall && cjLobbyPassage(x,z,ground,radius,headroom)) &&
      !(shop?.name===politicalBankName && politicalSalonAllows(x,z,ground,radius,headroom,(px,pz)=>this.meshHeight(px,pz))) &&
      !(shop && (!kuJongam || radius<=.35) && (shop===this.minerva ? minervaPassage(shop,x,z,ground,radius,headroom) :
        studentUnionInteriorPassage(shop,x,z,ground,radius,headroom) ||
        this.shopPassage(shop,x,z,ground,radius,headroom) ||
        (shop===this.namjeong && snackWallPassage(shop,x,z,ground,radius,headroom)) ||
        (shop===this.bukgyeong && bukPassage(shop,x,z,ground,radius,headroom))))) ?? false
  }

  private shopPassage(shop:ShopFront,x:number,z:number,ground:number,radius:number,headroom:number){
    if(shop.name===gaeunsaShabuAddress&&manbokAllows(x,z,ground,radius,headroom))return true
    if(shop.name===gaeunsaAdanaAddress&&sangunAccess(x,z,ground,radius,headroom))return true
    if(shop.name===gaeunsaDaeheungAddress&&baekPassage(x,z,ground,radius,headroom))return true
    if(shop===hair || (shop===solid && ground>salonY-.48))return editHairPassage(x,z,ground,radius,headroom)
    if(shop===pocha||shop===shop23&&ground<pochaY+.5)return pochaAccess(x,z,ground,radius,headroom)
    if(shop===yeokjeon)return pubAllows(x,z,ground,radius,headroom)
    if(shop===shop20)return allows20(x,z,ground,radius,headroom)
    if(shop===shop24)return allows24(x,z,ground,radius,headroom)
    if(shop===indiyaShop)return indiyaAllows(x,z,ground,radius,headroom)
    if(shop===palos)return palosAllows(x,z,ground,radius,headroom)
    if(shop===shop9)return allows9(x,z,ground,radius,headroom)
    if(shop===shop11)return allows11(x,z,ground,radius,headroom)
    if(shop===shop15)return allows15(x,z,ground,radius,headroom)
    if(shop===shop17)return allows17(x,z,ground,radius,headroom)
    if(shop===shop1)return allows1(x,z,ground,radius,headroom)
    if(shop===shop5)return allows5(x,z,ground,radius,headroom)
    if(shop===shop7)return allows7(x,z,ground,radius,headroom)
    if(shop===shop8)return allows8(x,z,ground,radius,headroom)
    if(shop===shop6)return allows6(x,z,ground,radius,headroom)
    if(shop===shop23)return allows23(x,z,ground,radius,headroom)
    if(shop===shop25)return allows25(x,z,ground,radius,headroom)
    if(shop===shop27)return allows27(x,z,ground,radius,headroom)
    if(shop===shop31)return allows31(x,z,ground,radius,headroom)
    if(shop===shop35)return allows35(x,z,ground,radius,headroom)
    if(shop===shop37)return allows37(x,z,ground,radius,headroom)
    if(shop===isaacShop)return allowsIsaac(x,z,ground,radius,headroom)
    if(shop===shop45)return allows45(x,z,ground,radius,headroom)
    if(shop===shop83)return allows83(x,z,ground,radius,headroom)
    if(shop===terraceShop)return allowsTerrace(x,z,ground,radius,headroom)
    if(shop===shop81)return allows81(x,z,ground,radius,headroom)
    if(shop===butcherShop)return allowsButcher(x,z,ground,radius,headroom)
    if(shop===shop85)return allows85(x,z,ground,radius,headroom)
    if(shop===shop87)return allows87(x,z,ground,radius,headroom)
    if(shop===kongShop)return allowsKong(x,z,ground,radius,headroom)
    if(shop===salmonShop)return allowsSalmon(x,z,ground,radius,headroom)
    if(shop===shop50)return allows50(x,z,ground,radius,headroom)
    if(shop===soupShop)return allowsSoup(x,z,ground,radius,headroom)
    if(shop===shop49)return allows49(x,z,ground,radius,headroom)
    if(shop===woonShop)return allowsWoon(x,z,ground,radius,headroom)
    if(shop===shop39)return allows39(x,z,ground,radius,headroom)
    if(shop===dollShop)return allowsDoll(x,z,ground,radius,headroom)
    if(shop===octShop)return allowsOct(x,z,ground,radius,headroom)
    if(shop===hotShop)return allowsHot(x,z,ground,radius,headroom)
    if(shop===curryShop)return allowsCurry(x,z,ground,radius,headroom)
    if(shop===shop47)return allows47(x,z,ground,radius,headroom)
    if(shop===shop51)return allows51(x,z,ground,radius,headroom)
    if(shop===sevenShop)return sevenAllows(x,z,ground,radius,headroom)
    if(shop===monthlyShop)return monthPassage(x,z,ground,radius,headroom)
    if(shop===langShop)return langAllows(x,z,ground,radius,headroom)
    if(shop===samsung)return samsungPassage(x,z,ground,radius,headroom)
    if(shop===fiveShop)return fivePassage(x,z,ground,radius,headroom)
    if(shop===lens90)return passage90(x,z,ground,radius,headroom)
    if(shop===jeje)return hyeinPassage(x,z,ground,radius,headroom)
    if(shop===wonyoung)return suiteAccess(x,z,ground,radius,headroom)
    if(shop===captain)return captainAccess(x,z,ground,radius,headroom)
    if(shop===gukbapDoor || (shop===hansot && ground>gukbapFloor-.69))return gukbapPassage(x,z,ground,radius,headroom)
    if(shop===salonDoor || (shop===tacoBooth && ground>salonFloor-.69))return salonPassage(x,z,ground,radius,headroom)
    if(shop===sealEntrance || (shop===cafeFront && ground>sealTop-.78))return sealInteriorPassage(x,z,ground,radius,headroom)
    if(shop.name===east25||shop.name===south25&&Math.abs(ground-y25)>.65)return pass25(x,z,ground,radius,headroom)
    if(shop.name===tigerName)return tigerAllows(x,z,ground,radius,headroom)
    if(shop.name===teaName)return teaPassage(x,z,ground,radius,headroom)
    if(shop.name===funName||shop.name===bridgeName&&ground>phoyaFloor-.69)
      return phoyaPassage(x,z,ground,radius,headroom)
    if(shop.name===malaEntry)return malaPassage(x,z,ground,radius,headroom)
    if(shop.name===oozyAddress&&malaPassage(x,z,ground,radius,headroom))return true
    if(shop===haEun)return haEunPassage(x,z,ground,radius,headroom)
    const site=towerSite(shop)
    return site?towerPassage(site,x,z,ground,radius,headroom):shopAllowsPassage(shop,x,z,ground,radius,headroom)
  }

  surfaceHeight(x: number,z: number,previous: number,mode: 'walk' | 'drive' = 'walk') {
    if (this.data.id === 'korea-university') {
      const terrain = (px:number,pz:number)=>this.meshHeight(px,pz)
      if(mode==='drive'&&rearStairs(x,z))return undefined
      for(const zone of scienceZones){
        const floor=zone.surface?.(x,z,previous,mode,terrain)
        if(floor!==undefined)return floor
      }
      if(previous>fountain.grade-1 && Math.abs(x-fountainX)<25 && Math.abs(z-fountainZ)<25){
        const [u,v]=campusLocal(x,z)
        const lateral=Math.abs(u-fountain.u),depth=Math.abs(v-fountain.v)
        if(lateral*lateral+depth*depth<=fountain.radius**2)return fountain.grade+fountain.lift
        if((lateral<=12 && depth<=12) || (lateral<=3.95 && v>=16 && v<=56.9))
          return terrain(x,z)+.19
      }
      const hump=stopHumpRise(x,z)
      if(hump>0)return terrain(x,z)+hump
      if(mode==='walk') {
        const international=internationalHeight(x,z)
        if(international!==undefined)return international
        const [u,v]=campusLocal(x,z)
        const garden=gardenLift(u,v)
        if(garden!==undefined && previous>terrain(x,z)-.7)return terrain(x,z)+garden
        if(onPassage(u,v))return passageY(u)
        const court=poscoGateSurface(x,z) ?? courtSurface(u,v,terrain)
        if(court!==undefined)return court
        const landing=atriumFloor(x,z,previous)
        if(landing!==undefined) return landing
      }
      const cu=cuGround(x,z)
      if(cu!==undefined)return cu
      const plazaFloor=tigerPlazaWalk(x,z,terrain,previous)
      if(plazaFloor!==undefined)return plazaFloor
      const lounge=loungeFloorAt(x,z)
      if(mode==='walk' && lounge!==undefined && Math.abs(previous-lounge)<.44) return lounge
      if(mode==='walk' && Math.abs(previous-lyceumThird)<.38 && lyceumUpperContains(x,z)) return lyceumThird
      const step=chunjaSideHeight(x,z)
      if(step!==undefined){
        const y=this.rawHeight(-466.4,596.1)-.14+step
        if(mode==='drive' || y>previous+.36)return undefined
        return y
      }
      const laneFrontageHeight=rearSixSurface(x,z,previous,terrain) ?? politicalSalonHeight(x,z,previous,terrain) ?? alphaSurface(x,z,previous,terrain) ?? goryeodae103Surface(x,z,previous,terrain)
      if(laneFrontageHeight!==undefined) return laneFrontageHeight
      const rearHallWalk=rearHallHeight(x,z,terrain)
      if(rearHallWalk!==undefined) return rearHallWalk
      const flights=this.footGrid.at(x,z)
      if(flights)for(const f of flights){
        const {t,u}=f.local(x,z)
        if(t>=0 && t<=1 && Math.abs(u)<=f.half)return mode==='walk'?f.height(t):undefined
      }
      const squirrelWalk=squirrelStairHeight(x,z,terrain)
      if(squirrelWalk!==undefined) return squirrelWalk
      const rearSteps=westRearFloor(x,z,terrain)
      if(rearSteps!==undefined)return mode==='walk'?rearSteps:undefined
      const forest=forestFloor(x,z)
      if(forest!==undefined)return mode==='walk'?forest:undefined
      const annexWalk=annexEntryHeight(x,z,terrain) ?? annexLawnHeight(x,z,terrain)
      if(annexWalk!==undefined) return annexWalk
      const dongwonWalk=dongwonSurface(x,z,terrain)
      if(dongwonWalk!==undefined) return dongwonWalk
      const terrace=songrimSurface(x,z,previous,terrain) ?? sudangDeckHeight(x,z,previous,terrain) ?? sudangLowerHeight(x,z,terrain)
      if(terrace!==undefined) return terrace
      const unchouWalk=unchouUpperCourtHeight(x,z,previous,terrain) ?? unchouWalkHeight(x,z,previous,terrain)
      if(unchouWalk!==undefined) return unchouWalk
      const educationWalk=educationNewHeight(x,z,previous,terrain) ?? educationMainHeight(x,z,previous,terrain)
      if(educationWalk!==undefined) return educationWalk
      const sportsWalk=sportsHeight(x,z,previous,terrain)
      if(sportsWalk!==undefined) return sportsWalk
      const bikeCourt=libraryBikeCourtHeight(x,z,terrain)
      if (bikeCourt!==undefined) return bikeCourt
      const languageParking=kuLanguageParkingHeight(x,z,previous)
      if (languageParking!==undefined) return languageParking
      const corner=plazaCornerHeight(x,z,terrain)
      if(corner!==undefined) return corner
      const cjWalk=cjFrontageHeight(x,z,terrain)
      if(cjWalk!==undefined) return cjWalk
      const seyeong=seyeongSurfaceHeight(x,z,terrain)
      if (seyeong!==undefined) return seyeong
      if (studentUnionForecourtBlocks(x,z) || dakjangBlocks(x,z)) return undefined
      if(mode==='walk' && businessVestibule(x,z) && Math.abs(previous-businessEntry.floor)<.8) return businessEntry.floor
      if (lyceumPorchContains(x,z)) return lyceumPorch.floor
      const tread = libraryInteriorHeight(x,z,previous,terrain) ?? libraryEntryHeight(x,z,terrain) ?? libraryWestHeight(x,z,terrain) ?? asiaticHeight(x,z,previous,terrain) ?? cjLobbyHeight(x,z,previous,terrain) ?? politicalTerraceHeight(x,z,terrain) ?? politicalParkingHeight(x,z,previous,terrain) ?? crimsonDiningHeight(x,z,previous,terrain) ?? alumniFloor(x,z,previous,terrain) ?? graduatePorchHeight(x,z,terrain) ?? jayuWalkHeight(x,z,previous,terrain) ?? kuFutureFrontFloor(x,z,previous,terrain) ?? haesongHeight(x,z,previous,terrain) ?? newLawStairHeight(x,z,terrain) ?? politicalGateHeight(x,z,terrain) ?? jongamBridgeWalkHeight(x,z,previous) ?? centennialHeight(x,z,terrain,previous) ?? poscoWestHeight(x,z,terrain) ?? kuExitOneApproachY(x,z,terrain) ?? hanaGsSurface(x,z,previous,terrain) ?? hanaPlazaHeight(x,z,previous,terrain) ?? mediaLobbyHeight(x,z,previous,terrain) ?? piVilleCourtHeight(x,z,previous,terrain) ?? studentUnionForecourtHeight(x,z,terrain,(px,pz)=>this.rawHeight(px,pz)) ??
        sevenSeongbukSurface(x,z,previous) ?? dolchaeIiSurface(x,z,previous) ?? democracyStairHeight(x,z,terrain) ?? kuJongamCoffeeHeight(x,z,previous) ?? kuOldLawHeight(x,z,previous,terrain) ?? dakjangSurface(x,z,terrain) ?? kuMemorialWalkHeight(x,z,terrain) ?? kuLanguageBridgeHeight(x,z,previous,terrain) ?? kuCinemaHeight(x,z,previous,terrain) ?? kuMediaEntryHeight(x,z,terrain) ?? hwajeongWalkHeight(x,z,terrain) ?? dormStepHeight(x,z,terrain) ?? politicsStepsHeight(x,z,terrain) ?? inchonWalkHeight(x,z,terrain) ?? inchonRockPavingHeight(x,z,terrain) ?? inchonCourtHeight(x,z,terrain) ?? lawnWalk(x,z,terrain) ?? mainHallStairHeight(x,z,terrain) ?? kuMonumentWalk(x,z,terrain) ?? tigerCourtY(x,z,terrain) ?? todamSurface(x,z,terrain) ?? jeongSurface(x,z,terrain) ?? bohemianSurface(x,z,terrain) ?? sobaSurface(x,z,terrain) ?? printSurface(x,z,terrain) ?? darlingSurface(x,z,terrain) ?? mammothSurface(x,z,previous,terrain) ?? marniSurface(x,z,terrain)
      if (tread !== undefined) return tread
      if(this.achimBase!==undefined && x> -28 && x<0 && z> -405 && z< -377) {
        const floor=achimSurface(x,z,previous,this.achimBase)
        if(floor!==undefined) return floor
      }
      const policeApproach=jongam45Surface(x,z,previous,terrain)
      if(policeApproach!==undefined) return policeApproach
      const bankSteps=kbJongamStepHeight(x,z,previous,terrain)
      if(bankSteps!==undefined) return bankSteps
      const villaPorch=villaPorchHeight(x,z,terrain)
      if(villaPorch!==undefined) return villaPorch
      const lotRamp=ramp49Height(x,z,previous)
      if(lotRamp!==undefined)return lotRamp
      const ramp=garageHeight(x,z,terrain)
      if(ramp!==undefined)return ramp
      const campusRoadLift=lawStreetLift(x,z) ?? lawGateLift(x,z) ?? lawApproachLift(x,z) ?? gateHeightOffset(x,z) ?? poscoStreetLift(x,z) ?? eastVergeLift(x,z) ?? driveLift(x,z)
      if(campusRoadLift!==undefined) return terrain(x,z)+campusRoadLift
    }
    if (this.data.id==='nakseongdae') {
      const schoolBridge=schoolBridgeSurface(x,z,previous,this.schoolBridgeDeck,(px,pz)=>this.meshHeight(px,pz))
      if (schoolBridge!==undefined) return schoolBridge
    }
    let ramp: number | undefined
    for (const s of this.elevatedGrid.at(x,z) ?? []) {
      const rx=x-s.ax, rz=z-s.az
      const station=(rx*s.dx+rz*s.dz)/s.length
      const across=(rz*s.dx-rx*s.dz)/s.length
      if (station<-.14 || station>s.length+.14 || across<s.leftEdge-.45 || across>s.rightEdge+.45) continue
      const height=s.ay+(s.by-s.ay)*limit(station/s.length,0,1)+.12
      if (Math.abs(previous-height)<=1.55 && (ramp===undefined || Math.abs(previous-height)<Math.abs(previous-ramp))) ramp=height
    }
    if (ramp!==undefined) return ramp
    if (this.cheongdong) {
      const basement = hongKongHeight(this.cheongdong,x,z,previous)
      if (basement !== undefined) return basement ?? undefined
    }
    if (this.bukgyeong) {
      const restaurant=bukHeight(this.bukgyeong,x,z,previous)
      if (restaurant!==undefined) return restaurant
    }
    if (this.minerva) {
      const study=minervaHeight(this.minerva,x,z,previous)
      if (study!==undefined) return study
    }
    if (this.isWater(x,z) || this.fixtureBlocks(x,z,mode==='drive')) return undefined
    if (this.data.id === 'nakseongdae') {
      if (mode==='drive') {
        const rise=naksDriveSurfaceRise(x,z)
        if (rise!==undefined) return this.meshHeight(x,z)+rise
      } else if (insideNaksExitSixTreeBed(x,z) || insideNaksExitOneTreeBed(x,z)) return undefined
    }
    if (this.gateNorth) {
      const upper=gateLunaHeight(this.gateNorth,x,z,previous)
      if (upper!==undefined) return upper
      const rear=shopFloor(this.gateNorth,x,z,previous)
      const front=this.gateEast && shopFloor(this.gateEast,x,z,previous)
      if (rear!==undefined && (front===undefined || Math.abs(previous-rear)<Math.abs(previous-front))) return rear
    }
    let shopHeight = this.namjeong && snackFloor(this.namjeong,x,z,previous)
    if (shopHeight!==undefined) return shopHeight
    for (const shop of this.shops) {
      const site=towerSite(shop)
      if(site)shopHeight=towerHeight(site,x,z,previous)
      else if(shop.name===east25||shop.name===south25&&Math.abs(previous-y25)>.65)shopHeight=levelMom(x,z,previous)
      else if(shop.name===tigerName)shopHeight=tigerHeight(x,z,previous)
      else if(shop.name===teaName)shopHeight=teaHeight(x,z,previous)
      else if(shop.name===funName)shopHeight=phoyaHeight(x,z,previous)
      else if(shop.name===bridgeName)shopHeight=phoyaHeight(x,z,previous)??shopFloor(shop,x,z,previous)
      else if(shop.name===malaEntry)shopHeight=malaHeight(x,z,previous)
      else if(shop.name===oozyAddress)shopHeight=malaHeight(x,z,previous)??shopFloor(shop,x,z,previous)
      else if(shop.name===gaeunsaShabuAddress)shopHeight=manbokLevel(x,z,previous)??shopFloor(shop,x,z,previous)
      else if(shop.name===gaeunsaAdanaAddress)shopHeight=sangunFloor(x,z,previous)??shopFloor(shop,x,z,previous)
      else if(shop.name===gaeunsaDaeheungAddress)shopHeight=daeheungFloor(x,z,previous)??shopFloor(shop,x,z,previous)
      else if(shop===hair || shop===solid)shopHeight=salonLevel(x,z,previous)??shopFloor(shop,x,z,previous)
      else if(shop===pocha||shop===shop23&&previous<pochaY+.5)shopHeight=pochaLevel(x,z,previous)
      else if(shop===yeokjeon)shopHeight=pubLevel(x,z,previous)
      else if(shop===shop20)shopHeight=level20(x,z,previous)
      else if(shop===shop24)shopHeight=level24(x,z,previous)
      else if(shop===indiyaShop)shopHeight=indiyaLevel(x,z,previous)
      else if(shop===palos)shopHeight=palosLevel(x,z,previous)
      else if(shop===shop9)shopHeight=level9(x,z,previous)
      else if(shop===shop11)shopHeight=level11(x,z,previous)
      else if(shop===shop15)shopHeight=level15(x,z,previous)
      else if(shop===shop17)shopHeight=level17(x,z,previous)
      else if(shop===shop1)shopHeight=level1(x,z,previous)
      else if(shop===shop5)shopHeight=level5(x,z)
      else if(shop===shop7)shopHeight=level7(x,z)
      else if(shop===shop8)shopHeight=level8(x,z,previous)
      else if(shop===shop6)shopHeight=level6(x,z,previous)
      else if(shop===shop23)shopHeight=level23(x,z,previous)
      else if(shop===shop25)shopHeight=level25(x,z,previous)
      else if(shop===shop27)shopHeight=level27(x,z,previous)
      else if(shop===shop31)shopHeight=level31(x,z,previous)
      else if(shop===shop35)shopHeight=level35(x,z,previous)
      else if(shop===shop37)shopHeight=level37(x,z,previous)
      else if(shop===isaacShop)shopHeight=isaacLevel(x,z,previous)
      else if(shop===shop45)shopHeight=level45(x,z,previous)
      else if(shop===shop83)shopHeight=level83(x,z,previous)
      else if(shop===terraceShop)shopHeight=terraceLevel(x,z)
      else if(shop===shop81)shopHeight=level81(x,z,previous)
      else if(shop===butcherShop)shopHeight=butcherLevel(x,z,previous)
      else if(shop===shop85)shopHeight=level85(x,z)
      else if(shop===shop87)shopHeight=level87(x,z)
      else if(shop===kongShop)shopHeight=kongLevel(x,z)
      else if(shop===salmonShop)shopHeight=salmonLevel(x,z,previous)
      else if(shop===shop50)shopHeight=level50(x,z,previous)
      else if(shop===soupShop)shopHeight=soupLevel(x,z)
      else if(shop===shop49)shopHeight=level49(x,z,previous)
      else if(shop===woonShop)shopHeight=woonLevel(x,z,previous)
      else if(shop===shop39)shopHeight=level39(x,z,previous)
      else if(shop===dollShop)shopHeight=dollLevel(x,z,previous)
      else if(shop===octShop)shopHeight=octLevel(x,z,previous)
      else if(shop===hotShop)shopHeight=hotLevel(x,z,previous)
      else if(shop===curryShop)shopHeight=curryLevel(x,z,previous)
      else if(shop===shop47)shopHeight=level47(x,z,previous)
      else if(shop===shop51)shopHeight=level51(x,z,previous)
      else if(shop===sevenShop)shopHeight=sevenLevel(x,z,previous)
      else if(shop===monthlyShop)shopHeight=monthLevel(x,z,previous)
      else if(shop===langShop)shopHeight=langLevel(x,z,previous)
      else if(shop===samsung)shopHeight=samsungLevel(x,z,previous)
      else if(shop===fiveShop)shopHeight=fiveLevel(x,z,previous)
      else if(shop===lens90)shopHeight=level90(x,z,previous)
      else if(shop===jeje)shopHeight=hyeinFloor(x,z,previous)
      else if(shop===wonyoung)shopHeight=suiteLevel(x,z,previous)
      else if(shop===captain)shopHeight=captainLevel(x,z,previous)
      else if(shop===gukbapDoor || (shop===hansot && previous>gukbapFloor-.69))shopHeight=gukbapHeight(x,z,previous)
      else if(shop===salonDoor || (shop===tacoBooth && previous>salonFloor-.69))shopHeight=salonHeight(x,z,previous)
      else if(shop===sealEntrance)shopHeight=sealInteriorFloor(x,z,previous)
      else if(shop===haEun)shopHeight=haEunFloor(x,z,previous)
      else shopHeight=studentUnionInteriorHeight(shop,x,z,previous) ?? shopFloor(shop,x,z,previous)
      if (shopHeight !== undefined) break
    }
    if(shopHeight!==undefined) return shopHeight
    if (this.data.id === 'korea-university') {
      if(x> -226 && x< -205 && z>340 && z<359 && ringContains(jegiRing,x,z))return this.meshHeight(x,z)+.244
      const ramp=centerRamp(x,z,(u,v)=>this.meshHeight(u,v))
      if(ramp!==undefined)return ramp
      const paving=exit2Paving(x,z,this.surveyMeshHeight) ?? sideGateFloor(x,z) ?? gatePaving(x,z)
      if(paving!==undefined)return paving
      const walkLift=gateWalkLift(x,z)
      if (walkLift!==undefined) return this.meshHeight(x,z)+walkLift
      const forecourt = kuGateForecourtHeight(x,z,(px,pz)=>this.meshHeight(px,pz))
      if (forecourt !== undefined) return forecourt
    }
    return this.meshHeight(x,z)+(this.wowFront && x>-162 && x<-141 && z>41 && z<71 ? yeokgilHumpRise(x,z) : 0)
  }

  walkHeight(x:number,z:number,previous:number) {
    const height=this.surfaceHeight(x,z,previous)
    return height===undefined || this.hitsBuilding(x,z,height,0,1.8) ? undefined : height
  }

  private buildRoad(road: Road, paintedRanges: number[], edges?: readonly [number,number]) {
    const [, width, , layer, , name, ring] = road
    const ecoBridge=name===kkachiBridgeName
    const half=ecoBridge ? kkachiPathWidth*.5 : width*.5
    const [leftEdge,rightEdge] = edges ?? [-half,half]
    const padding = Math.max(-leftEdge,rightEdge)+35
    let offset = 0
    let painting = 0
    const bridgeStart = this.rawHeight(ring[0], ring[1])
    const bridgeEnd = this.rawHeight(ring.at(-2)!, ring.at(-1)!)
    const bridgeHeight = Math.max(bridgeStart, bridgeEnd, this.waterLevel + 3.2) + layer * 2.6
    const startX=ring[0],startZ=ring[1],endX=ring.at(-2)!,endZ=ring.at(-1)!
    const riseX=endX-startX,riseZ=endZ-startZ
    const ku=this.data.id==='korea-university'
    if(ku && businessBridgeFootway(road[0],layer,ring)) return
    const jongam=ku && kuJongamBridgeRoad(name,layer,startX,startZ,endX,endZ)
    const jongamWalk=ku && jongamBridgeFootway(road)
    const expressway=ku && name===kuExpresswayName
    const elevatedY = (x: number,z: number) => {
      if (jongam) return kuJongamRoadHeight(x)
      if (jongamWalk) return kuJongamRoadHeight(x)+jongamBridgeWalkLift-.12
      if (expressway) return kuExpresswayRoadHeight(z,riseZ>0)
      if (!ecoBridge) return Math.max(bridgeHeight,this.rawHeight(x,z)+1.8)
      const t=limit(((x-startX)*riseX+(z-startZ)*riseZ)/(riseX*riseX+riseZ*riseZ),0,1)
      return bridgeStart+(bridgeEnd-bridgeStart)*t
    }
    for (let i = 2; i < ring.length; i += 2) {
      const x0 = ring[i - 2], z0 = ring[i - 1], x1 = ring[i], z1 = ring[i + 1]
      const span = Math.hypot(x1 - x0, z1 - z0)
      if (span < .08) continue
      const stepCount = Math.ceil(span / 10)
      const yAt = (x:number,z:number) => layer ? elevatedY(x,z) : this.meshHeight(x,z)+.11
      let ax = x0, az = z0, ay = yAt(ax,az)
      for (let step = 1; step <= stepCount; step++) {
        const bx = x0 + (x1 - x0) * step / stepCount
        const bz = z0 + (z1 - z0) * step / stepCount
        const by = yAt(bx,bz)
        const length = span / stepCount, dx = bx - ax, dz = bz - az
        const midpoint = offset+length*.5
        while (painting < paintedRanges.length && paintedRanges[painting+1] < midpoint) painting += 2
        const surveyedPaint = painting < paintedRanges.length && paintedRanges[painting] <= midpoint
        const section=ku ? sungryeRoadSection(road,(az+bz)*.5) ?? gaeunsanRoadSection(road,(az+bz)*.5) : undefined
        const segment = { road, ax, az, bx, bz, ay, by, dx, dz, length, angle: Math.atan2(dx, dz),
          offset, surveyedPaint, leftEdge, rightEdge,
          ...(section && {...section,surveyedPaint:true}) }
        this.segments.push(segment)
        const search=section ? Math.max(-section.leftEdge,section.rightEdge)+35 : padding
        this.roadGrid.add([Math.min(ax,bx)-search,Math.min(az,bz)-search,Math.max(ax,bx)+search,Math.max(az,bz)+search],segment)
        if (layer) {
          const shoulder=Math.max(-leftEdge,rightEdge)+.62
          this.elevatedGrid.add([Math.min(ax,bx)-shoulder,Math.min(az,bz)-shoulder,
            Math.max(ax,bx)+shoulder,Math.max(az,bz)+shoulder],segment)
        }
        ax = bx
        az = bz
        ay = by
        offset += length
      }
    }
  }

  private roadHeight(segment:RoadSegment,t:number) {
    return segment.road[3]
      ? segment.ay+(segment.by-segment.ay)*t
      : this.meshHeight(segment.ax+segment.dx*t,segment.az+segment.dz*t)+.11
  }

  // Only expand the search when none of the closer segments can take a car.
  *driveRoadsByDistance(x:number,z:number) {
    const [left,top,right,bottom]=this.data.bounds
    const span=Math.hypot(right-left,bottom-top)
    for (let inner=0,outer=48;inner<=span;inner=outer,outer*=2) {
      const hits:RoadHit[]=[]
      for (const segment of this.roadGrid.candidates([x-outer,z-outer,x+outer,z+outer])) {
        if (segment.road[0]>5) continue
        const t=roadFraction(segment,x,z)
        const px=segment.ax+segment.dx*t,pz=segment.az+segment.dz*t
        const distance=Math.hypot(px-x,pz-z)
        if (distance<inner || distance>=outer) continue
        hits.push({segment,x:px,z:pz,y:this.roadHeight(segment,t),distance})
      }
      yield* hits.sort((a,b)=>a.distance-b.distance)
    }
  }

  nearest(x: number, z: number, drive: boolean, elevation?: number): RoadHit | undefined {
    const bucket = this.roadGrid.at(x, z)
    if (!bucket) return
    let best: RoadSegment | undefined, bestD = Infinity, bestT = 0, bestY = 0, score = Infinity
    for (const segment of bucket) {
      if (drive && segment.road[0] > 5) continue
      const t = roadFraction(segment,x,z)
      const dx = x - segment.ax - segment.dx * t, dz = z - segment.az - segment.dz * t
      const distance = dx * dx + dz * dz
      const y = this.roadHeight(segment,t)
      const dy = elevation === undefined ? 0 : Math.abs(y - elevation)
      const cost = distance + Math.max(0, dy - 1.6) ** 2 * (segment.road[3] ? 1.2 : .5)
      if (cost < score) {
        score = cost
        best = segment
        bestT = t
        bestD = distance
        bestY = y
      }
    }
    if (best) return { segment: best, x: best.ax + best.dx * bestT, z: best.az + best.dz * bestT, y: bestY, distance: Math.sqrt(bestD) }
  }
}
