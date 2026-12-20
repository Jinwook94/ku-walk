import { WalkJump } from './walk-jump'
import { FlightControls } from './flight-controls'
import {gpuTexture,compressedTextures} from './gpu-textures'
import {renderMemory} from './render-memory'
import {gpuMemory} from './gpu-memory'
import {releaseCachedGraphics} from './page-graphics'
import {presets} from './lighting-presets'
import {worldFar,worldFov} from './world-demand'
import { initialSeoulLighting } from './seoul-lighting'
import {digest} from './world-archive'
import {streams,type WorldStream} from './world-stream'
import {trackWorldTiles} from './world-tiles'
import {canWarmSurroundings,tabletView,preloadPlan,surveyRate} from './render-capacity'
import {prepareShops} from './ku-shop-catalog'
import {sedan as pochaCar} from './chamsari-pocha-layout'
import {truck8,roadY as hubRoad} from './chamsari-hub-layout'
import {parkedMarket} from './ku-natural-03'
import {parked24} from './chamsari-yard24-layout'
import {hillCars} from './chamsari-hill'
import {truck86} from './chamsari-86-layout'
import {garageCars,floor83,curb83} from './chamsari-83-layout'
import {parked15} from './chamsari-polaris-layout'
import {palosPoint,parkedSpot} from './chamsari-palos-layout'
import {parked11} from './chamsari-ttoryeot-layout'
import {suv31} from './chamsari-baskin-layout'
import {forkCars} from './chamsari-infill-layout'
import {parked35} from './chamsari-ediya-layout'
import {car37} from './chamsari-frank-layout'
import {sedan87,side87,base as base87} from './chamsari-87-layout'
import {rampVan} from './chamsari-ramp49-layout'
import {lot49Cars} from './chamsari-paving-layout'
import {yardCars} from './chamsari-50-layout'
import {laneCars} from './gaeunsa-daeheung-layout'
import { atriumView, flightHeight } from './ku-lyceum-atrium-layout'
import { bohemianCars,bohemianFloor,garageRise } from './ku-bohemian-layout'
import { clc, clcBottom } from './ku-posco-clc-layout'
import { lecture, lectureHeight, poscoClass } from './ku-posco-class-layout'
import { poscoGalleryY, poscoHyundai, poscoSecond, walkPoscoSecond } from './ku-posco-second-route'
import { poscoHall, poscoSixth, poscoSixthY, poscoUpperStair, walkPoscoSixth } from './ku-posco-sixth-route'
import { businessBasement, businessReception, lowerPassage, walkBusinessBasement } from './ku-business-basement'
import { businessGardenView, businessDoorView, businessMainView, businessEntry } from './ku-business-court-layout'
import { hyundaiLevels, hyundaiSections, linkedBusinessSections, walkHyundai } from './ku-hyundai-layout'
import { createLyceumLift, type LyceumRide } from './ku-lyceum-lift'
import { poscoLoungeView, poscoStudyView, lyceumLiftAt, lyceumPorchPoint, lyceumFrame, lyceumUpperView, lyceumPassageView, lyceumPoscoView, lyceumThird, lyceumDoorView, lyceumLobbyView, lyceumPorch } from './ku-station-court-layout'
import { createLibraryLiftMenu } from './ku-library-lift-menu'
import { createLibraryLift, createMuseumLift } from './ku-library-lift'
import { libraryLiftFrame, type LibraryLiftRide, type LibraryLiftStop } from './ku-library-lift-motion'
import { libraryLiftView, libraryEntryDoorView, libraryEntryRoadView, libraryForestView, libraryChoView, libraryFourthFloor, libraryFourthView, libraryJournalView, libraryLobbyDeskView, libraryLobbyView, libraryOceanTiersView, libraryOceanView, librarySecondFloor, librarySecondView, libraryStairView, libraryThirdFloor, libraryThirdView } from './ku-library-entry-layout'
import { libraryWestAisleView, libraryWestParkingView, libraryWestRoadView } from './ku-library-west-layout'
import { asiaticDoorView, asiaticFloor, asiaticLobbyView, asiaticRampView, asiaticStreetView } from './ku-asiatic-layout'
import { lawCrossingView, lawReverseCrossingView, lawRoadView } from './ku-law-road-layout'
import { kuFutureFrontView, kuFutureObliqueView } from './ku-future-front-layout'
import { boothView, centennialGarageView, gateRoadView } from './ku-centennial-gate-layout'
import { bendCrossView, bendStairView } from './ku-posco-west-layout'
import { tigerBendView, tigerStairView, tigerDescentView, exitOneFootView, exitOneNoticeView, exitOneStairsView, exitOneFrontView, exitOneRouteView, exitOneStreetView, exitOneUpperView } from './ku-exit-one-approach-layout'
import { cjLobbyEntryView, cjLobbyFloor, cjLobbyRoomView } from './ku-cj-lobby-layout'
import { crimsonCountersView, crimsonDiningView, crimsonEntranceView, crimsonFloor } from './ku-crimson-dining-layout'
import { alumniHallEntryView, alumniHallSideView, alumniHallView, alumniParkingView } from './ku-alumni-hall-layout'
import { graduatePorchView, graduateRearView, graduateTowerView, graduateWingView } from './ku-graduate-library-layout'
import { haesongCourtView, haesongEntryView, haesongFrontView, haesongStairView } from './ku-haesong-layout'
import { garageView, garageReverseView } from './ku-law-garage-layout'
import { newLawStairView, newLawUpperView } from './ku-new-law-stairs-layout'
import { museumCars, museumStops, museumLiftView, museumThirdView, museumFourthView, benchView, galleryStartView, galleryView, galleryLevel, museumFloor, rotundaView, canopyView, historyView, museumStreetView, museumInsideView, storeStreetView, storeShelfView, storeCounterView, centennialFront, centennialRear, centennialSide, centennialStreetView, centennialView } from './ku-centennial-layout'
import { frontView, portalView, cornerView } from './ku-posco-front-layout'
import { poscoWestView, poscoWestPoint, poscoWestDoor } from './ku-posco-west-layout'
import { jongamCornerView, ruruDoorView, stationGsDoorView } from './ku-jongam-corner-layout'
import { gosanjaMartEntryView, gosanjaShoeEntryView, gosanjaShopsView } from './ku-gosanja-shops-layout'
import { kuJongamCoffeeDoorView, kuJongamCoffeeDriveView, kuJongamCoffeeView } from './ku-jongam-coffee-layout'
import {
  sportsCenter, sportsClubHallView, sportsDanceView, sportsEntryView, sportsExteriorView, sportsFencingView, sportsFitnessView, sportsFootballView,
  sportsGymView, sportsJudoView, sportsKendoView, sportsLevelThreeView, sportsLobbyView, sportsResearchView, sportsSeminarView, sportsWeightsView,
  sportsMenShowerView, sportsMenWashView, sportsWashFloors, sportsWomenShowerView, sportsWomenWashView,
  sportsLockerView, sportsWeightsOfficeView, sportsDepartmentView, sportsDepartmentStorageView, sportsInstructorView, sportsMaintenanceView,
} from './ku-sports-center-layout'
import { SportsMirrors } from './ku-sports-mirrors'
import { sportsDance, sportsFitness, sportsThirdFloor } from './ku-sports-upper-layout'
import { educationMainBridgeView, educationMainCourtView, educationMainFrontView } from './ku-education-main-layout'
import { educationNew, educationNewEntryView, educationNewFrontView, educationNewRampView } from './ku-education-new-layout'
import { unchouUpper, unchouUpperCornerView, unchouUpperDoorView, unchouUpperInteriorView } from './ku-unchou-upper-layout'
import { unchouDoorView, unchouPorticoHeight, unchouPorticoView, unchouStreetView, unchouWestView } from './ku-unchou-layout'
import { cjCrossingWireView, cjHillRailView, cjUtilityView } from './ku-cj-utilities-layout'
import { cjNorthStreetView, cjNorthTerraceView } from './ku-cj-north'
import { bugaksanWallBendView, bugaksanWallFaceView } from './ku-bugaksan-wall-layout'
import { seyeongEndView, seyeongFrontView } from './ku-seyeong-layout'
import { libraryBikeCourtView, libraryBikeRackView } from './ku-library-bike-layout'
import { kuOldLawLandingLevel, kuOldLawRampView, kuOldLawView, libraryAccessibleParkingView, libraryWalkView, oldLawCrossingView, oldLawDoorView, oldLawLiftView, oldLawLobbyView, oldLawRoadView } from './ku-old-law-layout'
import { kuLawCafeSeatView, kuLawCafeStreetView, kuLawCafeView } from './ku-law-cafe-layout'
import { kuLawGateCourtView, kuLawGateStreetView } from './ku-law-rear-gate-layout'
import { sevenSeongbukDoorView, sevenSeongbukFloor, sevenSeongbukRoomView, sevenSeongbukStreetView } from './ku-seven-seongbuk-layout'
import { tStationAlleyView, tStationApronView, tStationBayView, tStationFloor, tStationName, tStationStreetView } from './ku-seongbuk-tstation-layout'
import { jongam45CornerView, jongam45CrossingView, jongam45Name, jongam45RampView, jongam45StreetView } from './ku-jongam45-layout'
import { youthEntryView, youthFloor, youthLobbyView, youthName, youthStreetView } from './ku-seongbuk-youth-layout'
import { dongbukGateView, dongbukRestView, dongbukStreetView, dongbukWalkView } from './ku-dongbuk-worksite-layout'
import { kamtFrontView, kamtName, kamtSouthView, kamtStreetView } from './ku-kamt-hall-layout'
import { jongam39EntranceView, jongam39MarkerView, jongam39StreetView } from './ku-jongam39-layout'
import { allermanCornerView, allermanDoorView, allermanFloor, allermanRoomView } from './ku-allerman-layout'
import { sungryeApproachView, sungryeBayView, sungryeBoothView, sungryePavementView, sungryeStopView } from './ku-sungrye-stop-layout'
import { kbJongamBranchView, kbJongamRecessView, kbJongamStreetView } from './ku-kb-jongam-layout'
import { gaeunsanNorthView, gaeunsanSouthView, gaeunsanWestView } from './ku-gaeunsan-junction-layout'
import { hansauDoorView, hansauFloor, hansauRoomView, yuseungJongamView, yuseungStreetView } from './ku-yuseung-layout'
import { kmartDoorView, kmartFloor, kmartRoomView, kmartStreetView } from './ku-wonhwa-layout'
import { jongamVillasAGate, jongamVillasAVista, jongamVillasBVista } from './ku-jongam-villas-layout'
import {
  achimDiningView, achimDoorView, achimEntryFloor, achimLowerView, achimLowerY,
  jungang13StreetView, muaDiningView, muaDoorView, muaEntryFloor,
} from './ku-jungang13-layout'
import { homeNCornerView, homeNEntranceView, homeNShopView } from './ku-home-n-layout'
import { bukaksan31EastView, bukaksan31SouthView, bukaksan31WestView } from './ku-bukaksan-31-crossing-layout'
import { bukaksan29NorthView, bukaksan29SouthView, bukaksan29WestView } from './ku-bukaksan-29-crossing-layout'
import { bukaksan2914EntryView, bukaksan2914StreetView } from './ku-bukaksan-29-14-layout'
import { mihakDoorView, mihakExteriorView, mihakPoleView } from './ku-mihak-layout'
import { godaeDiningDoorView, godaeDiningExteriorView, godaeDiningFloor, godaeDiningRoomView } from './ku-godae-dining-layout'
import { tljDoorView, tljFloor, tljRoomView, tljStreetView } from './ku-tlj-jongam-layout'
import { arttiDoorView, arttiExteriorView, arttiFloor, arttiRoomView } from './ku-cafe-artti-layout'
import { hongppaoEntryView, hongppaoRoadView, hongppaoStreetView } from './ku-hongppao-layout'
import { hairAndGunRoomView, pacemEntryView, pacemFloor, pacemRoomView } from './ku-dolchae-ii-layout'
import { dolchaeDoorView, dolchaeGsName, dolchaeStoreView, pacemExteriorView } from './ku-jongam-shopfronts-layout'
import { jongamJunctionBranchView, jongamJunctionHomeView, jongamJunctionRoadView } from './ku-jongam-junction-layout'
import { bukaksanDescentView, bukaksanLawHallView } from './ku-bukaksan-descent-layout'
import { kuLanguageApproachView, kuLanguageBusStopView, kuLanguageDoorLevel, kuLanguageDoorView } from './ku-language-center-access'
import { driveView, museumDriveView } from './ku-centennial-drive-layout'
import { eastVergeView } from './ku-plaza-east-layout'
import { cdlSection, campusB1, campusWorld, campusYaw, centennialB1, poscoEscalator, poscoBeltTravel, campusGateCamera, plazaBoard, campusGateSurveyView, campusHeading, campusLocal, campusPlazaView, campusStairSection, campusStairs, campusStairView, campusPatioHeight, campusStairTop, campusWalk } from './ku-campus-layout'
import type { createKuCampus } from './ku-campus'
import {
  businessBridgeDoor, businessExit, businessFloors, businessLift, businessLiftDestination, businessY, lowerBusinessLiftBlocks,
  hallSection, showBusinessUpper, walkBusinessRoute,
} from './ku-business-route'
import {
  ACESFilmicToneMapping, BackSide, Color, DirectionalLight, DoubleSide, EquirectangularReflectionMapping, FogExp2, HemisphereLight,
  Group, Mesh, PerspectiveCamera, Quaternion, RepeatWrapping, Scene, ShaderMaterial, SphereGeometry, SRGBColorSpace, TextureLoader,
  Vector2, Vector3, Vector4, WebGLRenderer, type Texture,
} from 'three'
import { kkachiRoadbed } from './kkachigogae-layout'
import { analyticsEnabled, onAnalyticsExit, track as trackEvent } from './features/analytics/client'
import { PlayMeter } from './features/analytics/play'
import { Geography, limit, type Mode, type Point, type WorldData } from './geo'
import { defaultRegion, districts, findRegion, type Region } from './regions'
import { gaeunsaObservations } from './gaeunsa-places'
import { chamsariObservations } from './chamsari-places'
import { anamObservations,scienceObservations,sciencePlaces } from './anam-places'
import { flightProgress, flightDuration, takeoffTarget, flightCeiling } from './flight-transition'
import { disposeWorld, setTreeTexture, flightCanopyFade } from './mesh-transfer'
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js'
import { streetLampLightPoints, streetLampReach, streetLamps } from './street-lamps'
import { prepareMeshes, type WorldBuildStage } from './world'
import {fetchSurvey,prefetchWorld} from './world-client'
import { startup } from './startup'
import {SceneWork} from './scene-work'
import {startupReadiness} from './startup-readiness'
import { bindDaejabo } from './features/daejabo'
import { nearEastNotices } from './ku-sci-f-layout'
import { nearGateNotices } from './ku-political-gate-layout'
import { democracyBoard, hanaBoard, nobelBoard, scienceGateBoard } from './features/guestbook/locations'
import { bindChatPanel } from './features/chat/chat-panel'
import { RideSession } from './ride-session'
import { RenderQuality, type Quality } from './render-quality'
import { MetroNavigation } from './metro-navigation'
import { Minimap } from './minimap'
import type { MapLandmark } from './map-drawing'
import { CameraControls } from './camera-controls'
import { TouchControls } from './touch-controls'
import { createVehicle } from './vehicle'
import { playerVehicleSpec } from './vehicle-catalog'
import { primeTraffic } from './traffic-preload'
import { createTraffic } from './traffic'
import {serviceTruck} from './gaeunsa-stop-layout'
import { textileFleet,textileParking } from './gaeunsa-west-layout'
import { prepareParking,addParkedVehicles,ParkedCar } from './parked-vehicles'
import { sobaCars,sobaFloor,sobaParkingLevel } from './ku-soba-layout'
import { createBusTraffic } from './bus-traffic'
import type { createNaksBungeoppang } from './naks-bungeoppang'
import type { createNaksLiteratureCart } from './naks-literature-cart'
import type { createBikeStations } from './bike-stations'
import { bikeStations } from './bike-station-layout'
import { RideAudio, type TrafficSound } from './ride-audio'
import { StreetReflection } from './street-reflection'
import { entranceFrame, stationSigns, streetStairAt } from './stations'
import { StreetMotion } from './street-motion'
import {prepareStorefrontAtlas,restoreStorefrontAtlases} from './storefront-atlas'
import trafficSignImage from './assets/traffic/plates.webp'
import { inheonAmbience } from './inheon-layout'
import type { PasserStep } from './pedestrians'
import { SunShadow } from './sun-shadow'
import { createMetroHall } from './metro-hall'
import { findNaksAccess, naksAccessCover, naksAccessPlan, naksBeltEnd, naksHallAngle, naksHallElevation, naksHallEntry, toNaksHall, toNaksStreet, type NaksAccess } from './naks-access-layout'
import { shopGlazingPrefix } from './naks-shop-layout'
import { canopyGlazingPrefix, naksExit8Label, naksWalkThroughExits } from './station-canopy-specs'
import { plazaTrees, plazaTreeAnchors } from './ku-plaza-trees'
import { dakjangPlaneFallback } from './ku-dakjang-layout'
import { naksPlaneTreeFallback, naksPlaneTrees } from './naks-station-layout'
import { officeView, memorialView, sadangParkView } from './civic-layout'
import { floorNames, isSadangPassage, streetEntries, type MetroStairs, type StationName, type StreetLevel } from './metro-layout'
import { atLift, liftFloors, liftPoint, type LiftRoute, type LiftStop } from './metro-lift-layout'
import { naksLiftDirection, naksLiftRoutes, naksStreetLift } from './naks-lift-layout'
import surfaceVertex from './surface.vert.glsl?raw'
import surfaceFragment from './surface.frag.glsl?raw'
import skyVertex from './sky.vert.glsl?raw'
import skyFragment from './sky.frag.glsl?raw'
import { formatNumber, formatUnit, localeSnapshot, onLocaleChange, t } from './i18n'
import { localizePlace } from './i18n/places'
import { setPlaceText } from './i18n/dom'

const element = <T extends HTMLElement>(id: string) => document.getElementById(id) as T
const canvas = element<HTMLCanvasElement>('scene')
const loading = element('loading')
const message = element('load-message')
const retry = element<HTMLButtonElement>('retry')
const spinner = loading.querySelector<HTMLElement>('.spinner')!
const place = element('place')
const metrics = element('metrics')
const metroButton = element<HTMLButtonElement>('metro')
const stairsButton = element<HTMLButtonElement>('metro-stairs')
const metroStatus = element('metro-status')
const roadName = element('road')
const speedLabel = element('speed')
const fpsLabel = element('fps')
const lightButton = element<HTMLButtonElement>('light')
const lightLabel = element('light-label')
const jumpButton=element<HTMLButtonElement>('jump')
const jump=new WalkJump()
let cameraJump=0
const flightControls=new FlightControls(element('flight-controls'))
const modeButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-mode]'))
const sceneButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-scene]'))
const mapDialog = element<HTMLDialogElement>('world-map')
const {dialog:libraryLiftMenu,buttons:libraryLiftButtons}=createLibraryLiftMenu(element('app'))
const mapOpeners = ['map-expand','map-toolbar'].map(id=>element<HTMLButtonElement>(id))
const minimap = new Minimap(element<HTMLCanvasElement>('minimap'), {
  dialog:mapDialog, canvas:element<HTMLCanvasElement>('world-map-canvas'),
  title:element('map-title'), legend:element('map-legend'),
  buttons:Array.from(mapDialog.querySelectorAll<HTMLButtonElement>('[data-map-action]')),
})
const soundButton = element<HTMLButtonElement>('sound')
const muteSound = element<HTMLButtonElement>('mute-sound')
const soundStatus = element('sound-status')
const effectsVolume = element<HTMLInputElement>('effects-volume')
const musicVolume = element<HTMLInputElement>('music-volume')
const audio = new RideAudio(refreshAudioControls)
const touch = new TouchControls(element('touch-controls'),() => audio.unlock())
const trafficSound: TrafficSound = {x:0,z:0,distance:Infinity,speed:0,heading:0}
const busSound: TrafficSound = {x:0,z:0,distance:Infinity,speed:0,heading:0,heavy:true}
let soundSurveyAt = -Infinity
let soundAltitude = 0, soundPaved = false
let collisionPressure = 0

type Lighting = keyof typeof presets
let lighting: Lighting = initialSeoulLighting(new Date())
const nextLighting: Record<Lighting,Lighting> = {day:'sunset',sunset:'night',night:'day'}
const environmentLighting: Record<Lighting,number> = {day:1.14,sunset:.88,night:.24}
const shadows = new SunShadow()
const uniforms = {
  sunDepth: { value: shadows.depth },
  studentDepth: { value: null as Texture|null },
  studentMatrix: { value: shadows.transform.clone() },
  studentShadows: { value: 0 },
  sunMatrix: { value: shadows.transform },
  directShadows: { value: 0 },
  grassTexture: { value: null as Texture | null },
  brickTexture: { value: null as Texture | null },
  asphaltSurface: { value: null as Texture | null },
  detailReady: { value: new Vector3() },
  streetLights: { value: Array.from({length:streetLampReach},()=>new Vector4()) },
  vehicleLight: { value: new Vector4() },
  headlights: { value: new Vector2() },
  reflectionCapture: { value: 0 },
  streetReflection: { value: null as Texture | null },
  streetReflectionReady: { value: 0 },
  sunDirection: { value: new Vector3() },
  fogColor: { value: new Color() },
  zenith: { value: new Color() },
  sunlight: { value: new Color() },
  day: { value: Number(presets[lighting].day) },
  kuPlaza: {value:0},
  clockSeconds: { value: 0 },
  trafficSignalStates:{value:null as Texture|null},
  clockMinute: { value: 0 },
  aerialTexture: { value: null as Texture | null },
  aerialExtent: { value: new Vector4() },
  aerialReady: { value: 0 },
  contactTexture: { value: null as Texture | null },
  contactReady: { value: 0 },
  storefrontAtlas: { value: null as Texture | null },
  storefrontRows: { value: 0 },
  trafficSignAtlas: { value: null as Texture | null },
  trafficSignRows: { value: 0 },
  asphaltTexture: { value: null as Texture | null },
  sidewalkTexture: { value: null as Texture | null },
  materialReady: { value: new Vector2() },
}
const sharedMaterial = new ShaderMaterial({
  side: DoubleSide, uniforms, vertexShader: surfaceVertex, fragmentShader: surfaceFragment,
})
const streetGlazing = new ShaderMaterial({
  defines:{GLASS_ONLY:1},
  side:DoubleSide, transparent:true, depthWrite:false, forceSinglePass:true,
  uniforms, vertexShader:surfaceVertex, fragmentShader:surfaceFragment,
})
const atmosphereMaterial = new ShaderMaterial({
  side: BackSide, uniforms, depthWrite: false, vertexShader: skyVertex, fragmentShader: skyFragment,
})
const scene = new Scene()
const fog = new FogExp2('#c0d0d8', .00054)
scene.fog = fog
const baseFov = worldFov
const cruiseSpeed = 22
const boostSpeed = 180 / 3.6
const camera = new PerspectiveCamera(baseFov, innerWidth / innerHeight, .20, worldFar)
const dome = new Mesh(new SphereGeometry(4560, 36, 20), atmosphereMaterial)
dome.frustumCulled = false
dome.renderOrder = -50
atmosphereMaterial.allowOverride=false
const streetReflection = new StreetReflection(dome,new ShaderMaterial({
  side:DoubleSide,uniforms,vertexShader:surfaceVertex,fragmentShader:surfaceFragment,defines:{CAPTURE_PASS:1},
}))
const sportsMirrors = new SportsMirrors()
const sunlight = new DirectionalLight('#ffe6bf',2.8)
const ambient = new HemisphereLight('#d5e7f5','#8b856e',1.2)
const vehicle = createVehicle()
const textures = new TextureLoader()
const defaultObservation = 'naks-exit5'
const regionObservations: Record<Region,string> = {nakseongdae:defaultObservation,'korea-university':'ku-main-gate'}
const campusTabs = document.querySelectorAll<HTMLButtonElement>('[data-campus-tab]')
const campusGroups = document.querySelectorAll<HTMLElement>('#places-panel [data-campus]')
let selectedCampus = 'humanities'
function showCampus(tab:string) {
  selectedCampus = tab
  for (const button of campusTabs) button.setAttribute('aria-pressed',String(button.dataset.campusTab===tab))
  for (const group of campusGroups) {
    const campus=group.dataset.campus
    group.hidden = campus==='shared' ? tab==='nakseongdae' : campus!==tab
  }
  element('places-panel').querySelector('.scene-links + .scene-links')?.scrollTo(0,0)
}
type ObservationPoint = {region:Region} & ({exit:string} | {
  camera:readonly number[]
  landmark?:readonly [number,number]
  title?:string
  label?:string
  pitch?:number
  zoom?:number
  flightHeight?:number
  campusLevel?:string
  floor?:(ground:(x:number,z:number)=>number)=>number
})

const observationPoints:Record<string,ObservationPoint> = {
  ...anamObservations,
  ...sciencePlaces,
  ...scienceObservations(new URLSearchParams(location.search).get('review')==='1'),
  ...chamsariObservations,
  ...gaeunsaObservations,
  'ku-future-front': {region:'korea-university',camera:kuFutureFrontView,title:'SK 미래관',pitch:-.42},
  'ku-future-oblique': {region:'korea-university',camera:kuFutureObliqueView,title:'SK미래관 · 중앙광장 사선',pitch:-.32},
  'ku-main-gate-survey': {region:'korea-university',camera:campusGateSurveyView,title:'고려대학교 정문 · 안암로에서'},
  'ku-democracy-guestbook': {region:'korea-university',camera:[...democracyBoard.view],title:'민주광장',pitch:-.08},
  'ku-sci-hana-guestbook': {region:'korea-university',camera:[...hanaBoard.view],title:'하나스퀘어',pitch:-.08},
  'ku-sci-gate-guestbook': {region:'korea-university',camera:[...scienceGateBoard.view],title:'자연계 정문',pitch:-.08},
  'ku-sci-guestbook': {region:'korea-university',camera:[...nobelBoard.view],title:'노벨광장',pitch:-.08},
  'ku-guestbook': {region:'korea-university',camera:[...campusWorld(plazaBoard.u,plazaBoard.v-4.2),campusHeading],title:'고려대학교 중앙광장',pitch:-.08},
  'ku-main-gate': {region:'korea-university',camera:campusGateCamera,title:'고려대학교 정문',label:'고려대학교'},
  'ku-central-plaza': {region:'korea-university',camera:[...campusPlazaView,campusHeading+.095],title:'고려대학교 중앙광장',label:'고려대학교'},
  'ku-plaza-west-court': {region:'korea-university',camera:[...campusWorld(-58.2,38.1),campusHeading+.32],title:'중앙광장 서쪽 테라스',campusLevel:campusStairSection,floor:()=>22.9,pitch:.11},
  'ku-plaza-east-court': {region:'korea-university',camera:[...campusWorld(55.5,38.1),campusHeading-.34],title:'중앙광장 동쪽 테라스',campusLevel:campusStairSection,floor:()=>22.9,pitch:.11},
  'ku-plaza-west-stairs': {region:'korea-university',camera:[...campusStairView(campusStairs[0]),campusHeading],title:'중앙광장 서쪽 지하 입구',pitch:.19,label:'고려대학교'},
  'ku-plaza-drive': {region:'korea-university',camera:driveView,title:'중앙광장 · 경영대 방면 진입 차로',pitch:.115},
  'ku-museum-drive': {region:'korea-university',camera:museumDriveView,title:'백주년기념관 · 정문 방향',pitch:.11},
  'ku-plaza-east-directory': {region:'korea-university',camera:eastVergeView,title:'중앙광장 동쪽 안내도',pitch:.169},
  'ku-plaza-east-stairs': {
    region:'korea-university',camera:[...campusWorld(54.77,39.97),campusHeading+.075],
    title:'중광지하 우측 입구',pitch:.064,campusLevel:campusStairSection,
    floor:ground=>campusPatioHeight(campusStairTop(campusStairs[1],ground)),
  },

  'ku-lyceum-atrium': {region:'korea-university',camera:atriumView(10.13,5.07,13.51,12.24),title:'라이시움 · 1층 서가',pitch:-.19,floor:()=>lyceumPorch.floor},
  'ku-lyceum-cafe': {region:'korea-university',camera:atriumView(12.44,7.68,16.14,11.24),title:'라이시움 · 계단 아래 카페',pitch:-.12,floor:()=>lyceumPorch.floor},
  'ku-lyceum-stair': {region:'korea-university',camera:atriumView(18.63,15.74,18.63,10),title:'라이시움 · 전시실 옆 계단',pitch:-.22,floor:()=>lyceumPorch.floor},
  'ku-lyceum-second': {region:'korea-university',camera:atriumView(16.88,15.8,17.72,10.4),title:'라이시움 · 2층 계단참',pitch:.09,floor:()=>flightHeight(2,0)},
  'ku-lyceum-third': {region:'korea-university',camera:lyceumUpperView,title:'라이시움 · 3층 출구',floor:()=>lyceumThird},
  'ku-lyceum-link': {region:'korea-university',camera:lyceumPassageView,title:'라이시움 · 경영관 연결 통로',floor:()=>lyceumThird},
  'ku-posco-lounge': {region:'korea-university',camera:poscoLoungeView,title:'LG-POSCO 경영관 · 2층 라운지',floor:()=>lyceumThird,pitch:-.06},
  'ku-posco-study': {region:'korea-university',camera:poscoStudyView,title:'LG-POSCO 경영관 · 창가 학습석',floor:()=>lyceumThird,pitch:.08},
  'ku-lyceum-posco': {region:'korea-university',camera:lyceumPoscoView,title:'LG-POSCO 경영관 · 2층 연결문',floor:()=>lyceumThird},
  'ku-lyceum-door': {region:'korea-university',camera:lyceumDoorView,title:'라이시움 · 고려대역 쪽 현관'},
  'ku-lyceum-lobby': {region:'korea-university',camera:lyceumLobbyView,title:'라이시움 · 1층 승강기 홀',floor:()=>lyceumPorch.floor},
  'ku-lyceum': {region:'korea-university',camera:[61,-37,-1.99],title:'라이시움 · 안암로 정면',pitch:-.15},
  'ku-lyceum-north': {region:'korea-university',camera:[75,-85,-1.58],title:'라이시움 · 북쪽 외벽',pitch:-.14},
  'ku-station-exit1': {region:'korea-university',camera:[-1.69,2.96,2.623],title:'고려대역 1번 출구',pitch:.29},
  'ku-exit1-bend': {region:'korea-university',camera:tigerBendView,title:'경영대 · 계단 위 보행로',pitch:.12},
  'ku-exit1-side': {region:'korea-university',camera:tigerStairView,title:'고려대역 1번 출구 · 석호상 옆 계단',pitch:-.1},
  'ku-exit1-descent': {region:'korea-university',camera:tigerDescentView,title:'경영대 · 고려대역 방향 계단',pitch:.39},
  'ku-exit1-foot': {region:'korea-university',camera:exitOneFootView,title:'고려대역 1번 출구 · 경사로 입구',pitch:.18},
  'ku-exit1-tiger': {region:'korea-university',camera:exitOneNoticeView,title:'고려대역 1번 출구 · 석호상',pitch:.56},
  'ku-exit1-business-walk': {region:'korea-university',camera:exitOneRouteView,title:'고려대역 1번 출구 · 경영대 오르막'},
  'ku-exit1-street-fixtures': {region:'korea-university',camera:exitOneStreetView,title:'고려대역 1번 출구 · 안암로 표지'},
  'ku-exit1-business-front': {region:'korea-university',camera:exitOneFrontView,title:'고려대역 1번 출구 · 안암로에서',pitch:-.22},
  'ku-exit1-business-stairs': {region:'korea-university',camera:exitOneStairsView,title:'LG-POSCO 경영관 옆 계단',pitch:-.17},
  'ku-museum-lift': {region:'korea-university',camera:museumLiftView,title:'백주년기념삼성관 · 승강기',floor:()=>museumFloor},
  'ku-museum-third': {region:'korea-university',camera:museumThirdView,title:'백주년기념삼성관 · 3층 회랑',pitch:.33,floor:()=>museumFloor+museumStops[2]},
  'ku-museum-fourth': {region:'korea-university',camera:museumFourthView,title:'백주년기념삼성관 · 4층 회랑',pitch:.21,floor:()=>museumFloor+museumStops[3]},
  'ku-museum-stair': {region:'korea-university',camera:galleryStartView,title:'백주년기념삼성관 · 중앙홀 계단',pitch:-.13,floor:()=>museumFloor},
  'ku-museum-benches': {region:'korea-university',camera:benchView,title:'백주년기념삼성관 · 2층 벤치',pitch:.08,floor:()=>galleryLevel},
  'ku-museum-gallery': {region:'korea-university',camera:galleryView,title:'백주년기념삼성관 · 2층 회랑',pitch:.19,floor:()=>galleryLevel},
  'ku-museum-rotunda': {region:'korea-university',camera:rotundaView,title:'백주년기념삼성관 · 중앙홀',pitch:-.39},
  'ku-museum-canopy': {region:'korea-university',camera:canopyView,title:'백주년기념삼성관 · 천창',pitch:-.91},
  'ku-museum-history': {region:'korea-university',camera:historyView,title:'백년사전시실 · 입구',pitch:.04},
  'ku-museum-east': {region:'korea-university',camera:museumStreetView,title:'백주년기념삼성관 · 동쪽 현관',pitch:-.46},
  'ku-museum-vestibule': {region:'korea-university',camera:museumInsideView,title:'백주년기념삼성관 · 방풍실',pitch:.06},
  'ku-crimson-store': {region:'korea-university',camera:storeStreetView,title:'백주년기념관 · 크림슨스토어',pitch:-.11},
  'ku-crimson-shelves': {region:'korea-university',camera:storeShelfView,title:'크림슨스토어 · 기념품',pitch:.08},
  'ku-crimson-counter': {region:'korea-university',camera:storeCounterView,title:'크림슨스토어 · 의류 매대',pitch:.14},
  'ku-centennial-booth': {region:'korea-university',camera:boothView,title:'백주년기념관 옆 · 정산 부스',pitch:.13},
  'ku-centennial-garage': {region:'korea-university',camera:centennialGarageView,title:'중앙광장 주차장 · 입구',pitch:.08},
  'ku-centennial-road': {region:'korea-university',camera:gateRoadView,title:'백주년기념관 · 경영대 방면',pitch:.11},
  'ku-exit1-crossing': {region:'korea-university',camera:bendCrossView,title:'경영대 진입부 · 횡단보도',pitch:.15},
  'ku-exit1-landing': {region:'korea-university',camera:bendStairView,title:'고려대역 방향 · 계단 위',pitch:.20},
  'ku-exit1-business-upper': {region:'korea-university',camera:exitOneUpperView,title:'경영대 보행자 진입부',pitch:.06},
  'ku-business-garden': {region:'korea-university',camera:businessGardenView,title:'경영본관 · 잔디광장',pitch:-.19},
  'ku-plaza-through': {region:'korea-university',camera:[...campusWorld(-97,88.7),campusHeading-Math.PI/2],title:'SK미래관 지하 1층',campusLevel:'SK미래관 지하 1층',floor:()=>campusB1},
  'ku-business-basement': {region:'korea-university',camera:[...campusWorld(243,90),campusHeading],title:businessBasement,campusLevel:businessBasement,floor:()=>lowerPassage.basement},
  'ku-business-honor': {region:'korea-university',camera:[...campusWorld(241.18,106.18),campusHeading+.44],title:businessReception,campusLevel:businessReception,floor:()=>businessEntry.floor},
  'ku-business-passage': {region:'korea-university',camera:[...campusWorld(182.5,64.6),campusHeading-Math.PI/2],title:businessFloors.lower,campusLevel:businessFloors.lower,floor:()=>businessY.transfer},
  'ku-business-return': {region:'korea-university',camera:[...campusWorld(243,111),campusHeading+Math.PI],title:businessReception,campusLevel:businessReception,floor:()=>businessEntry.floor,pitch:.29},
  'ku-business-lobby': {region:'korea-university',camera:[...campusWorld(245.71,110.42),campusHeading-.43],title:businessFloors.ground,campusLevel:businessFloors.ground,floor:()=>businessY.ground},
  'ku-business-startup': {region:'korea-university',camera:[...campusWorld(239.51,106.92),campusHeading+Math.PI],title:businessFloors.startup,campusLevel:businessFloors.startup,floor:()=>businessY.startup},
  'ku-business-lower-stair': {region:'korea-university',camera:[...campusWorld(242.4,110.63),campusHeading],title:businessFloors.steps,campusLevel:businessFloors.ground,floor:()=>businessY.ground,pitch:-.14},
  'ku-business-door': {region:'korea-university',camera:businessDoorView,title:'경영본관 · 중앙 현관',pitch:-.13},
  'ku-business-alley': {region:'korea-university',camera:[...campusWorld(170,79.02),campusHeading-Math.PI/2-.038],label:'LG-POSCO경영관 옆길',pitch:-.095},
  'ku-business-arch': {region:'korea-university',camera:[...campusWorld(217,76.35),campusHeading-Math.PI/2],label:'경영본관 옆길',pitch:-.17},
  'ku-business-main': {region:'korea-university',camera:[-77.4,-54.2,2.416],label:'경영본관',pitch:-.14},
  'ku-business': {region:'korea-university',camera:businessMainView,title:'경영본관',pitch:.001,zoom:1.066},
  'ku-centennial-junction': {region:'korea-university',camera:[...campusWorld(88.25,88.7),campusHeading-Math.PI/2],title:centennialB1,campusLevel:centennialB1,floor:()=>campusB1},
  'ku-cdl-entry': {region:'korea-university',camera:[...campusWorld(98.5,92.1),campusHeading],title:cdlSection,campusLevel:centennialB1,floor:()=>campusB1},
  'ku-cdl-reading': {region:'korea-university',camera:[...campusWorld(103.65,107.5),campusHeading-Math.PI/2-.32],title:cdlSection,campusLevel:cdlSection,floor:()=>campusB1,pitch:.08},
  'ku-cdl-stacks': {region:'korea-university',camera:[...campusWorld(121.97,107.76),campusHeading-Math.PI/2+.37],title:cdlSection,campusLevel:cdlSection,floor:()=>campusB1},
  'ku-centennial-escalator': {region:'korea-university',camera:[...campusWorld(145.8,66.65),campusHeading-Math.PI/2],title:centennialB1,campusLevel:centennialB1,floor:()=>campusB1,pitch:-.035},
  'ku-centennial-ride': {region:'korea-university',camera:[...campusWorld(poscoEscalator.start-.39,poscoEscalator.escalator.center),campusHeading-Math.PI/2],title:centennialB1,campusLevel:centennialB1,floor:()=>campusB1,pitch:-.20},
  'ku-posco-sixth': {region:'korea-university',camera:[...campusWorld(253.5,64.54),campusHeading-Math.PI/2],title:poscoSixth,campusLevel:poscoSixth,floor:()=>poscoSixthY},
  'ku-posco-faculty': {region:'korea-university',camera:[...campusWorld(227.25,64.54),campusHeading-Math.PI/2],title:poscoSixth,campusLevel:poscoSixth,floor:()=>poscoSixthY},
  'ku-posco-banquet': {region:'korea-university',camera:[...campusWorld(209.1,65.6),campusHeading+Math.PI],title:poscoHall,campusLevel:poscoSixth,floor:()=>poscoSixthY},
  'ku-posco-ahn': {region:'korea-university',camera:[...campusWorld(204.24,53),campusHeading-Math.PI/2+.08],title:poscoHall,campusLevel:poscoHall,floor:()=>poscoSixthY,pitch:.06},
  'ku-posco-upper-stair': {region:'korea-university',camera:[...campusWorld(190.52,68.77),campusHeading-Math.PI/2],title:poscoUpperStair,campusLevel:poscoUpperStair,floor:()=>businessY.upper,pitch:-.31},
  'ku-hyundai-posco': {region:'korea-university',camera:[...campusWorld(273.27,91),campusHeading+Math.PI],title:hyundaiSections[6],campusLevel:hyundaiSections[6],floor:()=>poscoSixthY},
  'ku-clc-stairs': {region:'korea-university',camera:[...campusWorld(clc.stairU,65.35),campusHeading+Math.PI],title:clc.stairs,campusLevel:poscoSecond,floor:()=>clcBottom},
  'ku-clc-door': {region:'korea-university',camera:[...campusWorld(clc.center,51.68),campusHeading],title:clc.hall,campusLevel:clc.hall,floor:()=>clc.y},
  'ku-clc-lounge': {region:'korea-university',camera:[...campusWorld(clc.center,54.53),campusHeading],title:clc.lounge,campusLevel:clc.lounge,floor:()=>clc.y,pitch:.025},
  'ku-clc-lab': {region:'korea-university',camera:[...campusWorld(clc.labCenters[0],50.29),campusHeading+Math.PI-.46],title:clc.lab,campusLevel:clc.lab,floor:()=>clc.y,pitch:.13},
  'ku-posco-class': {region:'korea-university',camera:[...campusWorld(lecture.center,lecture.front-11),campusHeading],title:poscoClass,campusLevel:poscoClass,floor:()=>lectureHeight(0,11),pitch:.12},
  'ku-posco-podium': {region:'korea-university',camera:[...campusWorld(lecture.center,lecture.front-.72),campusHeading+Math.PI],title:poscoClass,campusLevel:poscoClass,floor:()=>lecture.base},
  'ku-posco-class-door': {region:'korea-university',camera:[...campusWorld(lecture.center-6,65.72),campusHeading+Math.PI],title:poscoSecond,campusLevel:poscoSecond,floor:()=>poscoGalleryY(lecture.center-6)},
  'ku-posco-second': {region:'korea-university',camera:[...campusWorld(195.35,64.54),campusHeading-Math.PI/2],title:'LG-POSCO경영관 2층',campusLevel:poscoSecond,floor:()=>lyceumThird},
  'ku-posco-stair': {region:'korea-university',camera:[...campusWorld(183.6,65.38),campusHeading+Math.PI],title:businessFloors.lower,campusLevel:businessFloors.lower,floor:()=>businessY.transfer,pitch:-.28},
  'ku-hyundai-b1-entry': {region:'korea-university',camera:[...campusWorld(273.27,76),campusHeading],title:'현대자동차경영관 B1 입구',campusLevel:poscoHyundai,floor:()=>hyundaiLevels[2]},
  'ku-hyundai-b1-link': {region:'korea-university',camera:[...campusWorld(253.5,64.54),campusHeading-Math.PI/2],title:'현대자동차경영관 B1 연결부',campusLevel:poscoSecond,floor:()=>poscoGalleryY(253.5)},
  'ku-posco-lift': {region:'korea-university',camera:[...campusWorld(180.5,68.95),campusHeading-Math.PI/2],title:'LG-POSCO경영관 연결부',campusLevel:businessFloors.lower,floor:()=>businessY.transfer},
  'ku-business-link': {region:'korea-university',camera:[...campusWorld(244.1,69.2),campusHeading],title:'경영본관 연결통로',campusLevel:businessFloors.upper,floor:()=>businessY.upper},
  'ku-business-third-floor': {region:'korea-university',camera:[...campusWorld(businessBridgeDoor.center,132.3),campusHeading],title:businessFloors.lobby,campusLevel:businessFloors.lobby,floor:()=>businessY.lower},
  'ku-business-bridge': {region:'korea-university',camera:[...campusWorld(248.56,157.45),campusHeading+Math.PI],title:'경영본관 3층 구름다리',pitch:-.06},
  'ku-centennial': {region:'korea-university',camera:centennialStreetView,title:'백주년기념삼성관',pitch:-.224},
  'ku-centennial-front': {region:'korea-university',camera:centennialView(centennialFront,8.3),title:'백주년기념삼성관 정면 현관',pitch:-.19},
  'ku-centennial-rear': {region:'korea-university',camera:centennialView(centennialRear,9.0),title:'백주년기념삼성관 후문',pitch:-.19},
  'ku-centennial-side': {region:'korea-university',camera:centennialView(centennialSide,10.6),title:'백주년기념삼성관 옆문',pitch:-.18},
  'ku-posco-west-door': {region:'korea-university',camera:[...poscoWestPoint(poscoWestDoor,-2.55),Math.atan2(10.6,-10.9)],title:'LG-POSCO 경영관 · 서쪽 출입문'},
  'ku-posco-west': {region:'korea-university',camera:poscoWestView,title:'LG-POSCO경영관 서측 현관',pitch:-.41},
  'ku-posco-lane': {region:'korea-university',camera:[-43.19,23.29,-2.39],title:'백주년기념삼성관 옆길',pitch:-.08},
  'ku-posco-crossing': {region:'korea-university',camera:[-60.8,-3.64,-2.31],title:'백주년기념삼성관 옆길',pitch:.21},
  'ku-posco': {region:'korea-university',camera:frontView,label:'LG-POSCO경영관',pitch:-.20},
  'ku-posco-gate': {region:'korea-university',camera:portalView,label:'LG-POSCO경영관 정문',pitch:-.23},
  'ku-posco-corner': {region:'korea-university',camera:cornerView,label:'LG-POSCO경영관',pitch:-.29},
  'ku-posco-side': {region:'korea-university',camera:[-58.9,1.14,1.61],label:'LG-POSCO경영관',pitch:-.41},
  'ku-hyundai': {region:'korea-university',camera:[...campusWorld(280,59),campusHeading],label:'현대자동차경영관',pitch:-.46},
  'ku-hyundai-terrace': {region:'korea-university',camera:[...campusWorld(280,79.95),campusHeading-.98],title:'현대자동차경영관 현관',pitch:-.3,campusLevel:hyundaiSections[3],floor:()=>hyundaiLevels[3]},
  'ku-hyundai-study': {region:'korea-university',camera:[...campusWorld(268.5,114.62),campusHeading],title:'현대자동차경영관 B107',pitch:.08,campusLevel:hyundaiSections[2],floor:()=>hyundaiLevels[2]},
  'ku-hyundai-atrium': {region:'korea-university',camera:[...campusWorld(282.5,116.5),campusHeading+Math.PI],title:hyundaiSections[5],pitch:-.35,campusLevel:hyundaiSections[5],floor:()=>hyundaiLevels[5]},
  'ku-hyundai-namchon': {region:'korea-university',camera:[...campusWorld(283.63,133.74),campusHeading+Math.PI+.04],title:'현대자동차경영관 남촌라운지',pitch:.065,campusLevel:hyundaiSections[1],floor:()=>hyundaiLevels[1]},
  'ku-hyundai-b308': {region:'korea-university',camera:[...campusWorld(286,101.96),campusHeading+Math.PI],title:'현대자동차경영관 B308',campusLevel:hyundaiSections[0],floor:()=>hyundaiLevels[0]},
  'ku-hyundai-lecture': {region:'korea-university',camera:[...campusWorld(286,99.35),campusHeading+Math.PI],title:'구본능 강의실',pitch:.135,campusLevel:hyundaiSections[0],floor:()=>hyundaiLevels[0]+.54},
  'ku-hyundai-lee': {region:'korea-university',camera:[...campusWorld(279.92,117.17),campusHeading+Math.PI],title:'현대자동차경영관 이상일·이동섭홀',pitch:.19,campusLevel:hyundaiSections[0],floor:()=>hyundaiLevels[0]},
  'ku-hyundai-lockers': {region:'korea-university',camera:[...campusWorld(274.42,136.74),campusHeading-Math.PI/2+.19],title:'현대자동차경영관 사물함',campusLevel:hyundaiSections[0],floor:()=>hyundaiLevels[0]},
  'ku-hyundai-donors': {region:'korea-university',camera:[...campusWorld(269,88.46),campusHeading],title:hyundaiSections[3],pitch:.4,campusLevel:hyundaiSections[3],floor:()=>hyundaiLevels[3]},
  'ku-hyundai-lounge': {region:'korea-university',camera:[...campusWorld(291.8,96.7),campusHeading+Math.PI],title:'현대자동차경영관 학생라운지',campusLevel:hyundaiSections[4],floor:()=>hyundaiLevels[4]},
  'ku-hyundai-link2': {region:'korea-university',camera:[...campusWorld(268,97.5),campusHeading+Math.PI/2],title:hyundaiSections[4],campusLevel:hyundaiSections[4],floor:()=>hyundaiLevels[4]},
  'ku-hyundai-link4': {region:'korea-university',camera:[...campusWorld(268,97.5),campusHeading+Math.PI/2],title:hyundaiSections[6],campusLevel:hyundaiSections[6],floor:()=>hyundaiLevels[6]},
  'ku-business-fifth-stair': {region:'korea-university',camera:[...campusWorld(243.75,96.5),campusHeading],title:businessFloors.main,campusLevel:businessFloors.main,floor:()=>businessY.upper,pitch:-.25},
  'ku-hyundai-link': {region:'korea-university',camera:[...campusWorld(268,97.5),campusHeading+Math.PI/2],title:hyundaiSections[5],campusLevel:hyundaiSections[5],floor:()=>hyundaiLevels[5]},
  'ku-hyundai-trading': {region:'korea-university',camera:[...campusWorld(295,110.8),campusHeading+Math.PI/2-.18],title:'KUBS Trading Zone',pitch:.05,campusLevel:hyundaiSections[2],floor:()=>hyundaiLevels[2]},
  'ku-hyundai-piano': {region:'korea-university',camera:[...campusWorld(292,113.5),campusHeading+.8],title:'KUBS Trading Zone',pitch:.21,campusLevel:hyundaiSections[2],floor:()=>hyundaiLevels[2]},
  'ku-hyundai-kcc': {region:'korea-university',camera:[...campusWorld(280,118.27),campusHeading],title:'현대자동차경영관 KCC라운지',pitch:.055,campusLevel:hyundaiSections[2],floor:()=>hyundaiLevels[2]},
  'ku-hyundai-mentor': {region:'korea-university',camera:[...campusWorld(280.51,87.39),campusHeading],title:'현대자동차경영관 제자사랑라운지',pitch:.17,campusLevel:hyundaiSections[2],floor:()=>hyundaiLevels[2]},
  'ku-hyundai-kcc-stair': {region:'korea-university',camera:[...campusWorld(286.2,128),campusHeading],title:'KCC라운지 계단',campusLevel:hyundaiSections[2],floor:()=>hyundaiLevels[2]},
  'ku-hyundai-theater': {region:'korea-university',camera:[...campusWorld(292,91),campusHeading],title:hyundaiSections[3],pitch:.34,campusLevel:hyundaiSections[3],floor:()=>hyundaiLevels[3]},
  'ku-graduate-library': {region:'korea-university',camera:graduateTowerView,title:'중앙도서관 구관 · 석조탑',pitch:-.34},
  'ku-graduate-library-porch': {region:'korea-university',camera:graduatePorchView,title:'중앙도서관 구관 · 석조 현관',pitch:-.045},
  'ku-graduate-library-wing': {region:'korea-university',camera:graduateWingView,title:'중앙도서관 구관 · 열람실 입면',pitch:-.12},
  'ku-graduate-library-rear': {region:'korea-university',camera:graduateRearView,title:'중앙도서관 구관 · 서쪽 외벽',pitch:-.11},
  'ku-library': {region:'korea-university',camera:libraryEntryRoadView,label:'중앙도서관',pitch:-.31},
  'ku-library-entry': {region:'korea-university',camera:libraryEntryDoorView,title:'중앙도서관 신관 · 정문',pitch:-.06},
  'ku-library-lobby': {region:'korea-university',camera:libraryLobbyView,title:'중앙도서관 신관 · 1층 로비',pitch:.015},
  'ku-library-information': {region:'korea-university',camera:libraryLobbyDeskView,title:'중앙도서관 신관 · 인포메이션센터',pitch:.015},
  'ku-library-forest': {region:'korea-university',camera:libraryForestView,title:'중앙도서관 신관 · 포레스트존',pitch:.04},
  'ku-library-ocean': {region:'korea-university',camera:libraryOceanView,title:'중앙도서관 신관 · 오션존',pitch:.03},
  'ku-library-ocean-stairs': {region:'korea-university',camera:libraryOceanTiersView,title:'중앙도서관 신관 · 오션존 계단 좌석',pitch:.09},
  'ku-library-lift': {region:'korea-university',camera:libraryLiftView,title:'중앙도서관 신관 · 승강기',pitch:-.07},
  'ku-library-lift-fourth': {region:'korea-university',camera:libraryLiftView,floor:libraryFourthFloor,title:'중앙도서관 신관 · 4층 승강기',pitch:-.07},
  'ku-library-stairs': {region:'korea-university',camera:libraryStairView,title:'중앙도서관 신관 · 2층 계단',pitch:-.03},
  'ku-library-second': {region:'korea-university',camera:librarySecondView,floor:librarySecondFloor,title:'중앙도서관 신관 · 2층 제1자료실 입구',pitch:-.13},
  'ku-library-journals': {region:'korea-university',camera:libraryJournalView,floor:librarySecondFloor,title:'중앙도서관 신관 · 제1자료실',pitch:.035},
  'ku-library-third': {region:'korea-university',camera:libraryThirdView,floor:libraryThirdFloor,title:'중앙도서관 신관 · 3층 제2자료실',pitch:.025},
  'ku-library-fourth': {region:'korea-university',camera:libraryFourthView,floor:libraryFourthFloor,title:'중앙도서관 신관 · 4층 제3자료실',pitch:.025},
  'ku-library-cho': {region:'korea-university',camera:libraryChoView,floor:libraryFourthFloor,title:'중앙도서관 신관 · 조지훈 열람실',pitch:.09},
  'ku-library-west': {region:'korea-university',camera:libraryWestRoadView,title:'중앙도서관 신관 · 구 법학관 쪽 석조 입면',pitch:-.22},
  'ku-library-west-parking': {region:'korea-university',camera:libraryWestParkingView,title:'중앙도서관 신관 · 서측 장애인 주차구역',pitch:.07},
  'ku-library-west-aisle': {region:'korea-university',camera:libraryWestAisleView,title:'중앙도서관 신관 · 서측 진입로',pitch:.04},
  'ku-library-side': {region:'korea-university',camera:[-116.7,-164.8,-.37],title:'중앙도서관 · 북동측',pitch:-.11},
  'ku-library-walk': {region:'korea-university',camera:libraryWalkView,title:'중앙도서관 · 법학관 맞은편 보도',pitch:.03},
  'ku-library-parking': {region:'korea-university',camera:libraryAccessibleParkingView,title:'중앙도서관 · 장애인전용 주차구역',pitch:.28},
  'ku-library-bike-court': {region:'korea-university',camera:libraryBikeCourtView,title:'중앙도서관 뒤 · 자전거 보관소',pitch:-.09},
  'ku-library-bike-racks': {region:'korea-university',camera:libraryBikeRackView,title:'중앙도서관 뒤 · 자전거 거치대'},
  'ku-haesong': {region:'korea-university',camera:haesongFrontView,label:'해송법학도서관',pitch:-.207},
  'ku-haesong-entry': {region:'korea-university',camera:haesongEntryView,title:'해송법학도서관 · 출입구',pitch:-.09},
  'ku-haesong-court': {region:'korea-university',camera:haesongCourtView,title:'해송법학도서관 · 돌출부 아래',pitch:-.20},
  'ku-haesong-sunken': {region:'korea-university',camera:haesongStairView,title:'해송법학도서관 · 선큰 정원',pitch:.19},
  'ku-haesong-side': {region:'korea-university',camera:[-251,-66,2.32],title:'해송법학도서관 · 남서측',pitch:-.13},
  'ku-new-law-stairs': {region:'korea-university',camera:newLawStairView,title:'법학관 신관 · 동쪽 계단',pitch:-.12},
  'ku-new-law-landing': {region:'korea-university',camera:newLawUpperView,title:'법학관 신관 · 계단 상단',pitch:.13},
  'ku-asiatic': {region:'korea-university',camera:asiaticStreetView,title:'아세아문제연구원 · 도로 쪽',pitch:-.12},
  'ku-asiatic-door': {region:'korea-university',camera:asiaticDoorView,title:'아세아문제연구원 · 현관'},
  'ku-asiatic-ramp': {region:'korea-university',camera:asiaticRampView,title:'아세아문제연구원 · 진입 경사로',pitch:.04},
  'ku-asiatic-lobby': {region:'korea-university',camera:asiaticLobbyView,title:'아세아문제연구원 · 현관 안',floor:()=>asiaticFloor},
  'ku-law-oneway': {region:'korea-university',camera:lawRoadView,title:'중앙도서관 · 구 법학관 사이 일방통행로',pitch:.11},
  'ku-law-crosswalk': {region:'korea-university',camera:lawCrossingView,title:'구 법학관 앞 고원식 횡단보도',pitch:.17},
  'ku-law-crosswalk-reverse': {region:'korea-university',camera:lawReverseCrossingView,title:'구 법학관 앞 횡단보도 · 반대편',pitch:.17},
  'ku-old-law': {region:'korea-university',camera:kuOldLawView,label:'법학관 구관',pitch:-.12},
  'ku-old-law-road': {region:'korea-university',camera:oldLawRoadView,title:'법학관 구관 앞 · 일방통행로',pitch:.28},
  'ku-old-law-crossing': {region:'korea-university',camera:oldLawCrossingView,title:'법학관 구관 앞 · 고원식 횡단보도',pitch:.35},
  'ku-old-law-door': {region:'korea-university',camera:oldLawDoorView,title:'법학관 구관 · 현관',pitch:-.10,floor:()=>kuOldLawLandingLevel},
  'ku-old-law-lobby': {region:'korea-university',camera:oldLawLobbyView,title:'법학관 구관 · 1층 현관 안',floor:()=>kuOldLawLandingLevel},
  'ku-old-law-lift': {region:'korea-university',camera:oldLawLiftView,title:'법학관 구관 · 엘리베이터 타워',pitch:-.24},
  'ku-old-law-ramp': {region:'korea-university',camera:kuOldLawRampView,title:'법학관 구관 · 경사로'},
  'ku-law-gate': {region:'korea-university',camera:kuLawGateStreetView,label:'법대 후문',pitch:-.13},
  'ku-law-gate-court': {region:'korea-university',camera:kuLawGateCourtView,title:'법대 후문 · 교정 쪽',pitch:.055},
  'ku-law-cafe': {region:'korea-university',camera:kuLawCafeView,label:'투썸플레이스 고려대법학관점'},
  'ku-law-cafe-street': {region:'korea-university',camera:kuLawCafeStreetView,title:'투썸플레이스 고려대법학관점 · 거리 쪽',pitch:-.08},
  'ku-law-cafe-seats': {region:'korea-university',camera:kuLawCafeSeatView,title:'투썸플레이스 고려대법학관점 · 실내'},
  'ku-cj-lobby-entrance': {region:'korea-university',camera:cjLobbyEntryView,title:'CJ법학관 · 1층 출입구',pitch:-.11},
  'ku-cj-lobby': {region:'korea-university',camera:cjLobbyRoomView,title:'CJ법학관 · 김·장 라운지',floor:()=>cjLobbyFloor},
  'ku-sports-center': {region:'korea-university',camera:sportsExteriorView,title:'체육생활관 · 2026년 외관',pitch:-.29},
  'ku-sports-center-entry': {region:'korea-university',camera:sportsEntryView,title:'체육생활관 · 주출입구',pitch:-.16},
  'ku-sports-center-lobby': {region:'korea-university',camera:sportsLobbyView,title:'체육생활관 · 1층 로비',floor:()=>sportsCenter.floor,pitch:-.08},
  'ku-sports-center-hall': {region:'korea-university',camera:sportsClubHallView,title:'체육생활관 · 1층 동아리실 복도',floor:()=>sportsCenter.floor,pitch:-.06},
  'ku-sports-center-judo': {region:'korea-university',camera:sportsJudoView,title:'체육생활관 · 유도부',floor:()=>sportsCenter.floor,pitch:-.15},
  'ku-sports-center-football': {region:'korea-university',camera:sportsFootballView,title:'체육생활관 · 미식축구부',floor:()=>sportsCenter.floor,pitch:-.11},
  'ku-sports-center-kendo': {region:'korea-university',camera:sportsKendoView,title:'체육생활관 · 검도부',floor:()=>sportsCenter.floor,pitch:-.13},
  'ku-sports-center-fencing': {region:'korea-university',camera:sportsFencingView,title:'체육생활관 · 펜싱부',floor:()=>sportsCenter.floor,pitch:-.13},
  'ku-sports-center-weights': {region:'korea-university',camera:sportsWeightsView,title:'체육생활관 · 역도부',floor:()=>sportsCenter.floor,pitch:-.12},
  'ku-sports-center-men-wash': {region:'korea-university',camera:sportsMenWashView,title:'체육생활관 · 1층 남자 세면 공간',floor:()=>sportsWashFloors[0],pitch:.29},
  'ku-sports-center-men-shower': {region:'korea-university',camera:sportsMenShowerView,title:'체육생활관 · 1층 남자 샤워실',floor:()=>sportsWashFloors[0],pitch:.092},
  'ku-sports-center-women-wash': {region:'korea-university',camera:sportsWomenWashView,title:'체육생활관 · 2층 여자 세면 공간',floor:()=>sportsWashFloors[1],pitch:.29},
  'ku-sports-center-women-shower': {region:'korea-university',camera:sportsWomenShowerView,title:'체육생활관 · 2층 여자 샤워실',floor:()=>sportsWashFloors[1],pitch:.092},
  'ku-sports-center-lockers': {region:'korea-university',camera:sportsLockerView,title:'체육생활관 · 1층 역도부 락커룸',floor:()=>sportsCenter.floor,pitch:.04},
  'ku-sports-center-weights-office': {region:'korea-university',camera:sportsWeightsOfficeView,title:'체육생활관 · 1층 역도부 사무실',floor:()=>sportsCenter.floor,pitch:.09},
  'ku-sports-center-maintenance': {region:'korea-university',camera:sportsMaintenanceView,title:'체육생활관 · 1층 미화원 대기실',floor:()=>sportsCenter.floor,pitch:.08},
  'ku-sports-center-department': {region:'korea-university',camera:sportsDepartmentView,title:'체육생활관 · 2층 체육교육과 사무실',floor:()=>sportsCenter.secondFloor,pitch:.05},
  'ku-sports-center-department-storage': {region:'korea-university',camera:sportsDepartmentStorageView,title:'체육생활관 · 2층 창고 2',floor:()=>sportsCenter.secondFloor,pitch:.07},
  'ku-sports-center-instructor': {region:'korea-university',camera:sportsInstructorView,title:'체육생활관 · 2층 교강사 화장실',floor:()=>sportsCenter.secondFloor+.07,pitch:.32},
  'ku-sports-center-dance': {region:'korea-university',camera:sportsDanceView,title:'체육생활관 · 2층 무용실',floor:()=>sportsCenter.secondFloor+sportsDance.elevation,pitch:-.12},
  'ku-sports-center-fitness': {region:'korea-university',camera:sportsFitnessView,title:'체육생활관 · 3층 피트니스실',floor:()=>sportsThirdFloor+sportsFitness.elevation,pitch:-.12},
  'ku-sports-center-level-three': {region:'korea-university',camera:sportsLevelThreeView,title:'체육생활관 · 3층 복도',floor:()=>sportsThirdFloor,pitch:-.10},
  'ku-sports-center-research': {region:'korea-university',camera:sportsResearchView,title:'체육생활관 · 3층 운동생체역학연구실',floor:()=>sportsThirdFloor,pitch:-.12},
  'ku-sports-center-seminar': {region:'korea-university',camera:sportsSeminarView,title:'체육생활관 · 3층 세미나실',floor:()=>sportsThirdFloor,pitch:-.11},
  'ku-sports-center-gym': {region:'korea-university',camera:sportsGymView,title:'체육생활관 · 2층 실내 농구장',floor:()=>sportsCenter.secondFloor,pitch:-.04},
  'ku-education-main': {region:'korea-university',camera:educationMainFrontView,title:'사범대학 본관 · 정면과 주차면',pitch:-.28},
  'ku-education-main-court': {region:'korea-university',camera:educationMainCourtView,title:'사범대학 본관 · 현관 계단',pitch:-.17},
  'ku-education-main-bridge': {region:'korea-university',camera:educationMainBridgeView,title:'사범대학 본관 · 신관 연결부',pitch:-.28},
  'ku-education-new': {region:'korea-university',camera:educationNewFrontView,title:'사범대학 신관 · 정면',pitch:-.29},
  'ku-education-new-ramp': {region:'korea-university',camera:educationNewRampView,title:'사범대학 신관 · 경사로와 연결 통로',pitch:-.22},
  'ku-education-new-entry': {region:'korea-university',camera:educationNewEntryView,title:'사범대학 신관 · 주출입구 안쪽',floor:()=>educationNew.floor,pitch:0},
  'ku-unchou-upper': {region:'korea-university',camera:unchouUpperCornerView,title:'운초우선교육관 · 4층 주출입구',pitch:-.32},
  'ku-unchou-upper-door': {region:'korea-university',camera:unchouUpperDoorView,title:'운초우선교육관 · 캠퍼스 쪽 유리문',pitch:-.09},
  'ku-unchou-upper-foyer': {region:'korea-university',camera:unchouUpperInteriorView,title:'운초우선교육관 · 4층 현관',floor:()=>unchouUpper.floor,pitch:-.07},
  'ku-unchou-west': {region:'korea-university',camera:unchouWestView,title:'운초우선교육관 · 북서쪽 기둥과 외벽',pitch:-.61},
  'ku-unchou-street': {region:'korea-university',camera:unchouStreetView,title:'운초우선교육관 · 북악산로 외벽',pitch:-.33},
  'ku-unchou-portico': {region:'korea-university',camera:unchouPorticoView,title:'운초우선교육관 · 북악산로 출입구',pitch:-.23},
  'ku-unchou-door': {region:'korea-university',camera:unchouDoorView,title:'운초우선교육관 · 필로티 유리문',floor:()=>unchouPorticoHeight(3.53,3.31),pitch:-.07},
  'ku-cj-utilities': {region:'korea-university',camera:cjUtilityView,title:'CJ법학관 · 전주와 정류장 표지',pitch:-.19},
  'ku-cj-crossing-wires': {region:'korea-university',camera:cjCrossingWireView,title:'법대 후문 · 북악산로 가공선',pitch:-.21},
  'ku-cj-hill-rail': {region:'korea-university',camera:cjHillRailView,title:'북악산로 · 가공선과 경사면 난간',pitch:-.15},
  'ku-cj-north-street': {region:'korea-university',camera:cjNorthStreetView,title:'CJ법학관 · 북악산로27길에서 본 북쪽 외벽',pitch:-.49},
  'ku-cj-north-terrace': {region:'korea-university',camera:cjNorthTerraceView,title:'CJ법학관 · 북악산로 쪽 석재와 유리창',pitch:-.34},
  'ku-law-garage': {region:'korea-university',camera:garageView,title:'법학관 신관 · 주차장 출입구',pitch:.225},
  'ku-law-garage-side': {region:'korea-university',camera:garageReverseView,title:'법후 · 신관 주차장 옆 보도',pitch:.115},
  'ku-law-approach': {region:'korea-university',camera:[-215.35,-156.9,.785],title:'법대 후문 · 신관 앞 보행로',pitch:.18},
  'ku-law-barrier': {region:'korea-university',camera:[-204.64,-146.76,-2.356],title:'CJ법학관 · 차단기와 신관 계단',pitch:.15},
  'ku-law-oneway-cj': {region:'korea-university',camera:[-193.55,-137.19,-2.304],title:'CJ법학관 · 법후 방면',pitch:.13},
  'ku-cj-law': {region:'korea-university',camera:[-193.55,-137.19,2.764],title:'법대 후문 · CJ법학관',pitch:-.17},
  'ku-language-center': {region:'korea-university',camera:[-223,-200,-1.68],label:'한국어교육관',pitch:-.06},
  'ku-language-center-stairs': {region:'korea-university',camera:kuLanguageApproachView,label:'한국어교육관 연결 계단',pitch:.09},
  'ku-language-center-door': {region:'korea-university',camera:kuLanguageDoorView,title:'한국어교육관 · 3층 출입구',pitch:-.06,floor:()=>kuLanguageDoorLevel},
  'ku-language-center-stop': {region:'korea-university',camera:kuLanguageBusStopView,title:'법대 후문 · 한국어교육관입구 정류장',pitch:.14},
  'ku-law-crossing': {region:'korea-university',camera:[-218.6,-176.4,-2.88],title:'법대 후문 · 북악산로 횡단보도',pitch:.18},
  'ku-bukaksan-descent': {region:'korea-university',camera:bukaksanDescentView,title:'북악산로 · 종암동 내리막',pitch:-.08},
  'ku-jongam-alley': {region:'korea-university',camera:[-206.30,-211.86,Math.PI],title:'북악산로27길 · 종암동 주택가',pitch:-.26},
  'ku-jongam-junction': {region:'korea-university',camera:jongamJunctionRoadView,title:'북악산로27길 · 종암로5길 갈림길',pitch:-.10},
  'ku-jongam-junction-front': {region:'korea-university',camera:jongamJunctionBranchView,title:'종암로5길 · 갈림길 도로 표지',pitch:-.13},
  'ku-jongam-junction-home': {region:'korea-university',camera:jongamJunctionHomeView,title:'종암로5길 · 갈림길 벽돌 주택',pitch:-.26},
  'ku-dolchae': {region:'korea-university',camera:dolchaeStoreView,title:dolchaeGsName,pitch:-.12},
  'ku-dolchae-door': {region:'korea-university',camera:dolchaeDoorView,title:'GS25 고대종암점 · 출입구',pitch:-.03},
  'ku-pacem-door': {region:'korea-university',camera:pacemEntryView,title:'돌채Ⅱ · 지하 상가 출입구',pitch:-.06},
  'ku-tstation': {region:'korea-university',camera:tStationStreetView,title:tStationName,pitch:-.105},
  'ku-tstation-apron': {region:'korea-university',camera:tStationApronView,title:'티스테이션 성북점 · 종암로 정면',pitch:-.20},
  'ku-tstation-alley': {region:'korea-university',camera:tStationAlleyView,title:'티스테이션 성북점 · 종암로6길',pitch:-.12},
  'ku-tstation-bay': {region:'korea-university',camera:tStationBayView,title:'티스테이션 성북점 · 정비 베이',floor:tStationFloor,pitch:.02},
  'ku-jongam-45': {region:'korea-university',camera:jongam45StreetView,title:jongam45Name,pitch:-.03},
  'ku-jongam-45-ramp': {region:'korea-university',camera:jongam45RampView,title:'종암로 45 · 정면 경사로',pitch:.08},
  'ku-jongam-5gil-crossing': {region:'korea-university',camera:jongam45CrossingView,title:'종암로5길 · 어린이보호구역 횡단보도',pitch:.20},
  'ku-jongam-5gil-corner': {region:'korea-university',camera:jongam45CornerView,title:'종암로5길 · 골목 입구',pitch:.11},
  'ku-seongbuk-youth': {region:'korea-university',camera:youthStreetView,title:youthName,pitch:-.45},
  'ku-seongbuk-youth-door': {region:'korea-university',camera:youthEntryView,title:'서울청년센터 성북 · 출입구',pitch:-.07},
  'ku-seongbuk-youth-lobby': {region:'korea-university',camera:youthLobbyView,title:'서울청년센터 성북 · 1층 안내 공간',floor:youthFloor},
  'ku-dongbuk-site': {region:'korea-university',camera:dongbukStreetView,title:'종암로 · 동북선 공사 구간',pitch:-.06},
  'ku-dongbuk-gate': {region:'korea-university',camera:dongbukGateView,title:'동북선 공사 구간 · 차량 출입구',pitch:-.11},
  'ku-dongbuk-rest': {region:'korea-university',camera:dongbukRestView,title:'종암로 · 공사 구간 옆 쉼터',pitch:.06},
  'ku-dongbuk-sidewalk': {region:'korea-university',camera:dongbukWalkView,title:'동북선 공사 구간 · 북쪽 보도',pitch:.06},
  'ku-kamt-hall': {region:'korea-university',camera:kamtStreetView,title:kamtName,pitch:-.28},
  'ku-kamt-hall-south': {region:'korea-university',camera:kamtSouthView,title:'대한임상병리사협회회관 · 남동쪽',pitch:-.37},
  'ku-kamt-hall-front': {region:'korea-university',camera:kamtFrontView,title:'대한임상병리사협회회관 · 정면',pitch:-.10},
  'ku-jongam-39': {region:'korea-university',camera:jongam39StreetView,title:'종암로 39 · 올리브원룸텔',pitch:-.32},
  'ku-jongam-39-entry': {region:'korea-university',camera:jongam39EntranceView,title:'종암로 39 · 출입구',pitch:-.09},
  'ku-bukbawi-marker': {region:'korea-university',camera:jongam39MarkerView,title:'북바위 전답터 표지석',pitch:.46},
  'ku-allerman': {region:'korea-university',camera:allermanCornerView,title:'종암로 37 · 알레르망 종암점',pitch:-.31},
  'ku-allerman-door': {region:'korea-university',camera:allermanDoorView,title:'알레르망 종암점 · 출입구',pitch:-.10},
  'ku-allerman-room': {region:'korea-university',camera:allermanRoomView,title:'알레르망 종암점 · 침구 매장',floor:allermanFloor},
  'ku-sungrye-stop': {region:'korea-university',camera:sungryeStopView,title:'숭례초등학교 정류장 · 08155',pitch:-.04},
  'ku-sungrye-pavement': {region:'korea-university',camera:sungryePavementView,title:'숭례초등학교 정류장 · 보도',pitch:.03},
  'ku-sungrye-approach': {region:'korea-university',camera:sungryeApproachView,title:'종암로 · 숭례초등학교 보호구역 진입',pitch:.09},
  'ku-sungrye-booth': {region:'korea-university',camera:sungryeBoothView,title:'종암로 · 정류장 남쪽 보도',pitch:.07},
  'ku-sungrye-bay': {region:'korea-university',camera:sungryeBayView,title:'숭례초등학교 정류장 · 승차 구역',pitch:.10},
  'ku-kb-jongam': {region:'korea-university',camera:kbJongamStreetView,title:'종암로 44 · KB국민은행 종암센터',pitch:-.26},
  'ku-kb-jongam-recess': {region:'korea-university',camera:kbJongamRecessView,title:'KB국민은행 종암센터 · 중앙 계단',pitch:-.13},
  'ku-kb-jongam-branch': {region:'korea-university',camera:kbJongamBranchView,title:'KB국민은행 · 종암동지점',pitch:-.12},
  'ku-gaeunsan-junction-north': {region:'korea-university',camera:gaeunsanNorthView,title:'개운산입구 교차로 · 종암로 남향',pitch:.12},
  'ku-gaeunsan-junction-south': {region:'korea-university',camera:gaeunsanSouthView,title:'개운산입구 교차로 · 종암로 북향',pitch:.10},
  'ku-gaeunsan-junction-west': {region:'korea-university',camera:gaeunsanWestView,title:'개운산입구 교차로 · 종암로3길',pitch:.16},
  'ku-yuseung': {region:'korea-university',camera:yuseungStreetView,title:'종암로3길 3 · 유승빌딩',pitch:-.39},
  'ku-yuseung-jongam': {region:'korea-university',camera:yuseungJongamView,title:'유승빌딩 · 종암로 정면',pitch:-.30},
  'ku-hansau-door': {region:'korea-university',camera:hansauDoorView,title:'수한사우손두부 · 출입구',pitch:-.12},
  'ku-hansau-room': {region:'korea-university',camera:hansauRoomView,title:'수한사우손두부 · 식당',floor:hansauFloor},
  'ku-wonhwa': {region:'korea-university',camera:kmartStreetView,title:'종암로3길 7 · 원화빌딩',pitch:-.45},
  'ku-kmart-door': {region:'korea-university',camera:kmartDoorView,title:'성북K마트 · 출입구',pitch:-.16},
  'ku-kmart-room': {region:'korea-university',camera:kmartRoomView,title:'성북K마트 · 매장',floor:kmartFloor},
  'ku-jongam-villa-a': {region:'korea-university',camera:jongamVillasAVista,title:'중앙하이츠종암빌라 · A동',pitch:-.14},
  'ku-jongam-villa-b': {region:'korea-university',camera:jongamVillasBVista,title:'중앙하이츠종암빌라 · B동',pitch:-.18},
  'ku-jongam-villa-gate': {region:'korea-university',camera:jongamVillasAGate,title:'중앙하이츠종암빌라 · A동 출입 계단',pitch:-.03},
  'ku-jungang-13': {region:'korea-university',camera:jungang13StreetView,title:'종암로3길 13 · 중앙빌딩',pitch:-.423},
  'ku-mua-door': {region:'korea-university',camera:muaDoorView,title:'무아국수집 · 출입구',pitch:-.13},
  'ku-mua-dining': {region:'korea-university',camera:muaDiningView,title:'무아국수집 · 매장',floor:muaEntryFloor},
  'ku-achim-door': {region:'korea-university',camera:achimDoorView,title:'아침바다 · 출입구',pitch:-.13},
  'ku-achim-dining': {region:'korea-university',camera:achimDiningView,title:'아침바다 · 1층',floor:achimEntryFloor},
  'ku-achim-b1': {region:'korea-university',camera:achimLowerView,title:'아침바다 · 지하 단체석',floor:terrain=>achimEntryFloor(terrain)+achimLowerY},
  'ku-home-n': {region:'korea-university',camera:homeNCornerView,title:'북악산로31길 22 · homeN',pitch:-.435},
  'ku-home-n-entry': {region:'korea-university',camera:homeNEntranceView,title:'homeN · 주거 출입구',pitch:-.09},
  'ku-home-n-pilates': {region:'korea-university',camera:homeNShopView,title:'뉴욕클래식필라테스 · 정면',pitch:-.14},
  'ku-bukaksan-31-west': {region:'korea-university',camera:bukaksan31WestView,title:'북악산로31길 교차로 · 서쪽',pitch:-.16},
  'ku-bukaksan-31-east': {region:'korea-university',camera:bukaksan31EastView,title:'북악산로31길 교차로 · 동쪽',pitch:-.15},
  'ku-bukaksan-31-south': {region:'korea-university',camera:bukaksan31SouthView,title:'북악산로31길 교차로 · 남쪽',pitch:-.12},
  'ku-tlj-jongam': {region:'korea-university',camera:tljStreetView,title:'종암로3길 18 · 낙원빌딩',pitch:-.405},
  'ku-tlj-jongam-door': {region:'korea-university',camera:tljDoorView,title:'뚜레쥬르 종암점 · 출입구',pitch:-.13},
  'ku-tlj-jongam-room': {region:'korea-university',camera:tljRoomView,title:'뚜레쥬르 종암점 · 매장',floor:()=>tljFloor},
  'ku-seven-seongbuk': {region:'korea-university',camera:sevenSeongbukStreetView,title:'북악산로29길 24 · 세븐일레븐 성북고대점',pitch:-.28},
  'ku-seven-seongbuk-door': {region:'korea-university',camera:sevenSeongbukDoorView,title:'세븐일레븐 성북고대점 · 출입구',pitch:-.09},
  'ku-seven-seongbuk-room': {region:'korea-university',camera:sevenSeongbukRoomView,title:'세븐일레븐 성북고대점 · 매장',floor:()=>sevenSeongbukFloor},
  'ku-bukaksan-29-crossing': {region:'korea-university',camera:bukaksan29SouthView,title:'북악산로29길 · 종암로3길 교차로 남쪽',pitch:.22},
  'ku-bukaksan-29-crossing-west': {region:'korea-university',camera:bukaksan29WestView,title:'종암로3길 · 북악산로29길 교차로 서쪽',pitch:.26},
  'ku-bukaksan-29-crossing-north': {region:'korea-university',camera:bukaksan29NorthView,title:'북악산로29길 · 종암로3길 교차로 북쪽',pitch:.27},
  'ku-bukaksan-29-14': {region:'korea-university',camera:bukaksan2914StreetView,title:'북악산로29길 14',pitch:-.37},
  'ku-bukaksan-29-14-door': {region:'korea-university',camera:bukaksan2914EntryView,title:'북악산로29길 14 · 공동현관',pitch:-.02},
  'ku-mihak': {region:'korea-university',camera:mihakExteriorView,title:'북악산로29길 12 · 미학',pitch:-.40},
  'ku-mihak-door': {region:'korea-university',camera:mihakDoorView,title:'미학 · 공동현관',pitch:-.04},
  'ku-mihak-poles': {region:'korea-university',camera:mihakPoleView,title:'북악산로29길 · 견인지역 표지와 전신주',pitch:-.22},
  'ku-godae-dining': {region:'korea-university',camera:godaeDiningExteriorView,title:'북악산로29길 10 · 고대식당',pitch:-.41},
  'ku-godae-dining-door': {region:'korea-university',camera:godaeDiningDoorView,title:'고대식당 · 출입구',pitch:-.08},
  'ku-godae-dining-room': {region:'korea-university',camera:godaeDiningRoomView,title:'고대식당 · 식사 공간',floor:()=>godaeDiningFloor},
  'ku-artti': {region:'korea-university',camera:arttiExteriorView,title:'북악산로29길 6 · 카페아띠',pitch:-.32},
  'ku-artti-door': {region:'korea-university',camera:arttiDoorView,title:'카페아띠 · 출입구',pitch:-.09},
  'ku-artti-room': {region:'korea-university',camera:arttiRoomView,title:'카페아띠 · 홀',floor:()=>arttiFloor},
  'ku-hongppao': {region:'korea-university',camera:hongppaoStreetView,title:'북악산로29길 7 · 홍빠오',pitch:-.39},
  'ku-hongppao-road': {region:'korea-university',camera:hongppaoRoadView,title:'북악산로29길 · 안심귀갓길 노면 표시',pitch:.32},
  'ku-hongppao-door': {region:'korea-university',camera:hongppaoEntryView,title:'홍빠오 · 출입구',pitch:-.08},
  'ku-hair-and-gun': {region:'korea-university',camera:hairAndGunRoomView,title:'헤어앤건 · 지하 1층',floor:()=>pacemFloor},
  'ku-pacem-room': {region:'korea-university',camera:pacemRoomView,title:'파쳄플라워 · 지하 1층',floor:()=>pacemFloor},
  'ku-pacem-flower': {region:'korea-university',camera:pacemExteriorView,title:'북악산로27길 12 · 파쳄플라워 간판',pitch:-.23},
  'ku-jongam-alley-wall': {region:'korea-university',camera:[-211.25,-214.42,-.20],title:'북악산로27길 · 한국어교육관 옹벽',pitch:-.10},
  'ku-bukaksan-cj': {region:'korea-university',camera:bukaksanLawHallView,title:'CJ법학관 · 북악산로 외벽',pitch:-.20},
  'ku-bugaksan-wall-bend': {region:'korea-university',camera:bugaksanWallBendView,title:'북악산로27길 · 굽은 길의 옹벽',pitch:-.19},
  'ku-bugaksan-wall-face': {region:'korea-university',camera:bugaksanWallFaceView,title:'북악산로27길 · 담쟁이 옹벽과 난간',pitch:-.31},
  'ku-seyeong-front': {region:'korea-university',camera:seyeongFrontView,title:'세영아트빌 · 북악산로27길 외관',pitch:-.22},
  'ku-seyeong-end': {region:'korea-university',camera:seyeongEndView,title:'세영아트빌 · 남쪽 외벽',pitch:-.36},
  'ku-language-center-east': {region:'korea-university',camera:[-220,-217,-1.63],title:'한국어교육관 · 동쪽 외벽',pitch:-.17},
  'ku-jongam-corner': {region:'korea-university',camera:jongamCornerView,title:'종암로 2·2-1 · GS25 고려대역점과 루루반점',pitch:-.12},
  'ku-jongam-gs-door': {region:'korea-university',camera:stationGsDoorView,title:'GS25 고려대역점 출입문'},
  'ku-jongam-ruru-door': {region:'korea-university',camera:ruruDoorView,title:'루루반점 출입문'},
  'ku-gosanja-shops': {region:'korea-university',camera:gosanjaShopsView,title:'고산자로 572 · 문홍마트와 구두수선점',pitch:.02},
  'ku-gosanja-mart-door': {region:'korea-university',camera:gosanjaMartEntryView,title:'문홍마트 출입문'},
  'ku-gosanja-shoe-door': {region:'korea-university',camera:gosanjaShoeEntryView,title:'명품 구두 수선 출입문'},
  'ku-jongam-coffee': {region:'korea-university',camera:kuJongamCoffeeView,label:'스타벅스 종암DT점',pitch:-.12},
  'ku-jongam-coffee-door': {region:'korea-university',camera:kuJongamCoffeeDoorView,title:'스타벅스 종암DT점 · 출입문'},
  'ku-jongam-coffee-drive': {region:'korea-university',camera:kuJongamCoffeeDriveView,title:'스타벅스 종암DT점 · 드라이브스루'},
  'ku-crimson-dining-entrance': {region:'korea-university',camera:crimsonEntranceView,title:'크림슨 다이닝 · 유리 피라미드 입구',pitch:-.02},
  'ku-crimson-dining': {region:'korea-university',camera:crimsonDiningView,title:'교우회관 · 크림슨 다이닝',floor:crimsonFloor},
  'ku-crimson-dining-counters': {region:'korea-university',camera:crimsonCountersView,title:'크림슨 다이닝 · 푸드코트',floor:crimsonFloor},
  'ku-alumni-hall': {region:'korea-university',camera:alumniHallView,title:'교우회관 · 정면',pitch:-.22},
  'ku-alumni-hall-entry': {region:'korea-university',camera:alumniHallEntryView,title:'교우회관 · 원기둥 현관',pitch:-.05},
  'ku-alumni-hall-side': {region:'korea-university',camera:alumniHallSideView,title:'교우회관 · 측면',pitch:-.17},
  'ku-alumni-hall-parking': {region:'korea-university',camera:alumniParkingView,title:'교우회관 · 주차장',pitch:-.06},
  'ku-jongam': {region:'korea-university',camera:[60,-177.8,-.01],label:'종암로'},
  'ku-anam-ro': {region:'korea-university',camera:[-15.3,85.5,-2.23],label:'안암로'},
  'snu-exit3': {region:'nakseongdae',exit:'서울대입구|3'},
  'snu-exit7': {region:'nakseongdae',exit:'서울대입구|7'},
  'snu-exit8': {region:'nakseongdae',exit:'서울대입구|8'},
  'snu-traffic': {region:'nakseongdae',camera:[-955.6,-375.5,3.02],label:'서울대입구역',pitch:-.12},
  'snu-junction': {region:'nakseongdae',camera:[-940,-461,-.80],title:'관악로 · 봉천사거리',label:'서울대입구역'},
  'snu-gwanak-ro': {region:'nakseongdae',camera:[-974.3,-407.6,.11],title:'3번 출구 · 관악로',label:'서울대입구역',pitch:-.025},
  'snu-frontage': {region:'nakseongdae',camera:[-968.5,-316.2,-1.96],title:'관악로 165 · 홍빌딩',label:'서울대입구역',pitch:-.11},
  'gwanak-office': {region:'nakseongdae',camera:officeView,title:'관악로 145 · 구청 앞 광장',label:'관악구청',pitch:-.18},
  'gamchan-memorial': {region:'nakseongdae',camera:memorialView,title:'낙성대로3길 · 낙성대유허비',label:'강감찬 생가 터'},
  'sadang-meeting-park': {region:'nakseongdae',camera:sadangParkView,title:'사당역 7번 출구 · 로봇 시계탑',label:'사당만남의공원'},
  'sarosu': {region:'nakseongdae',camera:[-983.1,-233.3,1.96],title:'관악로14길 · 보행자 우선도로',label:'샤로수길'},
  'sarosu-alley': {region:'nakseongdae',camera:[-666,-153.5,1.27],title:'관악로14길 · 골목상권',label:'샤로수길'},
  'inheon-market': {region:'nakseongdae',camera:[189.1,199.2,.013],title:'남부순환로248길 · 인헌시장',label:'인헌시장'},
  'inheon-marker': {region:'nakseongdae',camera:[99.3,67.5,1.16],title:'낙성대역 · 인헌시장 안내 조형물',label:'낙성대역',pitch:-.085},
  'naks-exit1': {region:'nakseongdae',exit:'낙성대|1'},
  'naks-exit2': {region:'nakseongdae',exit:'낙성대|2'},
  'naks-exit3': {region:'nakseongdae',exit:'낙성대|3'},
  'naks-exit4': {region:'nakseongdae',exit:'낙성대|4'},
  [defaultObservation]: {region:'nakseongdae',camera:[-53.34,-48.86,-.321],title:'낙성대역 5번 출구',pitch:-.067},
  'naks-lift': {region:'nakseongdae',camera:[-.13,-19.15,naksStreetLift.angle+Math.PI],
    title:'낙성대역 · 6번 출구 엘리베이터',label:'낙성대',pitch:-.02},
  'naks-exit6': {region:'nakseongdae',exit:'낙성대|6'},
  'naks-exit6-front': {region:'nakseongdae',camera:[6.06,-19.93,-1.544],title:'낙성대역 6번 출구 정면',label:'낙성대역'},
  'naks-traffic': {region:'nakseongdae',camera:[26,4.4,-1.91],label:'낙성대역',pitch:-.105},
  'naks-ped-signal': {region:'nakseongdae',camera:[17.4,13.8,-.61],title:'낙성대역 앞 횡단보도 신호',label:'낙성대역',pitch:-.13},
  'naks-exit6-poles': {region:'nakseongdae',camera:[-25.8,-20.2,-2.97],title:'낙성대역 6번 출구 · 남부순환로',label:'낙성대역',pitch:-.27},
  'naks-exit6-road': {region:'nakseongdae',camera:[-37.10,-28.61,1.22],title:'낙성대역 6번 출구 · 남부순환로 차로',label:'낙성대역',pitch:-.25},
  'naks-exit6-street': {region:'nakseongdae',camera:[-27.77,-24.93,2.10],title:'낙성대역 6번 출구 · 남부순환로',label:'낙성대역',pitch:.035},
  'naks-exit6-row': {region:'nakseongdae',camera:[-33.4,-30.1,1.89],title:'낙성대역 6번 출구 · 남부순환로 1927',label:'낙성대역',pitch:-.10},
  'naks-minerva': {region:'nakseongdae',camera:[-15.96,-39.18,1.107],title:'낙성대역 6번 출구 · 미네르바 스터디카페',label:'낙성대역',pitch:-.08},
  'naks-exit7': {region:'nakseongdae',exit:'낙성대|7'},
  'naks-exit8': {region:'nakseongdae',exit:naksExit8Label},
  'naks-exit1-street': {region:'nakseongdae',camera:[83.3,52.8,-1.16],title:'낙성대역 1번 출구 · 남부순환로',label:'낙성대역',pitch:-.18},
  'naks-seongeun': {region:'nakseongdae',camera:[50.1,41.25,.213],title:'낙성대역 1번 출구 · 성은빌딩 정면',label:'낙성대역',pitch:-.152},
  'naks-seongeun-upper': {region:'nakseongdae',camera:[50.1,41.25,.213],title:'낙성대역 1번 출구 · 성은빌딩 상층',label:'낙성대역',pitch:-.99},
  'naks-banapresso': {region:'nakseongdae',camera:[93.18,67.90,-.461],title:'낙성대역 1번 출구 · 바나프레소',label:'낙성대역',pitch:-.05},
  'naks-246-corner': {region:'nakseongdae',camera:[106.55,64.15,-.232],title:'낙성대역 · 남부순환로246길',label:'낙성대역',pitch:-.08},
  'naks-sunwoo-front': {region:'nakseongdae',camera:[119.8,59.6,-.08],title:'낙성대역 1번 출구 · 선우빌딩 정면',label:'낙성대역',pitch:-.23},
  'naks-sunwoo-alley': {region:'nakseongdae',camera:[101.9,69.38,.66],title:'낙성대역 1번 출구 · 선우빌딩 골목 외벽',label:'낙성대역',pitch:-.18},
  'naks-central-noodles': {region:'nakseongdae',camera:[72.44,59.00,-.464],title:'낙성대역 1번 출구 · 소문난중앙칼국수',label:'낙성대역',pitch:-.05},
  'naks-gwanak-church': {region:'nakseongdae',camera:[-258.3,-137,-.78],title:'낙성대역 · 관악하나님의교회',label:'낙성대역',pitch:-.42},
  'naks-gwanak-church-entry': {region:'nakseongdae',camera:[-264.21,-111.46,-.475],title:'낙성대역 · 관악하나님의교회 출입구',label:'낙성대역',pitch:-.24},
  'naks-gwanak-church-upper': {region:'nakseongdae',camera:[-258.3,-137,-.78],title:'낙성대역 · 관악하나님의교회 상층부',label:'낙성대역',pitch:-.69},
  'naks-subway': {region:'nakseongdae',camera:[-228.5,-126.7,-.47],title:'낙성대역 · 써브웨이와 에덴오피스텔',label:'낙성대역',pitch:-.37},
  'naks-subway-shop': {region:'nakseongdae',camera:[-235.21,-96.14,-.441],title:'낙성대역 · 써브웨이 매장 앞',label:'낙성대역',pitch:-.10},
  'naks-moms-touch': {region:'nakseongdae',camera:[-86,-24.8,2.68],title:'낙성대역 · 맘스터치와 금강빌딩',label:'낙성대역',pitch:-.21},
  'naks-geumgang-front': {region:'nakseongdae',camera:[-77.33,-40.10,2.684],title:'낙성대역 · 금강빌딩 정면',label:'낙성대역',pitch:-.30},
  'naks-jeonju': {region:'nakseongdae',camera:[-71.88,-55.27,2.684],title:'낙성대역 · 본가전주옥 입구',label:'낙성대역',pitch:-.02},
  'naks-exit5-street': {region:'nakseongdae',camera:[-60.0,-36.8,2.06],title:'낙성대역 5번 출구 · 남부순환로',label:'낙성대역',pitch:-.18},
  'naks-exit5-bukgyeong': {region:'nakseongdae',camera:[-58.6,-40.5,2.69],title:'낙성대역 5번 출구 · 북경반점',label:'낙성대역',pitch:-.38},
  'naks-bukgyeong-entry': {region:'nakseongdae',camera:[-43.14,-53.20,-2.028],title:'낙성대역 5번 출구 · 북경반점',label:'낙성대역',pitch:-.02},
  'naks-cheesedang': {region:'nakseongdae',camera:[-56.41,-47.74,2.684],title:'낙성대역 5번 출구 · 치즈당',label:'낙성대역',pitch:-.08},
  'naks-catching-duck': {region:'nakseongdae',camera:[-50.83,-45.97,2.684],title:'낙성대역 5번 출구 · PRIZE SHOP',label:'낙성대역',pitch:-.03},
  'naks-solbat-alley': {region:'nakseongdae',camera:[-20.35,-99.25,-1.92],title:'낙성대역 5번 출구 · 솔밭로2길',label:'낙성대역',pitch:-.21},
  'naks-solbat-moonstay': {region:'nakseongdae',camera:[-46.48,-111.30,.106],title:'낙성대역 5번 출구 · 문스테이',label:'낙성대역',pitch:-.44},
  'naks-solbat-parking': {region:'nakseongdae',camera:[-32.84,-101.85,-.454],title:'낙성대역 5번 출구 · 솔밭로2길 6',label:'낙성대역',pitch:-.25},
  'naks-daangn': {region:'nakseongdae',camera:[-47.78,-43.43,-2.97],title:'낙성대역 5번 출구 · 남부순환로',label:'낙성대역',pitch:.065},
  'naks-exit5-crossing': {region:'nakseongdae',camera:[-85.2,-62.7,-2.0],title:'낙성대역 5번 출구 · 솔밭로 횡단보도',label:'낙성대역',pitch:-.12},
  'naks-jjangga': {region:'nakseongdae',camera:[-41.72,-54.65,.26],title:'낙성대역 5번 출구 · 남부순환로 1923',label:'낙성대역',pitch:.06},
  'naks-sadang-drive': {region:'nakseongdae',camera:[65,43.55,1.115],title:'남부순환로 · 낙성대역에서 사당역 방면',label:'낙성대역'},
  'naks-kkachigogae-north': {region:'nakseongdae',camera:[431,188,-3.09],title:'남부순환로 · 해오름교회와 제창그로힐아파트',label:'낙성대역',pitch:-.15},
  'naks-kkachigogae-mirae': {region:'nakseongdae',camera:[558,193,.21],title:'남부순환로 · 미래아파트',label:'낙성대역',pitch:-.28},
  'naks-260gil-eastbound': {region:'nakseongdae',camera:[835.6,130.9,1.824],title:'남부순환로260길 · 사당 방향 신호등',label:'사당역',pitch:-.058},
  'naks-260gil-westbound': {region:'nakseongdae',camera:[898.9,104.7,-1.845],title:'남부순환로260길 · 낙성대 방향 신호등',label:'사당역',pitch:-.045},
  'naks-namhyeon-crossing': {region:'nakseongdae',camera:[860,114.7,.11],title:'남부순환로 · 정윤빌딩과 남현동 상가',label:'사당역',pitch:-.14},
  'naks-namhyeon-crossing-sidewalk': {region:'nakseongdae',camera:[858.1,138.7,.81],title:'남부순환로 · 정윤빌딩 앞 보도',label:'사당역'},
  'naks-white-cube': {region:'nakseongdae',camera:[813.0,124.8,-.20],title:'남부순환로 · 화이트큐브와 남현동 상가',label:'사당역',pitch:-.28},
  'naks-white-cube-parking': {region:'nakseongdae',camera:[787.90,163.70,.289],title:'화이트큐브 · 1층 주차 진입부',label:'사당역'},
  'naks-engineering-hall': {region:'nakseongdae',camera:[833.2,143.7,-2.974],title:'남부순환로 · 엔지니어링회관',label:'사당역',pitch:-.29},
  'naks-engineering-shops': {region:'nakseongdae',camera:[853.8,132.5,3.10],title:'남부순환로 · 경신빌딩과 중앙대학교동창회관',label:'사당역',pitch:-.23},
  'naks-engineering-stop': {region:'nakseongdae',camera:[819.45,121.72,2.22],title:'남부순환로 · 엔지니어링회관 정류소',label:'사당역'},
  'naks-kkachigogae-electric': {region:'nakseongdae',camera:[1058,71,.39],title:'남부순환로 · 한국전기기술인협회',label:'사당역',pitch:-.26},
  'naks-sadang-north': {region:'nakseongdae',camera:[1222,54,3.17],title:'남부순환로 · 사당동 북측 상가',label:'사당역',pitch:-.12},
  'naks-sadang-wb': {region:'nakseongdae',camera:[1022,88,3.29],title:'남부순환로 · 유일빌딩',label:'사당역',pitch:-.15},
  'naks-sadang-service': {region:'nakseongdae',camera:[1044.75,63.08,3.308],title:'남부순환로 · 타이어테크 관악점',label:'사당역'},
  'naks-sadang-neotis': {region:'nakseongdae',camera:[1144,64,3.263],title:'남부순환로 · 네오티스빌딩',label:'사당역',pitch:-.17},
  'naks-sadang-jeongseok': {region:'nakseongdae',camera:[1332,50,3.14],title:'남부순환로 · 정석빌딩',label:'사당역',pitch:-.16},
  'naks-sadang-lot': {region:'nakseongdae',camera:[1368,41,3.14],title:'남부순환로 · 사당제2호 공영주차장',label:'사당역',pitch:-.05},
  'naks-sadang-welfare': {region:'nakseongdae',camera:[1437,39.5,3.15],title:'남부순환로 · 건축회관과 사당어르신종합복지관',label:'사당역',pitch:-.20},
  'naks-sadang-nesco': {region:'nakseongdae',camera:[1298,40,0],title:'남부순환로 · 네스코N타워',label:'사당역',pitch:-.15},
  'naks-sadang-dowon': {region:'nakseongdae',camera:[1369,60,0],title:'남부순환로 · 도원회관',label:'사당역',pitch:-.13},
  'naks-namhyeon-frontages': {region:'nakseongdae',camera:[1100.7,71.59,.11],title:'남부순환로 · 남현동 상가',label:'사당역',pitch:.11},
  'naks-namhyeon-taerim': {region:'nakseongdae',camera:[1197.02,59.82,.337],title:'남부순환로 · 광일빌딩과 태림빌딩',label:'사당역',pitch:.18},
  'naks-namhyeon-nonghyup': {region:'nakseongdae',camera:[1211.27,65.88,1.093],title:'남서울농협남현동지점 · 21126',label:'사당역'},
  'naks-namhyeon-dosirak': {region:'nakseongdae',camera:[1096.21,84.73,.208],title:'남부순환로 · 본도시락 사당점',label:'사당역'},
  'naks-namhyeon-kiko': {region:'nakseongdae',camera:[1161.54,76.7,.166],title:'남부순환로 · 살롱드키코 사당역점',label:'사당역'},
  'naks-artists-stop': {region:'nakseongdae',camera:[909.22,121.96,1.459],title:'예술인마을·사당초등학교 정류소 · 21125',label:'사당역',pitch:-.055},
  'naks-dongbang': {region:'nakseongdae',camera:[908.11,107.35,.405],title:'남부순환로 · 동방빌딩',label:'사당역',pitch:.27},
  'naks-bonito-facade': {region:'nakseongdae',camera:[987.6,88.52,.036],title:'남부순환로 · 세인투게더빌딩',label:'사당역',pitch:.09},
  'naks-bonito': {region:'nakseongdae',camera:[988.15,106.41,.226],title:'남부순환로 · 카페보니또 사당점',label:'사당역'},
  'naks-sadang-school-bridge-west': {region:'nakseongdae',camera:[910,116,1.84],title:'남부순환로 · 사당초교앞 육교',label:'사당역',pitch:.04},
  'naks-sadang-school-bridge-east': {region:'nakseongdae',camera:[978,84,-1.83],title:'남부순환로 · 사당초교앞 육교',label:'사당역',pitch:.07},
  'naks-sadang-school-bridge-stairs': {region:'nakseongdae',camera:[965.8,110.18,-1.33],title:'남부순환로 · 사당초교앞 육교 계단',label:'사당역',pitch:.17},
  'naks-kkachigogae-north-apartments': {region:'nakseongdae',camera:[290,149,2.47],title:'남부순환로 · 낙성대에메랄드와 늘푸른아파트',label:'낙성대역',pitch:-.24},
  'naks-kkachigogae-north-rise': {region:'nakseongdae',camera:[275,139,-2.65],title:'남부순환로 · 까치고개 오르막 북쪽',label:'낙성대역',pitch:-.27},
  'naks-inheon-stop': {region:'nakseongdae',camera:[268,146.45,.62],title:'인헌중고·서울미술고 정류소 · 21124',label:'낙성대역',pitch:-.06},
  'naks-kkachigogae-shops': {region:'nakseongdae',camera:[252.6,132.9,.49],title:'남부순환로 · 정호진아트힐과 다이소',label:'낙성대역',pitch:-.17},
  'naks-kkachigogae-uphill': {region:'nakseongdae',camera:[255,136.6,1.114],title:'남부순환로 · 까치고개',label:'낙성대역'},
  'naks-kkachigogae-downhill': {region:'nakseongdae',camera:[800,148.5,1.873],title:'남부순환로 · 까치고개',label:'사당역'},
  'naks-kkachigogae-sadang-descent': {region:'nakseongdae',camera:[1056,84.5,1.751],title:'남부순환로 · 까치고개 사당 방면',label:'사당역'},
  'naks-kkachigogae-bridge-east': {region:'nakseongdae',camera:[685,172,-1.36],title:'남부순환로 · 관악까치자연길 동쪽',label:'사당역',pitch:-.11},
  'naks-solbat-one': {region:'nakseongdae',camera:[-76.7,-89.6,-1.72],title:'솔밭로 1 · 봉천빌딩',label:'낙성대역',pitch:-.32},
  'naks-solbat-hansot': {region:'nakseongdae',camera:[-88.04,-92.44,-2.026],title:'솔밭로 1 · 한솥 입구',label:'낙성대역'},
  'naks-solbat-prime': {region:'nakseongdae',camera:[-86.54,-95.52,-2.026],title:'솔밭로 1 · 프라임에셋 입구',label:'낙성대역'},
  'naks-solbat-two': {region:'nakseongdae',camera:[-86.7,-76.1,2.151],title:'솔밭로 2 · 본죽과 메이지헤어',label:'낙성대역',pitch:-.30},
  'naks-solbat-bonjuk': {region:'nakseongdae',camera:[-78.47,-85.54,1.117],title:'솔밭로 2 · 본죽 입구',label:'낙성대역'},
  'naks-solbat-four': {region:'nakseongdae',camera:[-86.1,-96.7,1.415],title:'솔밭로 4 · 시올돈과 신마라탕',label:'낙성대역',pitch:-.29},
  'naks-solbat-sioldon': {region:'nakseongdae',camera:[-73.43,-93.35,1.111],title:'솔밭로 4 · 시올돈 입구',label:'낙성대역'},
  'naks-solbat-mara': {region:'nakseongdae',camera:[-70.55,-99.14,1.111],title:'솔밭로 4 · 신마라탕 입구',label:'낙성대역'},
  'naks-kkachigogae-service': {region:'nakseongdae',camera:[623,208.35,1.8624],title:'남부순환로 · 관악까치자연길 남쪽 이면도로',label:'사당역'},
  'naks-kkachigogae-cut': {region:'nakseongdae',camera:[618,194.5,1.841],title:'남부순환로 · 관악까치자연길',label:'사당역'},
  'naks-1929': {region:'nakseongdae',camera:[9.87,-5.17,3.12],title:'낙성대역 6번 출구 · 남부순환로 1929',label:'낙성대역',pitch:-.21},
  'naks-1929-alley': {region:'nakseongdae',camera:[22.7,-24.3,-1.70],title:'낙성대역 6번 출구 · 남부순환로 1929',label:'낙성대역',pitch:-.19},
  'naks-ttaran': {region:'nakseongdae',camera:[12.2,-13.95,-2.60],title:'낙성대역 6번 출구 · 따란',label:'낙성대역',pitch:-.25},
  'naks-world-furniture': {region:'nakseongdae',camera:[-13.3,-24.1,2.64],title:'낙성대역 6번 출구 · 두리방가구',label:'낙성대역',pitch:-.02},
  'naks-silo': {region:'nakseongdae',camera:[.84,-24.75,2.678],title:'낙성대역 6번 출구 · 실로코인노래연습장',label:'낙성대역',pitch:-.145},
  'naks-dongdong': {region:'nakseongdae',camera:[7.11,-22.09,2.678],title:'낙성대역 6번 출구 · 동동국밥',label:'낙성대역',pitch:.015},
  'naks-gate': {region:'nakseongdae',camera:[39.50,-58.50,-1.53],title:'낙성대역 6번 출구 · 더게이트',label:'낙성대역',pitch:-.255},
  'naks-gate-lane': {region:'nakseongdae',camera:[23.4,-80.54,-.837],title:'낙성대역 6번 출구 · 솔밭로2길',label:'낙성대역',pitch:-.15},
  'naks-basement-mens': {region:'nakseongdae',camera:[31.88,-74.08,2.685],title:'낙성대역 6번 출구 · 베이스먼트 맨즈헤어',label:'낙성대역',pitch:-.15},
  'naks-evergreen': {region:'nakseongdae',camera:[43.83,-67.54,.20],title:'낙성대역 6번 출구 · 에버그린오피스텔',label:'낙성대역',pitch:-.30},
  'naks-evergreen-gs': {region:'nakseongdae',camera:[49.04,-65.08,-.469],title:'낙성대역 6번 출구 · GS25 행운중앙점',label:'낙성대역',pitch:-.046},
  'naks-evergreen-audrey': {region:'nakseongdae',camera:[34.51,-54.40,1.112],title:'낙성대역 6번 출구 · 오드리 피부연구소',label:'낙성대역'},
  'naks-hansol': {region:'nakseongdae',camera:[45.84,-69.04,2.706],title:'낙성대역 6번 출구 · 한솔빌라',label:'낙성대역',pitch:-.25},
  'naks-haengun': {region:'nakseongdae',camera:[24.73,-44.02,.98],title:'낙성대역 6번 출구 · 행운오피스텔',label:'낙성대역',pitch:-.30},
  'naks-solbat-corner': {region:'nakseongdae',camera:[-117.09,-58.38,2.93],title:'낙성대역 5번 출구 · 솔밭로 교차로',label:'낙성대역',pitch:-.15},
  'naks-daboa': {region:'nakseongdae',camera:[-123.93,-76.43,2.652],title:'낙성대역 5번 출구 · 다보아안경',label:'낙성대역'},
  'naks-dolsushi': {region:'nakseongdae',camera:[26.89,-41.01,1.086],title:'낙성대역 6번 출구 · 돌초밥',label:'낙성대역',pitch:-.044},
  'naks-haengun-parking': {region:'nakseongdae',camera:[28.83,-44.28,1.086],title:'낙성대역 6번 출구 · 행운오피스텔 주차장',label:'낙성대역'},
  'naks-gate-realty': {region:'nakseongdae',camera:[31.71,-57.66,-2.037],title:'낙성대역 6번 출구 · 명성부동산',label:'낙성대역'},
  'naks-gate-luna': {region:'nakseongdae',camera:[32.68,-66.32,-.464],title:'낙성대역 6번 출구 · 글로벌 루나',label:'낙성대역'},
  'naks-gate-white365': {region:'nakseongdae',camera:[30.02,-67.38,-.464],title:'낙성대역 6번 출구 · 화이트365',label:'낙성대역'},
  'naks-gate-soba': {region:'nakseongdae',camera:[25.49,-70.08,-.464],title:'낙성대역 6번 출구 · 소바텐동',label:'낙성대역'},
  'naks-solcity': {region:'nakseongdae',camera:[-1.37,-42.93,1.93],title:'낙성대역 6번 출구 · 남부순환로 1929-5',label:'낙성대역',pitch:-.265},
  'naks-solcity-parking': {region:'nakseongdae',camera:[5.46,-46.03,1.104],title:'낙성대역 6번 출구 · 남부순환로 1929-5',label:'낙성대역',pitch:0},
  'naks-hojeon': {region:'nakseongdae',camera:[-41.65,-18.9,2.48],title:'낙성대역 6번 출구 · 남부순환로 1925',label:'낙성대역',pitch:-.355},
  'naks-seooreung': {region:'nakseongdae',camera:[-18.04,-43.81,2.686],title:'낙성대역 6번 출구 · 남부순환로 1925',label:'낙성대역',pitch:.035},
  'naks-namjeong': {region:'nakseongdae',camera:[-26.6,-22.1,-2.62],title:'낙성대역 5번 출구 · 남부순환로 1923',label:'낙성대역',pitch:-.275},
  'naks-pho36': {region:'nakseongdae',camera:[-38.03,-41.91,2.685],title:'낙성대역 5번 출구 · 남부순환로 1923',label:'낙성대역',pitch:-.055},
  'naks-literature-cart': {region:'nakseongdae',camera:[-54.86,-44.05,-.803],title:'낙성대역 5번 출구 · 남부순환로',label:'낙성대역',pitch:.19},
  'naks-bungeoppang': {region:'nakseongdae',camera:[-67.73,-54.08,-.390],title:'낙성대역 5번 출구 · 붕어빵 노점',label:'낙성대역',pitch:.25},
  'bike-3813': {region:'nakseongdae',camera:[-59.64,-43.69,-2.062],title:'낙성대역 5번 출구 · 남부순환로',label:'낙성대역',pitch:.13},
  'bike-2148': {region:'nakseongdae',camera:[-39.64,-.85,.818],title:'낙성대역 3번 출구 · 남부순환로',label:'낙성대역',pitch:.23},
  'bike-2111': {region:'nakseongdae',camera:[-892.60,-410.90,-2.971],label:'서울대입구역',pitch:.19},
  'bike-2034': {region:'nakseongdae',camera:[1515.71,12.35,-.550],label:'사당역',pitch:.14},
  'naks-twosome': {region:'nakseongdae',camera:[-35.16,10.65,-.464],title:'낙성대역 3번 출구 · 투썸플레이스',label:'낙성대역',pitch:-.028},
  'naks-kyungdong': {region:'nakseongdae',camera:[-24.67,-15.88,-.038],title:'낙성대역 3번 출구 · 경동제약빌딩',label:'낙성대역',pitch:-.35},
  'naks-hyeongje': {region:'nakseongdae',camera:[-14.3,74.9,2.68],title:'낙성대역 3번 출구 · 봉천로 593 형제빌딩',label:'낙성대역',pitch:-.39},
  'naks-bongcheon-244': {region:'nakseongdae',camera:[-42.81,52.08,1.115],title:'낙성대역 3번 출구 · 봉천로와 남부순환로244길 교차로',label:'낙성대역',pitch:-.025},
  'naks-hyeongje-alley': {region:'nakseongdae',camera:[-25.5,58.8,1.96],title:'낙성대역 3번 출구 · 형제빌딩 골목',label:'낙성대역',pitch:-.24},
  'naks-daeho': {region:'nakseongdae',camera:[-2.15,83.23,2.682],title:'낙성대역 인근 · 봉천로 595 대호오피스텔',label:'낙성대역',pitch:-.425},
  'naks-coffee-burnett': {region:'nakseongdae',camera:[3.92,70.89,2.665],title:'낙성대역 인근 · 커피버넷',label:'낙성대역',pitch:-.075},
  'naks-burnett-interior': {region:'nakseongdae',camera:[8.70,63.42,-.207],title:'낙성대역 인근 · 커피버넷 실내',label:'낙성대역',pitch:.062},
  'naks-bongcheon-582': {region:'nakseongdae',camera:[-118.64,9.35,-.385],title:'낙성대역 4번 출구 인근 · 봉천로 582',label:'낙성대역',pitch:-.26},
  'naks-samho': {region:'nakseongdae',camera:[-156.98,67.54,-2.061],title:'낙성대역길 24 · 삼호맨션',label:'낙성대역',pitch:-.12},
  'naks-samho-court': {region:'nakseongdae',camera:[-164.93,61.91,-1.78],title:'낙성대역길 24 · 삼호맨션 주차마당',label:'낙성대역',pitch:-.10},
  'naks-samil': {region:'nakseongdae',camera:[-167.55,74.98,1.87],title:'낙성대역길 · 아름실과 삼일공인중개사',label:'낙성대역',pitch:-.18},
  'naks-samil-door': {region:'nakseongdae',camera:[-157.83,70.87,1.105],title:'낙성대역길 · 삼일공인중개사 입구',label:'낙성대역'},
  'naks-samil-parking': {region:'nakseongdae',camera:[-161.81,78.70,1.105],title:'낙성대역길 · 아름실 1층 주차장',label:'낙성대역'},
  'naks-yeokgil-shops': {region:'nakseongdae',camera:[-139.9,29.95,-.987],title:'낙성대역 4번 출구 인근 · 낙성대역길',label:'낙성대역',pitch:-.10},
  'naks-yeokgil-school': {region:'nakseongdae',camera:[-144.03,37.45,-.491],title:'낙성대역길 · 어린이보호구역',label:'낙성대역',pitch:.12},
  'naks-yeokgil-wow': {region:'nakseongdae',camera:[-148.88,41.23,-2.073],title:'낙성대역길 18 · 와우정육식당',label:'낙성대역',pitch:-.025},
  'naks-yeokgil-gopchang': {region:'nakseongdae',camera:[-154.72,53.21,-2.024],title:'낙성대역길 20 · 왕곱창',label:'낙성대역',pitch:-.025},
  'naks-donga-town': {region:'nakseongdae',camera:[-174.1,-9.3,-.53],title:'낙성대역 4번 출구 인근 · 동아타운아파트',label:'낙성대역',pitch:-.235},
  'naks-donga-upper': {region:'nakseongdae',camera:[-147.2,4.3,-1.47],title:'동아타운아파트 · 상층부',label:'낙성대역',pitch:-.44},
  'naks-donga-rear': {region:'nakseongdae',camera:[-207.1,42.85,2.75],title:'동아타운아파트 · 남쪽 발코니',label:'낙성대역',pitch:-.56},
  'naks-donga-market': {region:'nakseongdae',camera:[-182.46,6.95,-.392],title:'동아타운아파트 · GS 더프레시',label:'낙성대역',pitch:-.03},
  'naks-donga-aima': {region:'nakseongdae',camera:[-198.42,.37,-.392],title:'동아타운아파트 · 아이마 회전초밥',label:'낙성대역',pitch:-.02},
  'naks-donga-udon': {region:'nakseongdae',camera:[-210.66,-4.68,-.392],title:'동아타운아파트 · 낙성대우동',label:'낙성대역',pitch:-.02},
  'naks-bongcheon-580': {region:'nakseongdae',camera:[-144.7,3.88,-.335],title:'낙성대역 4번 출구 인근 · 봉천로 580',label:'낙성대역',pitch:-.28},
  'naks-bongcheon-580-parking': {region:'nakseongdae',camera:[-138.85,32.15,-1.89],title:'봉천로 580 · 낙성대역길 주차장',label:'낙성대역',pitch:-.18},
  'naks-bongcheon-580-stairs': {region:'nakseongdae',camera:[-152.94,16.69,-.415],title:'봉천로 580 · 엘따뻬오 입구 계단',label:'낙성대역',pitch:-.04},
  'naks-bongcheon-south-crossing': {region:'nakseongdae',camera:[-145.54,35.0,2.48],title:'봉천로 · 낙성대역길 남쪽 횡단보도',label:'낙성대역',pitch:.20},
  'naks-bongcheon-582-corner': {region:'nakseongdae',camera:[-144.78,19.17,.96],title:'봉천로 582 · 낙성대역길 모서리',label:'낙성대역',pitch:-.26},
  'naks-bongcheon-582-interior': {region:'nakseongdae',camera:[-126.25,30.12,-.465],title:'봉천로 582 · 낙성대부동산',label:'낙성대역',pitch:.015},
  'naks-jang-584': {region:'nakseongdae',camera:[-107.78,16.25,-.439],title:'낙성대역 4번 출구 인근 · 봉천로 584 장돈까스',label:'낙성대역',pitch:-.24},
  'naks-jang-584-side': {region:'nakseongdae',camera:[-102.25,26.18,-1.017],title:'봉천로 584 · 옆에서 본 외벽',label:'낙성대역',pitch:-.22},
  'naks-jang-584-interior': {region:'nakseongdae',camera:[-115.95,35.27,-.464],title:'봉천로 584 · 장돈까스 내부',label:'낙성대역',pitch:.015},
  'naks-gukmin-601': {region:'nakseongdae',camera:[60.05,118.6,2.828],title:'낙성대역 인근 · 봉천로 601 국민우동',label:'낙성대역',pitch:-.24},
  'naks-gukmin-601-driveway': {region:'nakseongdae',camera:[69.34,106.36,2.78],title:'봉천로 601 · 주차 통로',label:'낙성대역',pitch:-.12},
  'naks-gukmin-601-interior': {region:'nakseongdae',camera:[67.38,97.66,2.697],title:'봉천로 601 · 국민우동 내부',label:'낙성대역',pitch:.015},
  'naks-myeon-599': {region:'nakseongdae',camera:[39.75,105.75,2.893],title:'낙성대역 인근 · 봉천로 599 면식당',label:'낙성대역',pitch:-.27},
  'naks-myeon-599-alley': {region:'nakseongdae',camera:[33.42,92.31,2.10],title:'봉천로 599 · 골목 쪽',label:'낙성대역',pitch:-.31},
  'naks-myeon-599-interior': {region:'nakseongdae',camera:[45.03,84.06,2.674],title:'봉천로 599 · 면식당 내부',label:'낙성대역',pitch:.02},
  'naks-bongcheon-597': {region:'nakseongdae',camera:[22.05,96.18,2.703],title:'낙성대역 인근 · 봉천로 597',label:'낙성대역',pitch:-.37},
  'naks-saligo': {region:'nakseongdae',camera:[24.55,84.73,2.677],title:'낙성대역 인근 · 살리고 카레야',label:'낙성대역',pitch:-.105},
  'naks-hanguk-tongdak': {region:'nakseongdae',camera:[27.38,86.05,2.677],title:'낙성대역 인근 · 한국통닭 낙성대점',label:'낙성대역',pitch:-.11},
  'naks-saligo-interior': {region:'nakseongdae',camera:[29.91,74.85,-.39],title:'낙성대역 인근 · 살리고 카레야 실내',label:'낙성대역',pitch:.073},
  'naks-hanguk-tongdak-interior': {region:'nakseongdae',camera:[32.24,77.96,-.50],title:'낙성대역 인근 · 한국통닭 실내',label:'낙성대역',pitch:.075},
  'naks-tugari': {region:'nakseongdae',camera:[10.42,88.51,2.683],title:'낙성대역 인근 · 봉천로 595-1 투가리',label:'낙성대역',pitch:-.367},
  'naks-tugari-entrance': {region:'nakseongdae',camera:[16.13,80.45,2.677],title:'낙성대역 인근 · 투가리 입구',label:'낙성대역',pitch:-.13},
  'naks-tugari-interior': {region:'nakseongdae',camera:[21.01,71.52,-.31],title:'낙성대역 인근 · 투가리 실내',label:'낙성대역',pitch:.12},
  'naks-milhyanggi': {region:'nakseongdae',camera:[-5.43,64.34,2.676],title:'낙성대역 3번 출구 · 밀향기 손칼국수',label:'낙성대역',pitch:-.035},
  'naks-kyungdong-upper': {region:'nakseongdae',camera:[-54.4,-25.2,.645],title:'낙성대역 3번 출구 · 경동제약빌딩 상층',label:'낙성대역',pitch:-.55},
  'naks-kyungdong-rear': {region:'nakseongdae',camera:[-32.26,50.02,2.68],title:'낙성대역 3번 출구 · 경동제약빌딩 뒤편 종가대박집',label:'낙성대역',pitch:-.045},
  'naks-kyungdong-f45': {region:'nakseongdae',camera:[-37.38,47.22,2.679],title:'낙성대역 3번 출구 · F45 낙성대 지하 입구',label:'낙성대역',pitch:.21},
  'naks-kyungdong-rear-wide': {region:'nakseongdae',camera:[-37.45,53.53,2.43],title:'낙성대역 3번 출구 · 봉천로 쪽 경동제약빌딩',label:'낙성대역',pitch:-.16},
  'naks-kyungdong-bank': {region:'nakseongdae',camera:[-12.0,16.0,-.47],title:'낙성대역 3번 출구 · KB국민은행과 경동제약빌딩 현관',label:'낙성대역',pitch:-.11},
  'naks-exit4-street': {region:'nakseongdae',camera:[-71.9,-10.85,-2.04],title:'낙성대역 4번 출구 · 남부순환로',label:'낙성대역'},
  'naks-donglim': {region:'nakseongdae',camera:[-54.8,-21.5,.166],title:'낙성대역 3·4번 출구 · 동림오피스텔',label:'낙성대역',pitch:-.24},
  'naks-lensme': {region:'nakseongdae',camera:[-46.87,4.75,-.466],title:'낙성대역 3·4번 출구 · 렌즈미 낙성대점',label:'낙성대역',pitch:-.045},
  'naks-donglim-agu': {region:'nakseongdae',camera:[-50.87,3.10,-.466],title:'낙성대역 3·4번 출구 · 오인자아구찜 입구',label:'낙성대역',pitch:-.07},
  'naks-donglim-gukbap': {region:'nakseongdae',camera:[-42.96,7.35,-.466],title:'낙성대역 3·4번 출구 · 낙성국밥',label:'낙성대역',pitch:-.065},
  'naks-donglim-plaza': {region:'nakseongdae',camera:[-60.90,-16.10,.61],title:'낙성대역 4번 출구 · 동림오피스텔 앞 보도',label:'낙성대역',pitch:.13},
  'naks-donglim-upper': {region:'nakseongdae',camera:[-54.8,-21.5,.166],title:'낙성대역 3·4번 출구 · 동림오피스텔 상층',label:'낙성대역',pitch:-1.00},
  'naks-donglim-side': {region:'nakseongdae',camera:[-66.5,-17.6,.516],title:'낙성대역 3·4번 출구 · 동림오피스텔 서측',label:'낙성대역',pitch:-.62},
  'naks-exit4-canopy': {region:'nakseongdae',camera:[-81.7,-32.1,.39],title:'낙성대역 4번 출구 · 청동빌딩',label:'낙성대역',pitch:-.15},
  'naks-artbox': {region:'nakseongdae',camera:[-69.42,-7.13,-.468],title:'낙성대역 4번 출구 · 아트박스',label:'낙성대역',pitch:-.12},
  'naks-hongkong': {region:'nakseongdae',camera:[-78.35,-13.04,-.468],title:'낙성대역 4번 출구 · 홍콩반점',label:'낙성대역',pitch:-.11},
  'naks-exit2-street': {region:'nakseongdae',camera:[22.4,14.6,.06],title:'낙성대역 2번 출구 · 낙성대빌딩',label:'낙성대역',pitch:-.16},
  'naks-burger': {region:'nakseongdae',camera:[27.78,39.96,-.466],title:'낙성대역 2번 출구 · 버거킹',label:'낙성대역',pitch:-.023},
  'naks-stores-1932': {region:'nakseongdae',camera:[10.4,12.1,-.21],title:'낙성대역 2번 출구 · 남부순환로 1932',label:'낙성대역',pitch:-.14},
  'naks-1932-courtyard': {region:'nakseongdae',camera:[25.0,23.05,-.91],title:'낙성대역 2번 출구 · 남부순환로 1932 동측',label:'낙성대역',pitch:-.14},
  'naks-gamsung': {region:'nakseongdae',camera:[4.59,20.30,-.466],title:'낙성대역 2번 출구 · 감성커피',label:'낙성대역',pitch:-.04},
  'naks-seongyeon': {region:'nakseongdae',camera:[7.93,22.06,-.466],title:'낙성대역 2번 출구 · 성연각 2층 입구',label:'낙성대역',pitch:-.07},
  'naks-crossing-244': {region:'nakseongdae',camera:[16.09,-2.85,-.663],title:'낙성대역 · 남부순환로244길 입구',label:'낙성대역',pitch:-.085},
  'naks-exit7-street': {region:'nakseongdae',camera:[43.9,40.3,3.02],title:'낙성대역 7번 출구 · 남부순환로 북측',label:'낙성대역',pitch:-.30},
  'naks-ke-tower': {region:'nakseongdae',camera:[36.5,15.2,-2.97],title:'낙성대역 7번 출구 · 케에타워 정면',label:'낙성대역',pitch:-.15},
  'naks-ke-tower-upper': {region:'nakseongdae',camera:[33.3,26.1,-3.10],title:'낙성대역 7번 출구 · 케에타워 상층',label:'낙성대역',pitch:-.48},
  'naks-starbucks': {region:'nakseongdae',camera:[55.95,4.39,2.676],title:'낙성대역 7번 출구 · 스타벅스',label:'낙성대역',pitch:-.035},
  'naks-sea-hall': {region:'nakseongdae',camera:[87.9,22.03,2.677],title:'낙성대역 8번 출구 · 해양소년단 연맹회관',label:'낙성대역',pitch:-.05},
  'naks-sea-drive': {region:'nakseongdae',camera:[69.21,15.74,2.77],title:'낙성대역 7·8번 출구 · 주차 진입로',label:'낙성대역',pitch:-.08},
  'naks-exit7-front': {region:'nakseongdae',camera:[53.2,19.3,2.91],title:'낙성대역 7번 출구 · 상가 전면',label:'낙성대역',pitch:-.35},
  'naks-exit8-street': {region:'nakseongdae',camera:[94.4,42.0,-3.02],title:'낙성대역 8번 출구 · 남부순환로',label:'낙성대역',pitch:-.13},
  'naks-usong': {region:'nakseongdae',camera:[100.3,28.6,3.045],title:'낙성대역 8번 출구 · 우송빌딩',label:'낙성대역',pitch:-.28},
  'naks-usong-market': {region:'nakseongdae',camera:[97.18,22.56,2.692],title:'낙성대역 8번 출구 · GS25 입구',label:'낙성대역',pitch:-.09},
  'naks-exit8-corner': {region:'nakseongdae',camera:[114.39,46.71,3.002],title:'낙성대역 8번 출구 · 남부순환로245길',label:'낙성대역',pitch:-.055},
  'naks-taeyang': {region:'nakseongdae',camera:[122.15,45.53,-2.867],title:'낙성대역 8번 출구 · 태양빌딩',label:'낙성대역',pitch:-.28},
  'naks-exit8-east-fronts': {region:'nakseongdae',camera:[145.3,67.3,2.739],title:'낙성대역 8번 출구 · 남부순환로 1943–1947',label:'낙성대역',pitch:-.40},
  'naks-socrates-front': {region:'nakseongdae',camera:[171.1,72.75,-2.98],title:'낙성대역 8번 출구 · 소크라테스빌딩',label:'낙성대역',pitch:-.39},
  'naks-gumsan-front': {region:'nakseongdae',camera:[181.3,86.2,2.995],title:'낙성대역 8번 출구 · 금산빌딩',label:'낙성대역',pitch:-.36},
  'naks-inheon-corner': {region:'nakseongdae',camera:[229.1,94.1,-2.785],title:'낙성대역 8번 출구 · 남부순환로247길',label:'낙성대역',pitch:-.33},
  'naks-socrates-entry': {region:'nakseongdae',camera:[163.29,55.57,2.673],title:'낙성대역 8번 출구 · 소크라테스빌딩 입구',label:'낙성대역',pitch:.20},
  'naks-spaghetti-story': {region:'nakseongdae',camera:[142.49,45.255,2.673],title:'낙성대역 8번 출구 · 스파게티스토리',label:'낙성대역',pitch:.02},
  'naks-ahnmill': {region:'nakseongdae',camera:[152.21,50.218,2.673],title:'낙성대역 8번 출구 · 안밀',label:'낙성대역',pitch:.015},
  'naks-1941-front': {region:'nakseongdae',camera:[135.0,51.4,-2.94],title:'낙성대역 8번 출구 · 남부순환로 1941 정면',label:'낙성대역',pitch:-.22},
  'naks-1941-alley': {region:'nakseongdae',camera:[118.5,44.9,2.26],title:'낙성대역 8번 출구 · 남부순환로 1941 골목 외벽',label:'낙성대역',pitch:-.34},
  'naks-ssada': {region:'nakseongdae',camera:[114.33,32.35,2.667],title:'낙성대역 8번 출구 · 싸다김밥',label:'낙성대역',pitch:-.015},
  'naks-village-stop': {region:'nakseongdae',camera:[-109.7,-29.4,-.44],title:'낙성대역길 · 마을버스 정류장',label:'낙성대역'},
  'naks-fuel': {region:'nakseongdae',camera:[-86.90,-33.15,-.448],title:'낙성대역 4번 출구 · 락성주유소와 세차장',label:'낙성대역',pitch:-.11},
  'naks-fuel-wash': {region:'nakseongdae',camera:[-81.92,-17.27,-.466],title:'낙성대역 4번 출구 · 락성주유소 터널 세차장',label:'낙성대역',pitch:-.04},
  'naks-02-stop': {region:'nakseongdae',camera:[-161.2,-.04,1.245],title:'봉천로 · 관악02-2 정류장',label:'낙성대역',pitch:-.048},
  'naks-bakery': {region:'nakseongdae',camera:[-125.5,12.4,-2.63],title:'쟝 블랑제리 · 봉천로 코너',label:'낙성대역',pitch:-.08},
  'naks-bakery-front': {region:'nakseongdae',camera:[-123.3,-1.20,-1.60],title:'쟝 블랑제리 · 낙성대역길 정면',label:'낙성대역',pitch:-.075},
  'naks-bakery-right': {region:'nakseongdae',camera:[-136.5,11.4,-3.08],title:'쟝 블랑제리 · 봉천로 외벽',label:'낙성대역',pitch:-.095},
  'naks-bakery-upper': {region:'nakseongdae',camera:[-124.1,15.25,-2.74],title:'쟝 블랑제리 · 상층 외벽',label:'낙성대역',pitch:-.91},
  'inheon-entry': {region:'nakseongdae',camera:[186.95,187.9,.018],title:'인헌시장 · 북쪽 입구',label:'인헌시장'},
  'inheon-stalls': {region:'nakseongdae',camera:[188.8,215.7,.018],title:'인헌시장 · 장옥과 좌판',label:'인헌시장'},
  'inheon-corner': {region:'nakseongdae',camera:[187.3,168.7,-.72],title:'봉천로 616 · 인헌시장 조형물',label:'인헌시장'},
  'naks-street': {region:'nakseongdae',camera:[-80,-28,.63],title:'남부순환로 · 경동제약빌딩',label:'낙성대역',pitch:-.18},
  'namseoul-museum': {region:'nakseongdae',camera:[1409.6,73,.024],title:'구 벨기에 영사관',label:'남서울미술관',pitch:-.11},
  'pastel-city': {region:'nakseongdae',camera:[1582,1,2.34],title:'방배천로 · 파스텔시티',label:'사당역',pitch:-.47},
  'sadang-traffic': {region:'nakseongdae',camera:[1509.8,70.7,1.60],label:'사당역',pitch:-.12},
  'sadang-exit3': {region:'nakseongdae',exit:'사당|3'},
  'sadang-exit6': {region:'nakseongdae',exit:'사당|6'},
  'sadang-bus-boarding': {region:'nakseongdae',camera:[1630.8,292.7,-.224],title:'중앙버스정류소 · 7770번',label:'사당역'},
  'sadang-bus-lane': {region:'nakseongdae',camera:[1616.1,296.2,.96],title:'중앙버스정류소 · 7770번',label:'사당역'},
  'gwanak-bus': {region:'nakseongdae',camera:[-777.8,-351.8,-2.34],title:'남부순환로 · 서울대입구역 정류소',label:'서울대입구역'},
  'sadang-bus': {region:'nakseongdae',camera:[1655.8,311.0,-1.32],title:'중앙버스정류소 · 22028',label:'사당역'},
}
const getObservation = (id: string | null):ObservationPoint|undefined =>
  (id && Object.hasOwn(observationPoints,id)) ? observationPoints[id] : undefined
function mapLandmarks(region: Region):MapLandmark[] {
  const places = sceneButtons.map(button => [button.dataset.scene,button.dataset.geoText] as const)
  const markers:MapLandmark[] = [...places,['naks-village-stop','낙성대역 마을버스'],
    ['gwanak-office','관악구청'],['sadang-meeting-park','사당만남의공원']].flatMap(([id,name]) => {
    const target = getObservation(id ?? null)
    if (!name || target?.region !== region || !('camera' in target) ||
        id === 'naks-exit4-street' || id === 'naks-exit6-front') return []
    const [x,z] = target.landmark ?? target.camera
    return [{x,z,name}]
  })
  if(region==='nakseongdae') {
    markers.push(...bikeStations.map(({x,z,name})=>({x,z,name,bike:true} as const)))
  }
  return markers
}
scene.add(dome,sunlight,ambient,vehicle.body)

const keys = new Set<string>()
type ControlLayout = 'touch' | 'keyboard'
type ControlPreference = ControlLayout | 'auto'
const controls = { preference:'auto' as ControlPreference, layout:undefined as ControlLayout | undefined,
  touch:'unseen' as 'unseen' | 'observed' }
const runKeys = new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','KeyQ','KeyE','ShiftLeft','ShiftRight'])
const session = new RideSession()
let geography: Geography | undefined
let campus: ReturnType<typeof createKuCampus> | undefined
let campusSection = ''
let businessLiftRide: {destination:'upper'|'transfer'; elapsed:number} | undefined
let lyceumLift: ReturnType<typeof createLyceumLift> | undefined
let lyceumRide: LyceumRide | undefined
let libraryLift: ReturnType<typeof createLibraryLift> | undefined
type PanoramicLift=ReturnType<typeof createLibraryLift>
let museumLifts:PanoramicLift[]=[]
let libraryLiftRide: (LibraryLiftRide & {lift:PanoramicLift}) | undefined
let libraryLiftLastFrame: ReturnType<typeof libraryLiftFrame> | undefined

let stream:WorldStream|undefined
let surfaces:Group|undefined
let worldTiles:ReturnType<typeof trackWorldTiles>|undefined
let world: Awaited<ReturnType<typeof prepareMeshes>> | undefined
type StationTrees =
  | { kind:'idle' | 'loading' | 'failed' }
  | { kind:'ready'; detail:Awaited<ReturnType<typeof import('./naks-plane-trees').loadPlaneTrees>> }
let stationTrees: StationTrees = { kind:'idle' }
let roadTraffic: ReturnType<typeof createTraffic> | undefined
let scheduledBuses: ReturnType<typeof createBusTraffic> | undefined
type Pedestrians =
  | { kind:'idle' | 'loading' | 'failed' }
  | { kind:'ready'; group:Awaited<ReturnType<typeof import('./pedestrians').createPedestrians>> }
let pedestrians: Pedestrians = {kind:'idle'}
let cancelCrowd:(()=>void)|undefined
const sceneWork=new SceneWork()
let entry=startupReadiness()
let bungeoppang: ReturnType<typeof createNaksBungeoppang> | undefined
let literatureCart: ReturnType<typeof createNaksLiteratureCart> | undefined
let bicycleStations: ReturnType<typeof createBikeStations> | undefined
let gpu:ReturnType<typeof gpuMemory>|undefined
let renderer: WebGLRenderer
let mode: Mode = 'drive'
let lamps: ReturnType<typeof streetLamps> = []
let streetMotion: StreetMotion | undefined
const lampAnchor = new Vector2(Infinity,0)
type AssetPhase = 'idle' | 'loading' | 'ready' | 'failed'
const assetPhases:Record<string,AssetPhase> = {
  aerial:'idle',contact:'idle',trees:'idle',environment:'idle',
}
const renderQuality = new RenderQuality()
let environmentReady:Promise<void>
let loadingMs = 0
const pose = { x:0,y:0,z:0,angle:0,speed:0,road:'' }
let touchTravelAngle = 0
let movementHeading = 0
const cameraLook = new Vector3()
const nextLook = new Vector3()
const nextCamera = new Vector3()
type MetroRoom = ReturnType<typeof createMetroHall> | ReturnType<typeof import('./metro-platform').createMetroPlatform>
  | ReturnType<typeof import('./sadang-passage').createSadangPassage>
const metroRooms = new Map<StreetLevel,MetroRoom>()
let naksAccess:readonly NaksAccess[]=[]
let naksHall:ReturnType<typeof createMetroHall>|undefined
const naksLinkedCamera=new PerspectiveCamera()
const naksWorldYaw=new Quaternion().setFromAxisAngle(new Vector3(0,1,0),naksHallAngle)
const naksLocalYaw=naksWorldYaw.clone().invert()
type PassageAction = {kind:'lyceum-lift'} | {kind:'none'} | {kind:'stairs'; stairs:MetroStairs} | {kind:'lift'; route:LiftRoute} | {kind:'campus-lift'; destination:'upper'|'transfer'} | {kind:'library-lift'; floor:LibraryLiftStop}
let passageAction: PassageAction = {kind:'none'}
const streetLifts:Record<Region,LiftRoute[]> = {nakseongdae:naksLiftRoutes('street'),'korea-university':[]}
type LiftCab = ReturnType<typeof import('./metro-lift').createMetroLift>
const navigation = new MetroNavigation<MetroRoom,LiftCab,typeof pose>()
type StationAction = {kind:'none'} | {kind:'enter'; point:Point} | {kind:'exit'}
let stationAction: StationAction = {kind:'none'}
let metroExits: Point[] = []
let lookOffset = 0
let pitchOffset = 0
let cameraMotion: 'snap' | 'track' = 'snap'
let manualFlight=false
let flightTransition: {
  origin: Vector3
  pitch: number
  elapsed: number
  duration: number
  altitude: number
} | undefined
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
function interruptFlight(){
  if(!flightTransition)return
  // Retain the current tilt when handing the camera back to the player.
  const run=Math.hypot(cameraLook.x-camera.position.x,cameraLook.z-camera.position.z)
  if(run>.01 && manualFlight){
    pitchOffset=limit(((camera.position.y-cameraLook.y)*149/run-62)/120,-.38,.61)
  }
  flightTransition=undefined
}

const playMeter = analyticsEnabled ? new PlayMeter(data => trackEvent('play_summary', data)) : undefined
if (playMeter) {
  const interact = () => playMeter.interact()
  document.addEventListener('pointerdown', interact, {passive:true, capture:true})
  document.addEventListener('keydown', interact, true)
  onAnalyticsExit(() => {
    playMeter.pause()
    playMeter.flush()
  })
}

const cameraControls = new CameraControls(canvas,element('camera-zoom'),(dx,dy)=>{
  interruptFlight()
  const sensitivity=1/camera.zoom
  if (mode==='walk') pose.angle += dx*.006*sensitivity
  else lookOffset += dx*.006*sensitivity
  const oldPitch = pitchOffset
  pitchOffset=limit(pitchOffset+dy*.005*sensitivity,-.38,.61)
  playMeter?.rotate(dx*.006*sensitivity,pitchOffset-oldPitch)
},()=>audio.unlock())

const frameTimes = new Float32Array(180)
let timingIndex = 0, timingSize = 0, fps = 0, p50 = 0, p95 = 0
let previous = 0, hudAt = 0, metricsAt = 0, steps = 0
let lastPaint = 0, paintInterval = 0, lastDraws = 0, triangles = 0, renderMs = 0
let presentedFrames=0
const actualSize = new Vector2()
let renderWidth = 0, renderHeight = 0

function applyLighting() {
  shadows.invalidate()
  streetReflection.invalidate()
  lampAnchor.x = Infinity
  const preset = presets[lighting]
  uniforms.sunDirection.value.set(preset.direction[0],preset.direction[1],preset.direction[2]).normalize()
  uniforms.fogColor.value.set(preset.fog)
  uniforms.zenith.value.set(preset.zenith)
  uniforms.sunlight.value.set(preset.light)
  uniforms.day.value = preset.day
  if(streetMotion)streetMotion.fountainLit=lighting==='night'
  sunlight.position.copy(uniforms.sunDirection.value).multiplyScalar(100)
  sunlight.color.set(preset.light)
  sunlight.intensity = preset.power
  ambient.intensity = preset.ambient
  scene.environmentIntensity = environmentLighting[lighting]
  ambient.color.set(lighting === 'night' ? '#8b9bc8' : '#d5e7f5')
  fog.color.copy(uniforms.fogColor.value)
  updateLightLabel()
}

// Resizing clears the WebGL back buffer. Coalesce requests while the game is
// paused and commit only inside a frame that will immediately draw the scene.
let resizePending = true
function requestResize() { resizePending = true }

function prepareProjection() {
  if (!resizePending) return
  const width=canvas.clientWidth,height=canvas.clientHeight
  if(width && height && camera.aspect!==width/height){
    camera.aspect=width/height
    camera.updateProjectionMatrix()
  }
}

function applyPendingResize() {
  if (!resizePending) return
  const width = canvas.clientWidth, height = canvas.clientHeight
  if (!width || !height) return
  resizePending = false
  if (width === renderWidth && height === renderHeight && renderQuality.ratio === renderer.getPixelRatio()) return
  if (renderWidth && (width >= height) !== (renderWidth >= renderHeight)) clearMotionInput()
  renderWidth = width
  renderHeight = height
  renderer.setDrawingBufferSize(width,height,renderQuality.ratio)
}

function setQuality(value: Quality) {
  renderQuality.select(value,window.devicePixelRatio,navigator.maxTouchPoints>0 && (canvas.clientWidth<720 || tabletView()))
  requestResize()
}

function updateLightLabel() {
  const label = t(lighting)
  lightLabel.textContent = label
  lightButton.setAttribute('aria-label',label)
}

const buildStages = {
  roads:[43,'startupRoads'],
  buildings:[62,'startupBuildings'],
  details:[81,'startupDetails'],
} as const satisfies Record<WorldBuildStage,readonly [number,string]>

let recoveryTimer:number|undefined
let recoveryDelayed=false
function retryRegion() {
  if(recoveryDelayed && session.overlay.kind==='graphics-recovery'){
    window.location.reload()
    return
  }
  const target = session.failedTarget
  if (target) void loadRegion(target.region,target.observation)
}

function updateLoadingOverlay() {
  const overlay = session.overlay
  const opening = startup.active
  loading.hidden = opening || overlay.kind === 'hidden'
  const stalled=recoveryDelayed && overlay.kind==='graphics-recovery'
  retry.hidden = opening || (overlay.kind !== 'region-failed' && !stalled)
  spinner.hidden = stalled || overlay.kind === 'region-failed' || overlay.kind === 'graphics-unavailable'

  if (opening) {
    startup.setInterruption(overlay.kind === 'graphics-recovery' && !stalled ? ()=>t('graphicsRecovery') : undefined)
    if (overlay.kind === 'region-failed') {
      startup.fail(()=>t('loadFailed',{place:localizePlace(districts[overlay.region].label)}),retryRegion)
    } else if (overlay.kind === 'graphics-unavailable' || stalled) {
      startup.fail(()=>t('graphicsUnavailable'),()=>window.location.reload())
    }
    return
  }
  switch (overlay.kind) {
    case 'initial':
      message.textContent = t('loading',{place:localizePlace(districts[defaultRegion].label)})
      break
    case 'region-loading':
    case 'region-failed':
      message.textContent = t(overlay.kind === 'region-failed' ? 'loadFailed' : 'loading',
        {place:localizePlace(districts[overlay.region].label)})
      break
    case 'graphics-recovery':
      message.textContent = t(stalled?'graphicsUnavailable':'graphicsRecovery')
      break
    case 'graphics-unavailable':
      message.textContent = t('graphicsUnavailable')
      break
  }
}

async function materialTexture(filename:string){
  return await gpuTexture(renderer,filename)??textures.loadAsync(import.meta.env.BASE_URL+'materials/'+filename+'.webp')
}

function fetchMaterial(filename: string, target: { value: Texture | null }, channel: number, detail = false, linear = false) {
  assetPhases[filename] = 'loading'
  void materialTexture(filename).then(texture => {
    if (!linear) texture.colorSpace = SRGBColorSpace
    texture.wrapS = texture.wrapT = RepeatWrapping
    texture.anisotropy = Math.min(4,renderer.capabilities.getMaxAnisotropy())
    if(startup.active && session.canRender)renderer.initTexture(texture)
    target.value = texture
    const flags = detail ? uniforms.detailReady.value : uniforms.materialReady.value
    flags.setComponent(channel,1)
    assetPhases[filename] = 'ready'
  }).catch(() => { assetPhases[filename] = 'failed' })
}

function overview() {
  if (!geography) return
  const [lon,lat,altitude,targetLon,targetLat] = districts[geography.data.id].overview
  const [lon0,lat0] = geography.data.origin
  pose.x = (lon-lon0)*111319.49*Math.cos(lat0*Math.PI/180)
  pose.z = (lat0-lat)*110987
  pose.y = altitude
  pose.angle = Math.atan2((targetLon-lon)*Math.cos(lat0*Math.PI/180),lat-targetLat)
  pose.speed = 0
  pose.road = ''
  cameraMotion = 'snap'
}

function spawn(resetCamera = true) {
  if (!geography || navigation.ride) return
  flightTransition=undefined
  manualFlight=false
  resetLibraryLift()
  const metro = navigation.room
  const metroEntry = navigation.entry
  if (metroEntry && metro) {
    const y = 'groundHeight' in metro ? metro.groundHeight(metroEntry.x,metroEntry.z) : 0
    Object.assign(pose,metroEntry,{y,speed:0})
    lookOffset = 0
    pitchOffset = isSadangPassage(metro.floor) && y > -1 ? .31 : 0
    cameraMotion = 'snap'
    return
  }
  if (campusSection && mode === 'walk') {
    goToObservation('ku-main-gate')
    return
  }
  if (mode === 'walk' && currentObservation === 'anam-exit2') {
    goToObservation(currentObservation)
    return
  }
  const [x,z,heading] = geography.data.spawn
  const hit = geography.nearest(x,z,true)
  const direction = hit?.segment.angle ?? heading
  const front = Math.cos(direction-heading) >= 0 || Boolean(hit?.segment.road[4])
  pose.x = hit?.x ?? x
  pose.z = hit?.z ?? z
  pose.y = hit?.y ?? geography.rawHeight(x,z)
  pose.angle = front ? direction : direction + Math.PI
  pose.road = hit?.segment.road[5] || ''
  pose.speed = 0
  if (mode === 'fly') overview()
  if (resetCamera) {
    setCurrentPlace(districts[geography.data.id].label,districts[geography.data.id].subtitle)
    lookOffset = 0
    pitchOffset = 0
    cameraMotion = 'snap'
  }
}

function setGroundTextures(data: WorldData) {
  assetPhases.aerial = assetPhases.contact = 'loading'
  uniforms.aerialReady.value = 0
  uniforms.aerialTexture.value?.dispose()
  uniforms.aerialTexture.value = null
  uniforms.aerialExtent.value.set(...data.bounds)
  uniforms.contactReady.value = 0
  uniforms.contactTexture.value?.dispose()
  uniforms.contactTexture.value = null
  textures.load(import.meta.env.BASE_URL + 'world/' + data.id + '.webp', texture => {
    if (geography?.data !== data) {
      texture.dispose()
      return
    }
    texture.colorSpace = SRGBColorSpace
    uniforms.aerialTexture.value = texture
    uniforms.aerialReady.value = 1
    assetPhases.aerial = 'ready'
  }, undefined, () => {
    if (geography?.data === data) assetPhases.aerial = 'failed'
  })
  textures.load(import.meta.env.BASE_URL + 'world/' + data.id + '-contact.webp', texture => {
    if (geography?.data !== data) {
      texture.dispose()
      return
    }
    uniforms.contactTexture.value = texture
    uniforms.contactReady.value = 1
    assetPhases.contact = 'ready'
  }, undefined, () => {
    if (geography?.data === data) assetPhases.contact = 'failed'
  })
}

let trafficSignLoad: Promise<void> | undefined
function loadTrafficSigns() {
  trafficSignLoad ??= gpuTexture(renderer,'traffic-plates').then(async t=>t??await textures.loadAsync(trafficSignImage)).then(texture=>{
    texture.colorSpace = SRGBColorSpace
    texture.anisotropy = Math.min(8,renderer.capabilities.getMaxAnisotropy())
    uniforms.trafficSignAtlas.value = texture
    uniforms.trafficSignRows.value = texture.image.height/128
  }).catch(error=>{
    trafficSignLoad = undefined
    console.warn('고려대 산책 도로 표지판 텍스처를 불러오지 못했습니다.',error)
  })
  return trafficSignLoad
}

function setSurfaceMaterials(group:Group) {
  for(const mesh of group.children) {
    if(mesh instanceof Mesh && (mesh.name.startsWith(canopyGlazingPrefix)||mesh.name.startsWith(shopGlazingPrefix)))mesh.material=streetGlazing
  }
}
function dropSurfacePack(objects:Set<import('three').Object3D>){
  worldTiles?.drop(objects)
  const removed=new Group()
  for(const object of objects)removed.add(object)
  disposeWorld(removed)
}

function attachSurfacePack(group:Group,replace:boolean) {
  if(!world||!surfaces)return
  setSurfaceMaterials(group)
  const affectsReflection=streetReflection.markWorld(group)
  shadows.markCasters(group)
  if(replace || affectsReflection)streetReflection.invalidate()
  if(replace){
    worldTiles?.dispose()
    disposeWorld(surfaces)
    world.add(group)
    surfaces=group
    worldTiles=trackWorldTiles(group,undefined,shadows.inPass,campus?.visibility.hidesSurface)
    if(stationTrees.kind==='ready')stationTrees.detail.dispose()
    stationTrees={kind:'idle'}
  }else{
    worldTiles?.extend(group)
    surfaces.add(...group.children.slice())
  }
}

// Build in a detached group. The region owns it both before and after
// publication, including a failed/replaced load with an outstanding worker.
function prepareCrowd(terrain:Geography,traffic:ReturnType<typeof createTraffic>,start:readonly number[],
                      shops:ReturnType<typeof prepareShops>|undefined,signal:AbortSignal,map:Promise<Group>,rate?:number){
  const root=new Group()
  const controller=new AbortController()
  const lifetime=AbortSignal.any([controller.signal,signal])
  const cancel=()=>controller.abort()
  const ready=Promise.all([import('./pedestrians'),shops]).then(([{createPedestrians},art])=>{
    lifetime.throwIfAborted()
    return createPedestrians(terrain,root,uniforms,traffic.signalPlan,traffic.signalTime,async atlases=>{
      await Promise.allSettled(atlases.map(({image})=>image instanceof HTMLImageElement && image.decode()))
      for(const atlas of atlases){
        await sceneWork.schedule('people',()=>{
          if(session.canRender && !renderer.getContext().isContextLost())renderer.initTexture(atlas)
        },lifetime)
      }
    },art?.catalog.paths,name=>gpuTexture(renderer,name),{
      start,signal:lifetime,work:sceneWork,walks:art?.walks,plan:preloadPlan(navigator,rate),mapReady:map.then(()=>{},()=>{}),
      warm(group,shadow){
        if(!session.canRender || renderer.getContext().isContextLost())return
        renderer.compile(group,camera,scene)
        if(lighting!=='night' && !tabletView())shadow?.compile(renderer)
      },
    })
  }).then(group=>{
    if(lifetime.aborted){group.dispose();return}
    lifetime.addEventListener('abort',()=>group.dispose(),{once:true})
    return group
  }).catch(error=>{
    if(!lifetime.aborted)console.warn('고려대 산책 보행자 데이터를 불러오지 못했습니다.',error)
  })
  return {ready,cancel,root}
}

async function loadRegion(id: Region, observation = '') {
  const opening = startup.active
  if (session.active === id && !session.pending) {
    session.useActiveRegion()
    updateLoadingOverlay()
    goToObservation(observation)
    return
  }
  clearMotionInput()
  leaveMetro()
  naksHall?.dispose()
  naksHall=undefined
  const request = session.startRegion(id,observation)
  const start = performance.now()
  const progressive=id==='korea-university' && tabletView()
  const backgroundSigns=progressive || (opening && id==='korea-university')
  const roadSigns = backgroundSigns?undefined:loadTrafficSigns()
  if(opening)entry=startupReadiness()
  const readiness=entry
  if (opening) {
    const regionName = () => localizePlace(districts[id].label)
    startup.setDestination(regionName)
    startup.advance(18,()=>t('loading',{place:regionName()}))
  }
  updateLoadingOverlay()
  let shopLoad:ReturnType<typeof prepareShops>|undefined
  let preparedWorld: typeof world
  let preparedAtlas: Texture | undefined
  const disposePrepared: (()=>void)[] = []
  try {
    const signal=request.controller.signal
    const target=getObservation(request.observation)
    const report=opening?(stage:WorldBuildStage)=>{
      if(!session.isCurrent(request))return
      const [progress,key]=buildStages[stage]
      startup.advance(progress,()=>t(key))
    }:undefined
    const fleet=progressive ? primeTraffic() : undefined
    if(fleet)disposePrepared.push(fleet.dispose)
    const survey=fetchSurvey(id,signal)
    const early=id==='korea-university' && target && 'camera' in target ? target.camera : undefined
    const cache=early && prefetchWorld(early,signal,lighting,report)
    if(early)shopLoad=prepareShops(signal,early)
    const campusModule=id==='korea-university' ? import('./ku-campus') : undefined
    const response=await survey
    if (!response.ok) throw new Error('지도 파일 HTTP ' + response.status)
    const bytes=await response.arrayBuffer()
    const data: WorldData = JSON.parse(new TextDecoder().decode(bytes))
    if (data.id !== id || data.version !== 1) throw new Error('지도 파일 형식이 일치하지 않습니다.')
    if (!session.isCurrent(request)) return
    if (opening) startup.advance(30,()=>t('startupTerrain'))
    if(id==='korea-university')shopLoad??=prepareShops(signal,data.spawn)
    const archive=id==='korea-university' && globalThis.crypto?.subtle ?
      {source:digest(bytes),cache:cache??prefetchWorld(data.spawn,signal,lighting,report)}:undefined
    const terrain=new Geography(data)
    const worker=prepareMeshes(terrain,sharedMaterial,signal,report,archive)
    const next=preparedWorld=new Group()
    const traffic=createTraffic(terrain,next,fleet)
    const crowd=prepareCrowd(terrain,traffic,early??data.spawn,shopLoad,signal,worker,surveyRate(response.url))
    disposePrepared.push(crowd.cancel)
    if(opening){
      readiness.track('people',crowd.ready.then(group=>!!group))
      readiness.track('audio',audio.prepare())
    }
    // Campus decoration and mesh generation only share the immutable survey.
    // Stage separately, then attach in the original order once both succeed.
    const decorations=new Group()
    const assembly=async()=>{
      if(!campusModule)return
      const [{createKuCampus},artwork]=await Promise.all([campusModule,shopLoad])
      if(!session.isCurrent(request))return
      if(opening && !renderer.getContext().isContextLost()){
        // Submit program compilation immediately before synchronous street
        // assembly. An intervening image upload would serialize the driver
        // and JS threads on devices without parallel shader compilation.
        const warmup=new Group()
        warmup.add(new Mesh(dome.geometry,sharedMaterial),new Mesh(dome.geometry,streetGlazing))
        renderer.compile(warmup,camera,scene)
        streetReflection.compile(renderer,dome,camera,scene)
        renderer.getContext().flush()
      }
      const campus=createKuCampus(terrain,decorations,artwork,sceneWork)
      shopLoad=undefined
      disposePrepared.push(()=>campus.dispose())
      if(progressive)campus.prepareEntry(early??data.spawn)
      // Desktops have room to warm the full campus before the first frame.
      if(canWarmSurroundings())campus.prepareDetail()
      // On a cold connection use the time spent downloading the street to
      // link the actual material variants, including the HDR environment.
      if(opening)void environmentReady.then(()=>{
        if(session.isCurrent(request) && session.canRender && decorations.children.length &&
            !renderer.getContext().isContextLost())renderer.compile(decorations,camera,scene)
      }).catch(error=>console.warn('Campus shader warmup unavailable',error))
      return {campus,previews:artwork?.distant.quick?.ready}
    }
    // The survey sheet only decorates existing facades. Start decoding
    // alongside the geometry and transfer ownership after the region swap.
    const loadSheet=shopLoad
    const sheet=async()=>prepareStorefrontAtlas(data,renderer.capabilities.maxTextureSize,signal,await loadSheet,renderer)
    const atlas=async()=>{
      if(backgroundSigns)return
      const signs=await sheet()
      preparedAtlas=signs?.texture
      return signs
    }
    const [meshes,art,details]=await Promise.allSettled([worker,atlas(),assembly()])
    if(meshes.status==='rejected')throw meshes.reason
    const base=meshes.value
    const preparedStream=streams.get(base)
    if(preparedStream)disposePrepared.push(()=>preparedStream.dispose())
    next.add(base)
    setSurfaceMaterials(base)
    if(details.status==='rejected')throw details.reason
    if(art.status==='rejected')throw art.reason
    if(opening && preparedAtlas && session.canRender && session.isCurrent(request))renderer.initTexture(preparedAtlas)
    const shops=art.value
    const preparedCampus=details.value?.campus
    if(preparedCampus)next.add(...decorations.children.slice())
    if (!backgroundSigns) await roadSigns
    if (!session.isCurrent(request)) return
    if (opening) startup.advance(91,()=>t('startupFrame'))
    const preparedLyceum=id==='korea-university' ? createLyceumLift() : undefined
    if(preparedLyceum) {
      next.add(preparedLyceum.group)
      disposePrepared.push(()=>preparedLyceum.disposeMaterials())
    }
    const preparedLift=id==='korea-university' ? createLibraryLift((x,z)=>terrain.meshHeight(x,z)) : undefined
    const preparedMuseumLifts=preparedLift?museumCars.map(createMuseumLift):[]
    for(const lift of preparedMuseumLifts){
      next.add(lift.group)
      disposePrepared.push(()=>lift.disposeMaterials())
    }
    if (preparedLift) {
      next.add(preparedLift.group)
      disposePrepared.push(()=>preparedLift.disposeMaterials())
    }
    const signs = stationSigns(terrain)
    if (signs) next.add(signs)
    const exits = data.points.filter(p => p[0] === 1 && Object.hasOwn(streetEntries,p[3].split('|')[0]))
    const access = id === 'nakseongdae' ? naksAccessPlan(terrain) : []
    const nextLamps = streetLamps(terrain)
    const motion = new StreetMotion(terrain,nextLamps)
    if(fleet)prepareParking(next,fleet.parked)
    const naks=id==='nakseongdae' ? await import('./naks-street-props') : undefined
    signal.throwIfAborted()
    naks?.addSamhoParkedVehicles(terrain,next)
    if(id==='korea-university') {
      addParkedVehicles(next,[truck8],()=>hubRoad,'고려대로24가길 8 · 이룬삼겹 앞')
      addParkedVehicles(next,parkedMarket,(x,z)=>terrain.meshHeight(x,z)+.185,'안암로9가길 삼거리')
      addParkedVehicles(next,parked24,(x,z)=>terrain.meshHeight(x,z)+.217,'고려대로24길 24 후면')
      addParkedVehicles(next,hillCars,(x,z)=>terrain.meshHeight(x,z)+.217,'고려대로22길 옹벽 앞')
      addParkedVehicles(next,[truck86],(x,z)=>terrain.meshHeight(x,z)+.199,'옆살이길 작품86 앞')
      addParkedVehicles(next,[curb83],(x,z)=>terrain.meshHeight(x,z)+.204,'안암로 83 앞')
      addParkedVehicles(next,garageCars,()=>floor83(0),'안암로 83 실내 주차장')
      addParkedVehicles(next,[sedan87],()=>base87+.172,'안암로 87 · 대영자동차공업사')
      addParkedVehicles(next,[pochaCar],(x,z)=>terrain.meshHeight(x,z)+.201,'고려대로24가길 · 고연전포차 옆')
      addParkedVehicles(next,parked15,(x,z)=>terrain.meshHeight(x,z)+.202,'정암빌딩 북쪽 주차장')
      const [driveX,driveZ]=palosPoint(...parkedSpot)
      addParkedVehicles(next,[{x:driveX,z:driveZ,angle:-Math.PI/2,model:'sportage',paint:'#f4f3ee',followGrade:true}],
        (x,z)=>terrain.meshHeight(x,z)+.192,'팔로스 남측 진입로')
      addParkedVehicles(next,parked11,(x,z)=>terrain.meshHeight(x,z)+.202,'또렷안경원 북쪽 주차장')
      addParkedVehicles(next,[suv31],(x,z)=>terrain.meshHeight(x,z)+.198,'고려대로24길 31 · 귀빈 옆')
      addParkedVehicles(next,forkCars,(x,z)=>terrain.meshHeight(x,z)+.195,'고려대로24가길 · 동쪽 주차장')
      addParkedVehicles(next,[parked35],(x,z)=>terrain.meshHeight(x,z)+.198,'고려대로24길 35 · 이디야 북측')
      addParkedVehicles(next,[car37],(x,z)=>terrain.meshHeight(x,z)+.198,'고려대로24길 37 · 프랭크버거 옆')
      addParkedVehicles(next,[side87],(x,z)=>terrain.meshHeight(x,z)+.197,'안암로 87 · 북측')
      addParkedVehicles(next,[...lot49Cars,rampVan],(x,z)=>terrain.meshHeight(x,z)+.206,'고려대로26길 49 후면 주차장')
      addParkedVehicles(next,yardCars,(x,z)=>terrain.meshHeight(x,z)+.11,'고려대로24길 51 후면 주차장')
      addParkedVehicles(next,laneCars,()=>30.175,'개운사길 27~32 주차 공간')
      addParkedVehicles(next,[serviceTruck],()=>30.15,'개운사길 22-2 진입로')
      addParkedVehicles(next,textileFleet,()=>textileParking.base,'개운사길 9')
      const garage=bohemianFloor((x,z)=>terrain.meshHeight(x,z))+garageRise
      addParkedVehicles(next,bohemianCars,()=>garage,'고려대로27길 18')
      const pavement=sobaFloor((x,z)=>terrain.meshHeight(x,z))+sobaParkingLevel
      addParkedVehicles(next,sobaCars,()=>pavement,'고려대로27길 17')
    }
    if(preparedCampus)for(const car of next.children)if(car instanceof ParkedCar)preparedCampus.visibility.includeParkedCar(car)
    const buses = createBusTraffic(terrain,next)
    const preparedBikes = naks?.createBikeStations(terrain,next)
    if (preparedBikes) disposePrepared.push(()=>preparedBikes.dispose())
    const preparedStall = naks?.createNaksBungeoppang(terrain,next)
    if (preparedStall) disposePrepared.push(()=>preparedStall.dispose())
    const preparedCart = naks?.createNaksLiteratureCart(terrain,next,uniforms)
    if (preparedCart) disposePrepared.push(()=>preparedCart.dispose())

    // Do not synchronously paint every shop when geometry wins the race
    // against decoding the preview sheet, especially on a local cache hit.
    if(opening && preparedCampus){
      // Avoid painting hundreds of signs when the compact sheet is about to
      // arrive. Bound the wait, including on a stalled or failed connection.
      const remaining=Math.max(380,Math.min(850,4080-performance.now()))
      let timer=0
      await Promise.race([
        Promise.all([details.value?.previews,environmentReady]),
        new Promise(resolve=>{timer=window.setTimeout(resolve,remaining)}),
      ]).finally(()=>clearTimeout(timer))
    }
    if(!session.isCurrent(request))return
    // Compile the street behind the camera as well as the opening view.
    // Do this after assembly so the shaders use the loaded environment.
    if(opening && preparedCampus && session.canRender && !renderer.getContext().isContextLost()){
      readiness.track('programs',Promise.all([
        renderer.compileAsync(next,camera,scene),
        renderer.compileAsync(new Mesh(dome.geometry,preparedCampus.monumentMaterials),camera,scene),
        renderer.compileAsync(crowd.root,camera,scene),
        preparedCampus.visibility.batches.compile(renderer,camera,scene),
        traffic.compile(renderer,camera,scene),
      ]))
    }
    uniforms.storefrontAtlas.value?.dispose()
    uniforms.storefrontAtlas.value = preparedAtlas ?? null
    preparedAtlas = undefined
    uniforms.storefrontRows.value = shops?.rows ?? 0
    bungeoppang?.dispose()
    literatureCart?.dispose()
    bicycleStations?.dispose()
    cancelCrowd?.()
    cancelCrowd=crowd.cancel
    pedestrians = {kind:'idle'}
    if (stationTrees.kind === 'ready') stationTrees.detail.dispose()
    stationTrees = { kind:'idle' }
    resetLibraryLift()
    sportsMirrors.dispose()
    stream?.dispose()
    worldTiles?.dispose()
    if (world) disposeWorld(world)
    libraryLift?.disposeMaterials()
    lyceumLift?.disposeMaterials()
    lyceumLift=preparedLyceum
    libraryLift=preparedLift
    for(const lift of museumLifts)lift.disposeMaterials()
    museumLifts=preparedMuseumLifts
    campus?.dispose()
    campus=preparedCampus
    uniforms.kuPlaza.value=campus ? 1 : 0
    motion.fountainLit=lighting==='night'
    campusSection=''
    businessLiftRide=undefined

    world = next
    if(backgroundSigns){
      const signsReady=sheet().then(signs=>{
        if(!signs)return false
        if(world!==next){signs.texture.dispose();return false}
        uniforms.storefrontAtlas.value=signs.texture
        uniforms.storefrontRows.value=signs.rows
        return true
      }).catch(error=>{
        if(world===next)console.warn('Survey signs unavailable',error)
        return false
      })
      const installed=Promise.all([signsReady,loadTrafficSigns()]).then(([ok])=>ok)
      if(opening)readiness.track('signs',installed)
    }
    surfaces=base
    stream=preparedStream
    worldTiles=trackWorldTiles(base,undefined,shadows.inPass,campus?.visibility.hidesSurface)
    preparedWorld = undefined
    disposePrepared.length = 0
    geography = terrain
    metroExits = exits
    naksAccess = access
    lamps = nextLamps
    streetMotion = motion
    lampAnchor.x = Infinity
    streetReflection.invalidate()
    bicycleStations=preparedBikes
    scene.add(world)
    streetReflection.markWorld(world)
    shadows.markCasters(scene)
    roadTraffic = traffic
    uniforms.trafficSignalStates.value=traffic.signalTexture
    scheduledBuses = buses
    pedestrians = {kind:'loading'}
    void crowd.ready.then(group=>{
      if(world!==next)return
      if(!group){pedestrians={kind:'failed'};return}
      next.add(crowd.root)
      pedestrians={kind:'ready',group}
    })
    bungeoppang = preparedStall
    literatureCart = preparedCart
    trafficSound.distance = busSound.distance = Infinity
    soundSurveyAt = -Infinity
    setCurrentPlace(districts[id].label,districts[id].subtitle)
    minimap.setWorld(data,mapLandmarks(id),districts[id].label)
    element('bike-map-legend').hidden = id !== 'nakseongdae'
    for (const button of mapOpeners) button.disabled = false
    setGroundTextures(terrain.data)
    spawn()
    goToObservation(request.observation)
    updateHUD()
    session.finishRegion(request)
    updateLoadingOverlay()
    loadingMs = performance.now() - start
    timingSize = 0
    timingIndex = 0
  } catch(error) {
    if (!session.isCurrent(request)) return
    console.error('고려대 산책 지역 로딩 실패',id,error)
    session.failRegion(request)
    updateLoadingOverlay()
  } finally {
    if(shopLoad)void shopLoad.then(assets=>assets?.dispose())
    for (const dispose of disposePrepared) dispose()
    if (preparedWorld) disposeWorld(preparedWorld)
    preparedAtlas?.dispose()
  }
}

function updatePlaneTreeDetail() {
  if (!world || !geography || session.pending) return
  const campus=session.active==='korea-university'
  if (!campus && session.active!=='nakseongdae') return
  let distance=Infinity
  if(campus){
    for(const {x,z} of plazaTreeAnchors){
      distance=Math.min(distance,(pose.x-x)**2+(pose.z-z)**2+(pose.y-geography.meshHeight(x,z))**2)
    }
  }else distance=(pose.x+20)**2+(pose.z+27)**2+(pose.y-49)**2
  if (stationTrees.kind === 'ready') {
    const {group,fallback}=stationTrees.detail
    const inside=distance<(group.visible ? 178 : 158)**2
    if (inside!==group.visible) {
      group.visible=inside
      fallback.visible=!inside
      shadows.invalidate()
    }
    return
  }
  if (stationTrees.kind !== 'idle' || distance>220**2) return
  // The canopy is a survey mesh. Don't walk the thousands of unrelated
  // campus decorations every frame while its pack is still in flight.
  const fallback=surfaces?.getObjectByName(campus?dakjangPlaneFallback:naksPlaneTreeFallback)
  if (!fallback) return
  stationTrees = { kind:'loading' }
  const regionWorld=world, regionSurfaces=surfaces, terrain=geography
  void import('./naks-plane-trees').then(({loadPlaneTrees})=>loadPlaneTrees(
    terrain,fallback,campus?plazaTrees:naksPlaneTrees,sceneWork,
    ()=>world===regionWorld && surfaces===regionSurfaces && !!fallback.parent,
  )).then(detail=>{
    if (world!==regionWorld||surfaces!==regionSurfaces) {
      detail.dispose()
      return
    }
    stationTrees = { kind:'ready', detail }
    regionWorld.add(detail.group)
    shadows.markCasters(scene)
  }).catch(error=>{
    if (world!==regionWorld||surfaces!==regionSurfaces) return
    if(!fallback.parent){stationTrees={kind:'idle'};return}
    stationTrees = { kind:'failed' }
    console.warn('고려대 산책 가로수 세부 모델을 불러오지 못했습니다.',error)
  })
}

function changeMode(target: Mode) {
  if (mode === target || lyceumRide || libraryLiftRide) return
  if (campusSection && campusSection!==campusStairSection && target==='drive') return
  const indoors=!!navigation.room || !!campusSection
  leaveMetro()
  const previous = mode
  const flying=target==='fly' || previous==='fly'
  const heading=pose.angle+lookOffset
  const origin=camera.position.clone()
  const pitch=Math.atan2(cameraLook.y-origin.y,Math.hypot(cameraLook.x-origin.x,cameraLook.z-origin.z))
  let animate=flying && !indoors && !reduceMotion.matches && cameraMotion!=='snap'

  if (target === 'fly') {
    campusSection=''
    businessLiftRide=undefined
    if (geography) {
      const ground=geography.meshHeight(pose.x,pose.z)
      const roof=geography.flightRoof(pose.x,pose.z,origin.y)
      // Never animate through an indoor ceiling or basement slab.
      if(roof>origin.y || origin.y<ground-.5)animate=false
      pose.y=takeoffTarget(ground,roof>origin.y ? roof+4 : Math.max(origin.y,pose.y))
    }
  } else if (geography && streetMotion) {
    const {x,y,z}=pose
    const angle=flying ? heading : pose.angle
    // Keep the current view where the vehicle fits. From a plaza stairway
    // go directly to the street, never onto the surface above the stairs.
    let position=campusSection ? undefined : streetMotion.placeNearby({x,y,z,angle},target)
    if (!position && target==='drive') {
      position=streetMotion.placeOnRoad(x,z,angle)
      animate=false
    } else if (!position && previous==='fly') {
      const road=geography.nearest(x,z,true)
      const landing=road && streetMotion.place(road.x,road.z,road.y,angle,target)
      if (landing) position={...landing,angle}
    }
    if (!position) return
    campusSection=''
    Object.assign(pose,position)
    // A distant fallback street is a relocation, not a clear descent path.
    if(animate && (Math.hypot(x-pose.x,z-pose.z)>3 || geography.flightRoof(pose.x,pose.z,pose.y+2)>pose.y+2))animate=false
  }
  setMode(target)
  if(!flying || !geography)return
  manualFlight=target==='fly'
  if(manualFlight)pose.angle=heading
  if(animate){
    const altitude=pose.y
    const endY=altitude+(manualFlight?0:target==='walk'?1.72:3.36)
    flightTransition={origin,pitch,elapsed:0,duration:flightDuration(Math.abs(endY-origin.y)),altitude}
    if(manualFlight)pose.y=origin.y
    cameraMotion='track'
  }
}

function setMode(target: Mode) {
  jump.reset()
  jumpButton.hidden=target!=='walk'
  flightTransition=undefined
  manualFlight=false
  if (mode === target) return
  mode = target
  touchTravelAngle = 0
  pose.speed = 0
  lookOffset = 0
  pitchOffset = 0
  cameraMotion = 'snap'
  clearMotionInput()
  touch.setMode(target)
  flightControls.show(target==='fly')
  for (const button of modeButtons) button.setAttribute('aria-pressed',String(button.dataset.mode === mode))
}

let currentPlaceDetail = ''
let currentObservation = ''
let previousZoom: number | undefined
function setCurrentPlace(name: string, detail = name, observation = '') {
  if (previousZoom !== undefined) {
    const previous = getObservation(currentObservation)
    if (previous && 'zoom' in previous && cameraControls.zoom === previous.zoom) cameraControls.setZoom(previousZoom)
    previousZoom = undefined
  }
  currentObservation = observation
  for (const button of sceneButtons) {
    if (observation && button.dataset.scene === observation) button.setAttribute('aria-current','location')
    else button.removeAttribute('aria-current')
  }
  setPlaceText(place,name)
  currentPlaceDetail = detail
}

function goToObservation(id: string) {
  if (!geography) return
  const target = getObservation(id)
  if (!target || target.region !== geography.data.id) return
  const button = sceneButtons.find(button => button.dataset.scene === id)
  const shared = button?.closest('[data-campus="shared"]')
  const science = id.startsWith('ku-sci-') || (shared && selectedCampus === 'science')
  showCampus(target.region === 'nakseongdae' ? 'nakseongdae' : science ? 'science' : 'humanities')
  resetLibraryLift()
  leaveMetro()
  campusSection=''
  businessLiftRide=undefined
  if ('exit' in target) {
    const point = geography.data.points.find(p => p[0] === 1 && p[3] === target.exit)
    if (point) placeAtEntrance(geography,point,id)
    return
  }
  const [x,z,angle] = target.camera
  const {flightHeight}=target
  setMode(flightHeight===undefined?'walk':'fly')
  const title=target.title
  const shortName=target.label ?? districts[geography.data.id].label
  const selectedName=button?.dataset.geoText
  setCurrentPlace(selectedName ?? title ?? shortName,title,id)
  if (target.zoom !== undefined) {
    previousZoom = cameraControls.zoom
    cameraControls.setZoom(target.zoom)
  }
  pose.x = x
  pose.z = z
  pose.angle = angle
  const loadedGeo = geography
  const ground = target.floor?.((px,pz)=>loadedGeo.meshHeight(px,pz)) ?? loadedGeo.rawHeight(x,z)
  if ('campusLevel' in target && typeof target.campusLevel==='string') {
    campusSection=target.campusLevel
    pose.y=ground
  } else pose.y = flightHeight===undefined ? loadedGeo.walkHeight(x,z,ground) ?? ground : ground+flightHeight
  pose.speed = 0
  lookOffset = 0
  pitchOffset = 'pitch' in target && typeof target.pitch === 'number' ? target.pitch : 0
  cameraMotion = 'snap'
  clearMotionInput()
}

function placeAtEntrance(geo: Geography,point: Point,observation: string,outward = false) {
  const {local,fx,fz,station,number,powered} = entranceFrame(geo,point)
  setCurrentPlace(station + '역 ' + number + '번 출구',undefined,observation)
  const naks = station === '낙성대'
  const side = powered?.lane ?? (naksWalkThroughExits.has(point[3]) ? 0 : .65)
  const widerView = naks && !outward && [5.4,6.15,6.9,7.65].every(distance => {
    const [x,,z] = local(side,0,distance)
    return geo.walkable(x,z)
  })
  const preferred = local(side,0,widerView ? 7.65 : 5.4)
  const safe = geo.walkable(preferred[0],preferred[2]) ? preferred : local(powered ? side : 0,0,2.1)
  const [x,,z] = safe
  const toward = powered || (point[1] === x && point[2] === z) ? Math.atan2(-fx,-fz) : Math.atan2(point[1]-x,point[2]-z)
  setMode('walk')
  Object.assign(pose,{x,z,y:geo.rawHeight(x,z),angle:toward+(outward?Math.PI:0),speed:0,road:''})
  lookOffset = 0
  const entrancePitch = naks ? -.04 : .17
  pitchOffset = !outward && streetStairAt(geo,point[1],point[2]) ? entrancePitch : 0
  cameraMotion = 'snap'
  clearMotionInput()
  updateHUD()
}

function syncPassageControls() {
  const entrancePending = navigation.pending === 'entrance'
  metroButton.disabled = entrancePending
  metroButton.setAttribute('aria-busy',String(entrancePending))
  stairsButton.disabled = navigation.busy
  stairsButton.setAttribute('aria-busy',String(navigation.pending === 'stairs' || navigation.pending === 'lift'))
  updatePassageStatus()
}

function updatePassageStatus() {
  const failed = navigation.failed
  const button = failed === 'entrance' ? metroButton : stairsButton
  const status = failed && !button.hidden ? t('passageUnavailable') : ''
  metroStatus.hidden = !status
  if (metroStatus.textContent !== status) metroStatus.textContent = status
}

function leaveMetro(returnTo?:typeof pose,walkingThrough=false,exitSubtitle?:string) {
  const previous = navigation.leave()
  syncPassageControls()
  if (!previous) return
  if (previous.kind === 'lift') previous.ride.cab.dispose()
  for (const room of metroRooms.values()) if (room!==naksHall) room.dispose()
  metroRooms.clear()
  minimap.setMetro()
  Object.assign(pose,returnTo ?? previous.surface.pose)
  setCurrentPlace(exitSubtitle ?? previous.surface.place ?? previous.surface.subtitle,exitSubtitle ?? previous.surface.subtitle)
  if (!walkingThrough) {
    pose.speed=0
    lookOffset = 0
    pitchOffset = 0
    cameraMotion = 'snap'
    clearMotionInput()
  }
  updateHUD()
}

async function compileUndergroundRoom(room: Pick<MetroRoom,'scene' | 'dispose'>) {
  try {
    await renderer.compileAsync(room.scene,camera)
  } catch (error) {
    room.dispose()
    throw error
  }
}

async function toggleMetro() {
  if (navigation.ride || campusSection) return
  const metro = navigation.room
  if (metro) {
    leaveMetro()
    return
  }
  if (stationAction.kind !== 'enter' || mode !== 'walk' || session.pending || navigation.busy) return
  const {point} = stationAction
  const [station,number] = point[3].split('|') as [StationName,string]
  if (!Object.hasOwn(streetEntries,station)) return
  const hall = station==='낙성대' && naksAccess.length ? prepareNaksHall(Number(number)) : createMetroHall(station,Number(number))
  metroRooms.set(hall.floor,hall)
  navigation.enter(hall,hall.entry,{pose:{...pose},subtitle:currentPlaceDetail,place:place.dataset.geoText})
  minimap.setMetro(hall)
  setCurrentPlace(station + '역 · ' + floorNames[hall.floor])
  pose.road = station + '역 ' + number + '번 출구'
  clearMotionInput()
  spawn()
  updateHUD()
}

function rebaseNaksCamera(indoors:boolean) {
  const convert=indoors ? toNaksHall : toNaksStreet
  const height=indoors ? -naksHallElevation : naksHallElevation
  for(const point of [camera.position,cameraLook]) {
    const [x,z]=convert(point.x,point.z)
    point.set(x,point.y+height,z)
  }
}

function prepareNaksHall(number:number) {
  naksHall ??= createMetroHall('낙성대',number,naksAccess)
  const [x,z,angle]=naksHallEntry(naksAccess,number)
  Object.assign(naksHall.entry,{x,z,angle})
  return naksHall
}

function followNaksAccess() {
  const metro = navigation.room
  if (metro) {
    if(metro.floor!=='hall' || metro.station!=='낙성대') return
    const approach=findNaksAccess(naksAccess,pose.x,pose.z)
    pose.road=approach ? `낙성대역 ${approach.link.number}번 출구 ${approach.link.stairs.powered ? '에스컬레이터' : '계단'}` : '대합실 통로'
    if (!approach || approach.run>-.63) return
    const [x,z]=toNaksStreet(pose.x,pose.z)
    rebaseNaksCamera(false)
    const exitSubtitle='낙성대역 '+approach.link.number+'번 출구'
    leaveMetro({...pose,x,z,y:pose.y+naksHallElevation,angle:pose.angle+naksHallAngle,road:''},true,exitSubtitle)
    return
  }
  const [x,z]=toNaksHall(pose.x,pose.z)
  const approach=findNaksAccess(naksAccess,x,z)
  if (!approach || approach.run<(approach.link.stairs.powered ? .26 : .74) || approach.run>2.1) return
  const {link}=approach
  const hall=prepareNaksHall(link.number)
  const {stairs}=link
  const safeX=stairs.x+stairs.fx*4.6, safeZ=stairs.z+stairs.fz*4.6
  const surfacePose={x:safeX,z:safeZ,y:geography!.rawHeight(safeX,safeZ),angle:Math.atan2(stairs.fx,stairs.fz),speed:0,road:''}
  const surfaceSubtitle='낙성대역 '+link.number+'번 출구'
  metroRooms.set('hall',hall)
  navigation.enter(hall,hall.entry,{pose:surfacePose,subtitle:surfaceSubtitle})
  rebaseNaksCamera(true)
  Object.assign(pose,{x,z,y:pose.y-naksHallElevation,angle:pose.angle-naksHallAngle,
    road:surfaceSubtitle+(stairs.powered ? ' 에스컬레이터' : ' 계단')})
  minimap.setMetro(hall)
  setCurrentPlace('낙성대역 · 지하 1층 대합실')
  updateHUD()
}

async function boardLift(route: LiftRoute) {
  const geo = geography, from = navigation.room
  if (!geo || session.pending || mode !== 'walk' || !atLift(route.from,pose.x,pose.z)) return
  const request = navigation.begin('lift')
  if (!request) return
  const valid = () => navigation.isCurrent(request) && geography === geo && !session.pending &&
    navigation.room === from && mode === 'walk' && atLift(route.from,pose.x,pose.z)
  syncPassageControls()
  let pendingRoom: MetroRoom | undefined
  let cab: LiftCab | undefined
  const station=route.lift.station
  try {
    const {createMetroLift} = await import('./metro-lift')
    if (!valid()) return
    const floor = route.to.floor
    let destination = floor === 'street' ? undefined : metroRooms.get(floor)
    if (floor === 'hall') destination ??= naksHall
    if (!destination && floor !== 'street') {
      if (floor === 'hall') {
        destination = createMetroHall('낙성대',6,naksAccess)
      } else {
        const {createMetroPlatform} = await import('./metro-platform')
        if (!valid()) return
        destination = createMetroPlatform(station,floor)
      }
      await compileUndergroundRoom(destination)
      pendingRoom = destination
      if (!valid()) return
    }
    const elevation = (stop: LiftStop) => {
      if (stop.floor === 'platform2') return -route.lift.distance
      return stop.floor === 'street' ? route.lift.distance : 0
    }
    const nextCab = createMetroLift(route,elevation(route.from),elevation(route.to))
    await compileUndergroundRoom(nextCab)
    cab = nextCab
    if (!valid()) return
    if (destination) metroRooms.set(destination.floor,destination)
    if (pendingRoom && 'accessMesh' in pendingRoom) naksHall = pendingRoom
    navigation.board({cab,route,destination,elapsed:0,phase:'boarding',motor:0,doors:false},
      {pose:{...pose},subtitle:currentPlaceDetail,place:place.dataset.geoText})
    pendingRoom = cab = undefined
    pose.angle = pose.speed = 0
    lookOffset = pitchOffset = 0
    cameraMotion = 'snap'
    clearMotionInput()
    setCurrentPlace(station+'역 · '+(route.lift.name ? route.lift.name+' 엘리베이터' : '엘리베이터'))
    updateHUD()
  } catch (error) {
    if (navigation.isCurrent(request)) console.error('고려대 산책 '+station+'역 엘리베이터 로딩 실패',error)
    navigation.fail(request)
  } finally {
    pendingRoom?.dispose()
    cab?.dispose()
    navigation.finish(request)
    syncPassageControls()
  }
}

function advanceLift(dt: number) {
  const ride = navigation.ride
  if (!ride) return
  const previousTime = ride.elapsed
  ride.elapsed += dt
  const {phase,motor,doors,x,y,z} = ride.cab.update(ride.elapsed)
  ride.phase = phase
  ride.motor = motor
  ride.doors = doors
  Object.assign(pose,{x,y,z})
  if (previousTime < ride.cab.arriveAt && ride.elapsed >= ride.cab.arriveAt) audio.liftArrival()
  if (phase !== 'complete') return
  const {destination,route} = ride
  const point = liftPoint(route.to,1.62)
  if (!destination) {
    const exitSubtitle = route.lift.station+'역 · '+(route.lift.station==='낙성대' ? 6 : 4)+'번 출구 엘리베이터'
    const exitPose = geography && {...pose,...point,y:geography.rawHeight(point.x,point.z),angle:route.to.angle,road:''}
    leaveMetro(exitPose,false,exitSubtitle)
    return
  }
  navigation.arrive(destination,{...point,angle:route.to.angle})
  ride.cab.dispose()
  minimap.setMetro(destination)
  setCurrentPlace(destination.station+'역 · '+floorNames[destination.floor])
  pose.road = floorNames[destination.floor]
  clearMotionInput()
  spawn()
  updateHUD()
}

function nearbyBusinessLift() {
  if (!campus || mode !== 'walk' || navigation.room || navigation.ride || session.pending || businessLiftRide) return
  const [u,v] = campusLocal(pose.x,pose.z)
  return businessLiftDestination(u,v,pose.y,campusSection)
}

function advanceBusinessLift(dt:number) {
  const ride = businessLiftRide
  if (!ride || !campus) return
  ride.elapsed += dt
  const positive = ride.destination === 'upper'
  const from = positive ? businessY.transfer : businessY.upper
  const to = businessY[ride.destination]
  const progress = Math.min(ride.elapsed / businessLift.duration,1)
  pose.y = from+(to-from)*progress*progress*(3-2*progress)
  campus.business.setCabAltitude(pose.y)
  cameraMotion = 'snap'
  if (progress < 1) return
  campusSection = positive ? businessFloors.upper : businessFloors.lower
  businessLiftRide = undefined
  clearMotionInput()
  audio.liftArrival()
  updateHUD()
}

function liftSnapshot(lift:PanoramicLift){
  const frame=libraryLiftRide?.lift===lift?libraryLiftLastFrame:undefined
  return {dock:lift.dock,phase:frame?.phase ?? 'idle',altitude:frame?.altitude ?? lift.site.path.stops[lift.dock],door:frame?.door ?? 0}
}

function nearbyPanoramicLift() {
  if (!libraryLift || mode!=='walk' || session.pending || campusSection || navigation.room || navigation.ride || libraryLiftRide) return
  for(const lift of [libraryLift,...museumLifts]){
    const [u,d]=lift.site.local(pose.x,pose.z)
    const floor=lift.site.stopAt(u,d,pose.y-lift.ground)
    if(floor!==undefined)return {lift,floor}
  }
}

function resetLibraryLift() {
  lyceumRide=undefined
  lyceumLift?.update()
  if (libraryLiftMenu.open) libraryLiftMenu.close()
  if (libraryLiftRide) {
    const {lift}=libraryLiftRide
    lift.update(lift.site.path.stops[lift.dock],0,lift.dock)
  }
  libraryLiftRide=undefined
  libraryLiftLastFrame=undefined
}

function openLibraryLift(floor:LibraryLiftStop) {
  if (libraryLiftMenu.open) return
  element('library-lift-title').textContent=t('lift')
  libraryLiftMenu.querySelector('button[type="submit"]')?.setAttribute('aria-label',t('back'))
  for(const button of libraryLiftButtons) {
    const current=Number(button.dataset.libraryFloor)===floor+1
    button.disabled=current
    button.setAttribute('aria-current',String(current))
  }
  clearMotionInput()
  pose.speed=0
  libraryLiftMenu.showModal()
  syncGameplayPause()
}

function startLibraryLift(destination:LibraryLiftStop) {
  const nearby=nearbyPanoramicLift()
  if (!nearby || nearby.floor===destination || !libraryLiftMenu.open) return
  const {lift,floor:from}=nearby
  libraryLiftRide={lift,dock:lift.dock,from,to:destination,start:lift.site.local(pose.x,pose.z),elapsed:0}
  libraryLiftMenu.close()
  clearMotionInput()
  updateHUD()
}

function advanceLibraryLift(dt:number) {
  if (!libraryLift || !libraryLiftRide) return
  const ride=libraryLiftRide
  ride.elapsed+=dt
  const {lift}=ride,{normal}=lift.site
  const next=libraryLiftFrame(ride,lift.site.path)
  if ((next.phase==='opening' || next.phase==='arrival') && libraryLiftLastFrame?.phase!==next.phase)
    audio.liftArrival()
  libraryLiftLastFrame=next
  lift.update(next.altitude,next.door,next.stop)
  const [x,z]=lift.site.point(...next.position)
  Object.assign(pose,{x,z,y:lift.ground+next.playerHeight,speed:0})
  if (next.phase!=='calling' && next.phase!=='opening') {
    const direction=Math.atan2(normal[0],normal[2])
    const turn=next.phase==='closing' ? next.door : next.leaving || next.phase==='travel' ? 0 : 1
    pose.angle=direction+Math.PI*turn
  }
  if (next.phase!=='complete') return
  lift.dock=ride.to
  libraryLiftRide=undefined
  libraryLiftLastFrame=undefined
  clearMotionInput()
  setCurrentPlace(lift.site.place,lift.site.name+' · '+(ride.to+1)+'F')
  updateHUD()
}

function nearbyLyceumLift() {
  if(!lyceumLift || mode!=='walk' || session.pending || campusSection || navigation.room || navigation.ride || lyceumRide) return
  return lyceumLiftAt(pose.x,pose.z,pose.y)
}

function useNearbyPassage() {
  if(passageAction.kind==='lyceum-lift') {
    const start=nearbyLyceumLift()
    if(!start) return
    lyceumRide={...start,elapsed:0}
    pose.speed=0
    clearMotionInput()
    updateHUD()
    return
  }
  if (passageAction.kind==='library-lift' && nearbyPanoramicLift()?.floor===passageAction.floor) {
    openLibraryLift(passageAction.floor)
    return
  }
  if (passageAction.kind === 'campus-lift' && campus && nearbyBusinessLift() === passageAction.destination) {
    campus.business.setCabAltitude(pose.y)
    businessLiftRide = {destination:passageAction.destination,elapsed:0}
    pose.speed = 0
    clearMotionInput()
    updateHUD()
    return
  }
  if (passageAction.kind === 'lift') void boardLift(passageAction.route)
  else if (passageAction.kind === 'stairs') void enterStairs(passageAction.stairs)
}

async function enterStairs(stair:MetroStairs) {
  const from = navigation.room
  if (!from) return
  if ('canUseStairs' in from && from.canUseStairs && !from.canUseStairs(stair,pose.x,pose.z)) return
  const request = navigation.begin('stairs')
  if (!request) return
  const valid = () => navigation.isCurrent(request) && navigation.room === from
  const {floor,x,z,angle} = stair.destination
  syncPassageControls()
  try {
    let next = metroRooms.get(floor)
    if (!next) {
      if (floor === 'hall') {
        return
      } else if (isSadangPassage(floor)) {
        const {createSadangPassage} = await import('./sadang-passage')
        if (!valid()) return
        next = createSadangPassage(floor)
      } else {
        const {createMetroPlatform} = await import('./metro-platform')
        if (!valid()) return
        next = createMetroPlatform(from.station,floor)
      }
      metroRooms.set(floor,next)
    }
    navigation.move(next,{x,z,angle})
    minimap.setMetro(next)
    setCurrentPlace(next.station + '역 · ' + floorNames[floor])
    pose.road = floorNames[floor]
    clearMotionInput()
    spawn()
    updateHUD()
  } catch (error) {
    if (navigation.isCurrent(request)) console.error('고려대 산책 지하철 층 로딩 실패',error)
    navigation.fail(request)
  } finally {
    navigation.finish(request)
    syncPassageControls()
  }
}

function held(code: string, alias: string) {
  return Number(keys.has(code) || keys.has(alias))
}

function ridingLift(){
  return navigation.ride || lyceumRide || libraryLiftRide || businessLiftRide
}

function startJump(){
  if(mode!=='walk' || controls.layout!=='keyboard' || gameplayActivity()!=='playing' ||
     startup.active || session.pending || navigation.busy || ridingLift() ||
     flightTransition || stream?.blocked || preparingStreet)return
  jump.start(pose.y)
}

function clearMotionInput() {
  keys.clear()
  flightControls.clear()
  touch.clear()
  cameraControls.clearPointers()
}

function readMotionInput(dt:number) {
  const driving=mode==='drive'
  const accelerating=driving && touch.held('accelerate')
  const brakeIntent=driving ? touch.brakeIntent(pose.speed,accelerating) : 'released'
  const keyForward=held('ArrowUp','KeyW')-held('ArrowDown','KeyS')
  const keySteer=held('ArrowLeft','KeyA')-held('ArrowRight','KeyD')
  let forward=limit(keyForward+touch.forward,-1,1)
  if (brakeIntent !== 'released') forward=brakeIntent === 'reverse' ? -1 : 0
  else if (accelerating) forward=1
  return {
    forward,
    steer: driving ? limit(keySteer-touch.steering(dt),-1,1) : keySteer,
    lateral: driving ? 0 : touch.horizontal,
    stickMovement: !driving && (touch.horizontal!==0 || touch.forward!==0),
    brake: keys.has('Space') || brakeIntent === 'stop',
    fast: accelerating || (mode === 'walk' && controls.layout === 'touch' && touch.running) ||
      keys.has('ShiftLeft') || keys.has('ShiftRight'),
    vertical: mode==='fly' ? flightControls.read(
      Number(Boolean(held('KeyE','Space')) || touch.held('rise')) -
      Number(keys.has('KeyQ') || touch.held('descend')),dt) : 0,
  }
}

type MotionInput = ReturnType<typeof readMotionInput>

function simulate(dt: number,input: MotionInput) {
  if (!geography || !streetMotion) return 0
  if(jump.airborne && ridingLift())jump.reset()
  if (navigation.ride) {
    advanceLift(dt)
    return 0
  }
  if(lyceumRide && lyceumLift) {
    lyceumRide.elapsed+=dt
    const frame=lyceumLift.update(lyceumRide)!
    const [x,z]=lyceumPorchPoint(frame.u,frame.d)
    const angle=Math.atan2(lyceumFrame.az,-lyceumFrame.ax)+Math.PI*frame.turn-Math.PI*.5*frame.faceExit
    Object.assign(pose,{x,z,y:frame.height,angle,speed:0})
    cameraMotion='snap'
    if(frame.done) {
      const upper=lyceumRide.to===lyceumThird
      lyceumLift.update()
      lyceumRide=undefined
      clearMotionInput()
      audio.liftArrival()
      setCurrentPlace('라이시움',upper?'라이시움 · 3층':'라이시움 · 1층')
      updateHUD()
    }
    return 0
  }
  if (libraryLiftRide) {
    advanceLibraryLift(dt)
    return 0
  }
  if (businessLiftRide) {
    advanceBusinessLift(dt)
    return 0
  }
  let walked = 0, belt = 0
  const {forward,steer,brake,fast,lateral,stickMovement,vertical}=input
  const airborne=jump.airborne
  const [x0,z0,x1,z1] = geography.data.bounds
  const damping = (amount: number) => 1 - Math.exp(-amount*dt)
  if (mode === 'drive') {
    collisionPressure = 0
    const boosting = forward > 0 && fast && !brake
    const target = forward > 0 ? (boosting ? boostSpeed : cruiseSpeed) : forward < 0 ? -6.5 : 0
    const accelerating = forward && Math.sign(target) === Math.sign(pose.speed || target)
    const speedChange = ((brake ? 0 : target) - pose.speed) *
      damping(brake ? 7.8 : accelerating ? 1.08 : forward ? 3.5 : .63)
    pose.speed += boosting ? Math.min(speedChange, 32 * dt) : speedChange
    if (boosting && boostSpeed - pose.speed < .08) pose.speed = boostSpeed
    if (Math.abs(pose.speed) < .06) pose.speed = 0
    const speed = Math.abs(pose.speed)
    const turnSpeed = Math.min(
      Math.min(.97, speed * .15) * (1 - Math.min(.58, speed / 65)),
      16 / Math.max(1, speed), // Limit lateral acceleration during high-speed turns.
    )
    const travel=pose.speed*dt
    if (travel) {
      const turn=steer*Math.sign(pose.speed)*turnSpeed*dt
      const result=streetMotion.move(pose,travel,turn,'drive')
      pose.x=result.x
      pose.z=result.z
      pose.y=result.y
      pose.angle=result.angle
      if (result.blocked) {
        const lost=Math.max(0,Math.abs(travel)-result.travelled)
        collisionPressure=limit(lost/Math.max(dt,.001)/13,0,1)
        if (lost>.0005) pose.speed*=Math.pow(result.travelled/Math.abs(travel),.65)
      }
      pose.speed*=Math.exp(-result.softDistance*.065)
    }
    const road=geography.nearest(pose.x,pose.z,false,pose.y)
    const onRoad=road && road.distance<road.segment.road[1]*.5+.35 && Math.abs(pose.y-road.y)<1.5
    const onCut=geography.data.id==='nakseongdae' && kkachiRoadbed(pose.x,pose.z)
    pose.road=onCut ? '남부순환로' : onRoad ? road.segment.road[5] : ''
    let ground=pose.y
    if (onCut) ground=Math.max(ground,geography.meshHeight(pose.x,pose.z)+.176)
    else if (onRoad) ground=Math.max(ground,road.segment.road[3] ? road.y+.065 : geography.meshHeight(pose.x,pose.z)+.175)
    vehicle.body.visible = true
    const {wheelbase,axleOffset,track}=playerVehicleSpec
    const headingX=Math.sin(pose.angle),headingZ=Math.cos(pose.angle)
    const wheelHeight=(offset:number,side:number)=>{
      const x=pose.x+headingX*offset+headingZ*side,z=pose.z+headingZ*offset-headingX*side
      const height=geography?.surfaceHeight(x,z,pose.y,'drive')
      return height===undefined ? pose.y : limit(height,pose.y-.65,pose.y+.65)
    }
    const rearOffset=axleOffset-wheelbase/2,frontOffset=axleOffset+wheelbase/2
    const rearLeft=wheelHeight(rearOffset,-track[0]/2),rearRight=wheelHeight(rearOffset,track[0]/2)
    const frontLeft=wheelHeight(frontOffset,-track[1]/2),frontRight=wheelHeight(frontOffset,track[1]/2)
    const rear=(rearLeft+rearRight)*.5,front=(frontLeft+frontRight)*.5
    const grade=(front-rear)/wheelbase
    const camber=(frontRight+rearRight-frontLeft-rearLeft)/(track[0]+track[1])
    const chassis=vehicle.body.rotation
    const pitch=chassis.x+(-Math.atan(grade)-chassis.x)*damping(14)
    const roll=chassis.z+(Math.atan(camber)-chassis.z)*damping(14)
    vehicle.body.position.set(pose.x,(front+rear)*.5-grade*axleOffset+(ground-pose.y)+.01,pose.z)
    chassis.set(pitch,pose.angle,roll,'YXZ')
    vehicle.update(pose.speed,steer,brake,dt,1-uniforms.day.value)
  } else {
    const pace = mode === 'fly' ? (fast ? 75 : 39) : fast ? 6.2 : 3.15
    pose.angle += steer*(mode === 'fly' ? 1.26 : 1.78)*dt
    if (stickMovement) {
      touchTravelAngle=Math.atan2(-lateral,forward)
      pose.speed=Math.abs(pose.speed)
    } else if (forward && touchTravelAngle) {
      touchTravelAngle=0
      pose.speed=0
    }
    const targetSpeed=(stickMovement ? Math.min(Math.hypot(forward,lateral),1) : forward)*pace
    pose.speed += (targetSpeed-pose.speed)*damping(7)
    if (Math.abs(pose.speed) < .035) {
      pose.speed=0
      if (!stickMovement) touchTravelAngle=0
    }
    // Flight can orbit independently of the player heading. Follow the displayed camera yaw.
    let travelBasis = pose.angle
    if (mode === 'fly') {
      travelBasis = cameraMotion === 'snap' ? pose.angle + lookOffset :
        Math.atan2(cameraLook.x-camera.position.x,cameraLook.z-camera.position.z)
    }
    const travelAngle = travelBasis + touchTravelAngle
    movementHeading = travelAngle
    let metro = navigation.room
    belt = metro && 'conveyor' in metro ? metro.conveyor(pose.x,pose.z) : 0
    let carryX=belt*dt,carryZ=0
    if(campus && !metro && mode==='walk' && campusSection===centennialB1) {
      campus.advanceEscalator(dt)
      const carry=poscoBeltTravel(...campusLocal(pose.x,pose.z),campusSection,dt)
      carryX=carry*Math.cos(campusYaw)
      carryZ=-carry*Math.sin(campusYaw)
    }
    const nextX = pose.x + Math.sin(travelAngle)*pose.speed*dt+carryX
    const nextZ = pose.z + Math.cos(travelAngle)*pose.speed*dt+carryZ
    let x = metro ? nextX : limit(nextX,x0+2,x1-2)
    let z = metro ? nextZ : limit(nextZ,z0+2,z1-2)
    let ground: number | undefined
    let outdoorBlocked=false
    if (mode === 'walk' && !metro) {
      const level = campus && (() => {
        const [u,v] = campusLocal(x,z)
        const [,previousV] = campusLocal(pose.x,pose.z)
        const terrain = (px:number,pz:number) => geography!.meshHeight(px,pz)
        const passage=walkBusinessBasement(u,v,pose.y,campusSection)
        if(passage!==undefined)return passage
        const posco=walkPoscoSecond(u,v,pose.y,campusSection,previousV)
        if(posco!==undefined)return posco
        const sixth=walkPoscoSixth(u,v,pose.y,campusSection,previousV)
        if(sixth!==undefined)return sixth
        const hall=walkHyundai(u,v,pose.y,campusSection,previousV)
        // Leaving the 1F steps returns control to street movement. The plaza
        // fallback treats an active indoor section outside its footprint as blocked.
        if(hall!==undefined || campusSection===hyundaiSections[3])return hall
        const businessLevel = walkBusinessRoute(u,v,pose.y,campusSection,terrain(x,z),previousV)
        if (businessLevel !== undefined) return businessLevel
        if (campusSection === businessFloors.lower && lowerBusinessLiftBlocks(u,v)) return false
        if (campusSection === businessFloors.bridge) return undefined
        return campusWalk(x,z,pose.y,terrain,campusSection)
      })()
      if (level === false) {
        outdoorBlocked=true
      } else if (level) {
        ground=level.y
        campusSection=level.section
      } else {
        const result=streetMotion.move({...pose,angle:travelAngle},pose.speed*dt,0,'walk')
        x=result.x
        z=result.z
        ground=result.y
        outdoorBlocked=result.blocked && result.travelled<.001
        campusSection=''
      }
    }
    const allowed = mode === 'fly' || (metro ? metro.walkable(x,z) : ground !== undefined)
    if (allowed) {
      if (mode === 'walk') walked = Math.hypot(x-pose.x-carryX,z-pose.z-carryZ)
      const previousX = pose.x, previousZ = pose.z
      pose.x = x
      pose.z = z
      if (metro && !navigation.busy && walked > 0) {
        if ('passedGate' in metro && metro.passedGate?.(x,previousZ,z)) audio.gateCue()
        for (const route of metro.routes) {
          if (!route.walkthrough) continue
          const fx = Math.sin(route.angle), fz = Math.cos(route.angle)
          const across = (x-route.x)*fz-(z-route.z)*fx
          const before = (previousX-route.x)*fx+(previousZ-route.z)*fz
          const after = (x-route.x)*fx+(z-route.z)*fz
          if (Math.abs(across)<(route.triggerWidth ?? 1.02) && before<0 && after>=0) {
            void enterStairs(route)
            metro = navigation.room
            break
          }
        }
      }
    }
    if (!allowed || outdoorBlocked) {
      pose.speed *= Math.pow(.48,dt*7)
    }
    if (mode === 'fly') {
      if(!flightTransition){
        pose.y=limit(pose.y+vertical,geography.rawHeight(pose.x,pose.z)+9,flightCeiling)
      }
    } else {
      const height = metro && 'groundHeight' in metro ? metro.groundHeight(pose.x,pose.z) : ground
      if (height !== undefined) pose.y += (height-pose.y)*damping(13)
      if(airborne){
        const geo=geography
        jump.advance(dt,pose.y,rise=>!metro && !campusSection &&
          geo.hitsBuilding(pose.x,pose.z,height??pose.y,.22,1.8+rise))
      }
    }
    if (!metro) {
      const near = geography.nearest(pose.x,pose.z,false,mode === 'walk' ? pose.y : undefined)
      pose.road = near && near.distance < 15 ? near.segment.road[5] : ''
    }
    vehicle.body.visible = false
  }
  if ((walked || belt) && naksAccess.length && !session.pending && !navigation.busy) followNaksAccess()
  steps++
  return airborne ? 0 : walked
}

function aimCamera(dt: number,elapsed: number) {
  const metro = navigation.room
  const direction = pose.angle + lookOffset
  const dx = Math.sin(direction), dz = Math.cos(direction)
  if(cameraMotion==='snap'){
    flightTransition=undefined
    jump.reset()
  }
  // Smooth terrain changes independently of the ballistic displacement.
  camera.position.y-=cameraJump
  cameraLook.y-=cameraJump
  cameraJump=0
  const transition=flightTransition
  let progress=1
  if(transition){
    transition.elapsed+=elapsed
    progress=reduceMotion.matches ? 1 : flightProgress(transition.elapsed,transition.duration)
    if(manualFlight)pose.y=transition.origin.y+(transition.altitude-transition.origin.y)*progress
  }
  const y = pose.y
  const boostView = mode === 'drive' ? limit((pose.speed - cruiseSpeed) / (boostSpeed - cruiseSpeed), 0, 1) : 0
  const targetFov = baseFov + 8 * boostView
  const fovDelta=targetFov-camera.fov
  const zoomDelta=cameraControls.zoom-camera.zoom
  if (Math.abs(fovDelta) > .01 || zoomDelta!==0) {
    if (Math.abs(fovDelta) > .01) camera.fov += fovDelta*(1-Math.exp(-dt*5))
    camera.zoom = cameraMotion==='snap' || reduceMotion.matches || Math.abs(zoomDelta)<.001 ?
      cameraControls.zoom : camera.zoom+zoomDelta*(1-Math.exp(-dt*12))
    camera.updateProjectionMatrix()
  }
  if (mode === 'drive') {
    const trailing = 7.5 + Math.abs(pose.speed)*.068
    const rearX=pose.x-dx*trailing,rearZ=pose.z-dz*trailing
    const cameraGround=geography?.surfaceHeight(rearX,rearZ,y,'drive') ?? y
    const rearGrade=limit(cameraGround-y,-trailing*.12,trailing*.12)
    nextCamera.set(rearX,y+rearGrade+3.36+pitchOffset*5.2,rearZ)
    nextLook.set(pose.x+dx*13,y+2.58-pitchOffset*4,pose.z+dz*13)
  } else if (mode === 'walk') {
    nextCamera.set(pose.x,y+1.72,pose.z)
    nextLook.set(pose.x+dx*10,y+1.7-pitchOffset*9,pose.z+dz*10)
    if(metro?.station==='낙성대' && metro.floor==='hall') {
      const access=findNaksAccess(naksAccess,pose.x,pose.z)
      if(access?.link.stairs.powered) {
        const {run,link}=access
        const end=naksBeltEnd(link)
        const start=access.link.stairs.powered.beltStart
        const weight=limit((Math.min(run-start,end-run)+.42)/1.55,0,1)
        nextLook.y-=dx*link.direction*link.upperHeight/(end-start)*6.5*weight
      }
    }
  } else {
    if(manualFlight){
      // Rise vertically, without sweeping the camera backwards through walls.
      nextCamera.set(pose.x,y,pose.z)
      nextLook.set(pose.x+dx*149,y-62-pitchOffset*120,pose.z+dz*149)
    } else {
      nextCamera.set(pose.x-dx*13,y+6,pose.z-dz*13)
      nextLook.set(pose.x+dx*136,y-56-pitchOffset*120,pose.z+dz*136)
    }
  }
  if (geography && mode === 'drive') nextCamera.y = Math.max(nextCamera.y,geography.rawHeight(nextCamera.x,nextCamera.z)+1.35)
  flightCanopyFade.value=transition ? Math.min(1,progress*8,(1-progress)*8) : 0
  if(transition){
    const distance=Math.hypot(nextLook.x-nextCamera.x,nextLook.z-nextCamera.z)
    const targetPitch=Math.atan2(nextLook.y-nextCamera.y,distance)
    const tilt=transition.pitch+(targetPitch-transition.pitch)*progress
    camera.position.lerpVectors(transition.origin,nextCamera,progress)
    if(manualFlight)camera.position.y=y
    cameraLook.set(camera.position.x+dx*distance,camera.position.y+Math.tan(tilt)*distance,camera.position.z+dz*distance)
    if(progress===1)flightTransition=undefined
  } else if (cameraMotion === 'snap') {
    camera.position.copy(nextCamera)
    cameraLook.copy(nextLook)
    cameraMotion = 'track'
  } else {
    const weight = 1-Math.exp(-dt*8.3)
    camera.position.lerp(nextCamera,weight)
    cameraLook.lerp(nextLook,weight)
  }
  if(mode==='walk' && jump.airborne){
    cameraJump=jump.offset(pose.y)
    camera.position.y+=cameraJump
    cameraLook.y+=cameraJump
  }
  jumpButton.toggleAttribute('data-airborne',jump.airborne)
  camera.lookAt(cameraLook)
  dome.position.copy(camera.position)
}

function updateHUD() {
  const metro = navigation.room
  const liftRide = navigation.ride
  uniforms.clockMinute.value = (Math.floor(Date.now()/60000)+9*60)%1440
  const liftOrigin = liftRide?.route.from
  minimap.draw(liftOrigin?.x ?? pose.x,liftOrigin?.z ?? pose.z,pose.angle,pose.speed,mode)
  let distance = 9
  let nearbyExit: Point | undefined
  if (!metro && !liftRide && mode === 'walk') {
    const stairs = geography && streetStairAt(geography,pose.x,pose.z)
    for (const point of metroExits) {
      const gap = stairs === point ? 0 : Math.hypot(pose.x-point[1],pose.z-point[2])
      if (gap >= distance) continue
      distance = gap
      nearbyExit = point
    }
  }
  stationAction = {kind:'none'}
  if (!liftRide && !campusSection) {
    if (nearbyExit) stationAction = {kind:'enter',point:nearbyExit}
    else if (metro) stationAction = {kind:'exit'}
  }
  metroButton.hidden = stationAction.kind === 'none'
  const action = t(metro ? 'toStreet' : 'enterHall')
  if (metroButton.firstChild!.textContent !== action) metroButton.firstChild!.textContent = action
  let nearbyStairs: MetroStairs | undefined
  let nearbyLift: LiftRoute | undefined
  if (!liftRide && !campusSection && mode === 'walk') {
    const lifts = metro ? ('lifts' in metro ? metro.lifts : undefined) :
      geography && streetLifts[geography.data.id]
    nearbyLift = lifts?.find(route=>atLift(route.from,pose.x,pose.z))
  }
  if (!liftRide && metro && !nearbyLift) {
    let radius = 5.8
    for (const stairs of metro.routes) {
      if ('canUseStairs' in metro && metro.canUseStairs && !metro.canUseStairs(stairs,pose.x,pose.z)) continue
      const gap = Math.hypot(stairs.x-pose.x,stairs.z-pose.z)
      if (gap >= radius || (stairs.walkthrough && gap > 2.9)) continue
      nearbyStairs = stairs
      radius = gap
    }
  }
  const campusLift = nearbyBusinessLift()
  const libraryFloor=nearbyPanoramicLift()?.floor
  const lyceumStop=nearbyLyceumLift()
  passageAction = lyceumStop ? {kind:'lyceum-lift'} : libraryFloor!==undefined ? {kind:'library-lift',floor:libraryFloor} : campusLift ? {kind:'campus-lift',destination:campusLift} : nearbyLift ? {kind:'lift',route:nearbyLift} :
    nearbyStairs ? {kind:'stairs',stairs:nearbyStairs} : {kind:'none'}
  const passageLabel = lyceumStop ? t('lift')+' · '+(lyceumStop.to===lyceumThird?'3F':'1F') : libraryFloor!==undefined ? t('lift')+' · '+(libraryFloor+1)+'F' : campusLift ? t('lift')+' · '+(campusLift === 'upper' ? '5F' : '1F') : nearbyLift ? t('lift')+' · '+localizePlace(nearbyLift.to.floor === 'platform2'
    ? naksLiftDirection(nearbyLift.to) : liftFloors[nearbyLift.to.floor]) : localizePlace(nearbyStairs?.label ?? '')
  stairsButton.hidden = !passageLabel
  updatePassageStatus()
  if (passageLabel && stairsButton.firstChild!.textContent !== passageLabel) stairsButton.firstChild!.textContent = passageLabel
  if(lyceumRide) {
    roadName.textContent=t('lift')+' · '+(lyceumRide.to===lyceumThird?'1F → 3F':'3F → 1F')
  } else if (libraryLiftRide) {
    roadName.textContent=t('lift')+' · '+(libraryLiftRide.from+1)+'F → '+(libraryLiftRide.to+1)+'F'
  } else if (businessLiftRide) {
    roadName.textContent = 'LG-POSCO경영관 · '+(businessLiftRide.destination === 'upper' ? '1F → 5F' : '5F → 1F')
  } else if (liftRide) {
    roadName.textContent = liftFloors[liftRide.route.from.floor]+' → '+liftFloors[liftRide.route.to.floor]
  } else {
    roadName.textContent = campusSection || pose.road ? localizePlace(campusSection || pose.road) : t(mode === 'fly' ? 'flying' : mode === 'walk' ? 'walking' : 'freeDrive')
  }
  if(mode==='fly' && geography && controls.layout==='keyboard'){
    flightControls.update(camera.position.y-geography.meshHeight(camera.position.x,camera.position.z))
  }
  speedLabel.textContent = formatNumber(Math.abs(pose.speed)*3.6)
}

function updateMetrics() {
  const ordered = Array.from(frameTimes.subarray(0,timingSize)).sort((a,b) => a-b)
  if (!ordered.length) return
  p50 = ordered[Math.floor(ordered.length*.5)]
  p95 = ordered[Math.floor(ordered.length*.95)]
  fps = Math.round(1000 / (ordered.reduce((a,b) => a+b,0) / ordered.length))
  fpsLabel.textContent = formatNumber(fps)
  if (!metrics.hidden) {
    element('p50').textContent = formatUnit(p50,'millisecond',1)
    element('p95').textContent = formatUnit(p95,'millisecond',1)
    element('draws').textContent = formatNumber(lastDraws) + ' · ' + formatNumber(triangles)
    renderer.getDrawingBufferSize(actualSize)
    element('resolution').textContent = formatNumber(actualSize.x) + ' × ' + formatNumber(actualSize.y)
  }
}

function updateNightLights(street?:[number,number]) {
  const metro = navigation.room
  const night = lighting === 'night' && (!metro || Boolean(street))
  uniforms.headlights.value.set(Number(night && mode === 'drive'),Number(keys.has('Space')))
  if (!night) return
  const [x,z] = street ?? [pose.x,pose.z]
  uniforms.vehicleLight.value.set(x,z,Math.sin(pose.angle),Math.cos(pose.angle))
  if (lampAnchor.distanceToSquared(actualSize.set(x,z)) < 100) return
  lampAnchor.set(x,z)
  const nearest = lamps
    .flatMap(streetLampLightPoints)
    .map(lamp => ({lamp,distance:(lamp.x-x)**2+(lamp.z-z)**2}))
    .filter(item => item.distance < 180**2)
    .sort((a,b)=>a.distance-b.distance)
  for (const [i,slot] of uniforms.streetLights.value.entries()) {
    const item = nearest[i]
    if (!item) slot.set(0,0,0,0)
    else {
      const {x,y,z} = item.lamp
      slot.set(x,y,z,1)
    }
  }
}

// The business corridor and the exterior share world coordinates. Retain
// street depth so the opening in the facade frames the actual 3F corridor.
function nearBusinessBridge() {
  if(hallSection(campusSection) || campusSection===businessBasement) return true
  if(!campusSection && campus && mode==='walk' && !navigation.room && Math.abs(pose.y-businessY.ground)<2.5) {
    const [u,v]=campusLocal(pose.x,pose.z)
    if(u>205 && u<235 && Math.abs(v-108.92)<12) return true
  }
  if(campusSection===poscoUpperStair)return true
  if(campusSection===businessFloors.upper || campusSection===poscoSixth){
    const [u]=campusLocal(pose.x,pose.z)
    return u<209
  }
  if(linkedBusinessSections.some((_,i)=>campusSection===hyundaiSections[i+4]))return true
  if(campusSection===businessFloors.fifth)return true
  if(campusSection===businessFloors.main) {
    const [u,v]=campusLocal(pose.x,pose.z)
    return u>247 && v>93 && v<101
  }
  if(!campus || mode!=='walk' || navigation.room || businessLiftRide) return false
  if(campusSection===businessFloors.lobby || campusSection===businessFloors.bridge) return true
  if(campusSection || Math.abs(pose.y-businessY.lower)>3) return false
  const [u,v]=campusLocal(pose.x,pose.z)
  return Math.abs(u-businessBridgeDoor.center)<10 && v>businessExit.start && v<businessExit.end+14
}

function renderBusinessBridge(interior:Scene) {
  const background=interior.background
  const autoReset=renderer.info.autoReset,autoClear=renderer.autoClear
  renderer.info.reset()
  renderer.info.autoReset=false
  try {
    renderer.render(scene,camera)
    renderer.autoClear=false
    interior.background=null
    renderer.render(interior,camera)
  } finally {
    renderer.autoClear=autoClear
    renderer.info.autoReset=autoReset
    interior.background=background
  }
}

function renderNaksEntrance(hall:ReturnType<typeof createMetroHall>,portal?:NaksAccess) {
  const inside=portal===undefined
  const accessMesh=hall.accessMesh
  if (!accessMesh) return
  naksLinkedCamera.copy(camera)
  const [x,z]=inside ? toNaksStreet(camera.position.x,camera.position.z) : toNaksHall(camera.position.x,camera.position.z)
  naksLinkedCamera.position.set(x,camera.position.y+(inside ? naksHallElevation : -naksHallElevation),z)
  naksLinkedCamera.quaternion.premultiply(inside ? naksWorldYaw : naksLocalYaw)
  const streetView=inside ? naksLinkedCamera : camera, hallView=inside ? camera : naksLinkedCamera
  dome.position.copy(streetView.position)
  const background=hall.scene.background
  const autoReset=renderer.info.autoReset,autoClear=renderer.autoClear
  renderer.info.reset()
  renderer.info.autoReset=false
  try {
    renderer.render(scene,streetView)
    renderer.autoClear=false
    hall.scene.background=null
    accessMesh.upperFlight.visible=false
    hall.concourse.visible=inside
    accessMesh.setPortal(portal)
    renderer.render(hall.scene,hallView)
  } finally {
    renderer.autoClear=autoClear
    renderer.info.autoReset=autoReset
    hall.scene.background=background
    accessMesh.upperFlight.visible=true
    hall.concourse.visible=true
    accessMesh.setPortal()
  }
}

function refreshAudioControls() {
  const {muted,effects,music} = audio.settings
  soundButton.toggleAttribute('data-muted', muted)
  muteSound.textContent = t(muted ? 'unmute' : audio.playing ? 'mute' : 'enableSound')
  muteSound.removeAttribute('aria-label')
  muteSound.setAttribute('aria-pressed',String(muted))
  soundStatus.textContent = audio.status
  effectsVolume.value = String(Math.round(effects*100))
  musicVolume.value = String(Math.round(music*100))
}

function updateAudio(now: number, moved: number, input: MotionInput, passer?: PasserStep) {
  const metro = navigation.room
  const liftRide = navigation.ride
  if (!audio.playing) return
  const geo = geography
  const soundScene = !geo || session.pending ? 'loading' : metro || liftRide || campusSection ? 'metro' : mode
  if (geo && now-soundSurveyAt > 150) {
    soundSurveyAt = now
    if (soundScene === 'walk') {
      const road = geo.nearest(pose.x,pose.z,false)
      soundPaved = Boolean(road && road.distance < road.segment.road[1]/2+2)
    }
    if (soundScene === 'fly') {
      soundAltitude = limit((pose.y-geo.rawHeight(pose.x,pose.z))/180,0,1)
    }
  }
  audio.update({
    scene: soundScene, speed:Math.abs(pose.speed),
    throttle: Math.abs(input.forward), steering:input.steer, braking:input.brake,
    obstacleImpact: soundScene === 'drive' ? collisionPressure : 0,
    walked:moved, passer, walkway:!liftRide && metro && 'walkwayLevel' in metro ? metro.walkwayLevel(pose.x,pose.z) : 0,
    liftMotor:liftRide?.motor ?? libraryLiftLastFrame?.motor ?? 0,
    liftDoors:liftRide?.doors ?? Boolean(libraryLiftLastFrame && ['opening','closing','arrival','settling'].includes(libraryLiftLastFrame.phase)),
    paved:soundPaved, altitude:soundAltitude,
    market:soundScene==='walk' && geo?.data.id==='nakseongdae' ? inheonAmbience(pose.x,pose.z) : 0,
    light:lighting === 'night' ? .54 : 1, x:pose.x,z:pose.z,heading:pose.angle+lookOffset,
    velocity:pose.speed, movementHeading:mode==='drive' ? pose.angle : movementHeading, traffic:busSound.distance*.72 < trafficSound.distance ? busSound : trafficSound,
    train:!liftRide && metro && 'trainSound' in metro ? metro.trainSound : undefined,
  })
}

function gameplayActivity() {
  if (!session.canRender) return 'graphics'
  if (document.hidden) return 'background'
  if (daejabo.dialog.open) return 'daejabo'
  if (guestbook.dialog.open) return 'guestbook'
  if (mapDialog.open) return 'map'
  if (libraryLiftMenu.open) return 'library-lift-menu'
  return 'playing'
}

function syncGameplayPause() {
  playMeter?.pause()
  previous = 0
  audio.setPaused(daejabo.dialog.open || mapDialog.open || libraryLiftMenu.open || !session.canRender)
}

let preparingStreet=false
function frame(now: number) {
  const elapsed = previous ? now - previous : 16.7
  previous = now
  sceneWork.begin(elapsed,startup.active)
  const dt = Math.min(elapsed*.001,.05)
  if (gameplayActivity() === 'playing' && geography) {
    prepareProjection()
    const input=readMotionInput(dt)
    if(input.forward || input.steer || input.lateral || input.vertical)interruptFlight()
    const canMove = !stream?.blocked && !preparingStreet
    const x = pose.x, y = pose.y, z = pose.z, angle = pose.angle
    const walked = canMove ? simulate(dt,input) : 0
    if (playMeter && canMove && !startup.active && !session.pending && !navigation.busy) {
      playMeter.sample(Math.min(elapsed,250), geography.data.id, mode, pose, campusSection || pose.road,
        pose.x-x, pose.y-y, pose.z-z, input.steer ? pose.angle-angle : 0, touch.usingStick,
        !!(input.forward || input.steer || input.lateral || input.vertical || input.brake))
    }
    aimCamera(dt,Math.min(elapsed*.001,.15))
    const compact=!!campus && tabletView() && renderQuality.mode!=='sharp'
    const effects=!compact && mode!=='fly' && renderQuality.mode!=='fast'
    const sun=uniforms.sunDirection.value
    renderMemory.sample((gpu?.total()??0)+canvas.width*canvas.height*8,
      compressedTextures.bytes+(stream?.pendingBytes??0)+(worldTiles?.sourceBytes??0)+(campus?.shops.sourceBytes??0))
    const coverage=worldTiles?.hasHorizon ? (compact?'compact':'fallback') : 'blocking'
    if(stream && !stream.frame(camera,attachSurfacePack,effects,pose.x,pose.z,
      effects && lighting!=='night'?[sun.x,sun.z]:undefined,dropSurfacePack,coverage)){
      // Leave the last complete frame on screen during an uncached jump.
      worldTiles?.prepare(5)
      previous=0
      requestAnimationFrame(frame)
      return
    }
    const horizonCamera=compact || stream?.remaining ? camera : undefined
    worldTiles?.frame(now,camera.position,canvas.height*.5*camera.projectionMatrix.elements[5],horizonCamera,compact)
    campus?.artwork.frame()
    const metro = navigation.room
    const liftRide = navigation.ride
    const campusInterior = campusSection && !hyundaiSections.includes(campusSection) && campusSection !== campusStairSection && campusSection !== businessFloors.bridge
    // Direct indoor links bypass the street update that normally creates the campus.
    if(campusSection)campus?.prepareDetail()
    const businessScene = businessLiftRide ? campus?.business.elevator :
      showBusinessUpper(campusSection) ? campus?.business.interior : undefined
    const underground = metro || liftRide || campusInterior
    daejabo.button.hidden = !campus || !!underground || mode === 'fly' || !!session.pending ||
      (!nearEastNotices(pose.x,pose.z) && !nearGateNotices(pose.x,pose.z))
    guestbook.button.hidden = !campus || !!underground || mode === 'fly' || !!session.pending ||
      !guestbook.near(pose.x,pose.z,pose.y)
    const accessView=metro?.floor==='hall' && metro.station==='낙성대' ? findNaksAccess(naksAccess,pose.x,pose.z) : undefined
    const showStreet=accessView && accessView.run<naksAccessCover(accessView.link)+3.15
    const approach=!underground && mode==='walk' && !session.pending ? naksAccess.find(({stairs})=>
      (stairs.x-pose.x)**2+(stairs.z-pose.z)**2<115 && Math.abs(stairs.y-pose.y)<4) : undefined
    let passer: PasserStep | undefined
    preparingStreet=false
    if (!underground) {
      campus?.update(camera,now*.001,lighting==='night',pose.x,pose.z,surfaces,compact)
      if(campus && !campus.shops.update(camera,renderer,compact)){
        preparingStreet=true
        previous=0
        requestAnimationFrame(frame)
        return
      }
      updatePlaneTreeDetail()
      bungeoppang?.advance(now*.001,pose.x,pose.z)
      literatureCart?.advance(now*.001,pose.x,pose.z)
      bicycleStations?.advance(pose.x,pose.z)
      const hearTraffic = audio.playing && mode !== 'fly' && !campusSection
      const trafficDetailRange=renderQuality.mode==='fast'||mode==='fly' ? 0 : compact || canvas.clientWidth<720 ? 29 : 48
      roadTraffic?.advance(dt,camera,pose.x,pose.z,trafficDetailRange,lighting==='night',mode!=='fly',
        hearTraffic ? trafficSound : undefined,scheduledBuses?.footprints())
      scheduledBuses?.advance(dt,pose.x,pose.z,lighting==='night',mode!=='fly',hearTraffic ? busSound : undefined,roadTraffic?.constraints)
      if (pedestrians.kind === 'ready') passer=pedestrians.group.advance(dt,camera,pose.x,pose.z,mode==='fly',
        compact||renderQuality.mode==='fast'||canvas.clientWidth<720,hearTraffic && mode==='walk')
    }
    campus?.rooms.update(pose.x,pose.y,pose.z,!compact || !!campusSection)
    if (!liftRide && metro && 'advanceTrain' in metro) metro.advanceTrain(dt,pose.x,pose.z)
    if (metro && 'advanceEscalator' in metro) metro.advanceEscalator(dt)
    updateAudio(now,walked,input,passer)
    updateNightLights(showStreet ? toNaksStreet(pose.x,pose.z) : undefined)
    applyPendingResize()
    uniforms.clockSeconds.value = now*.001
    const start = performance.now()
    const localShadows = Boolean(!compact && (!underground || showStreet) && world && geography && renderQuality.mode !== 'fast' && lighting !== 'night' && mode !== 'fly')
    uniforms.studentShadows.value=0
    uniforms.studentDepth.value=null
    const reflectStreet = !compact && !underground && world && renderQuality.mode !== 'fast' && mode !== 'fly'
    const visibility=campus?.visibility
    visibility?.hideDecorations()
    try {
      if (reflectStreet && !startup.active) {
        uniforms.reflectionCapture.value = 2
        try {
          streetReflection.render(renderer,scene,dome,pose.x,pose.y+3,pose.z,now)
        } finally {
          uniforms.reflectionCapture.value = 0
        }
      }
      uniforms.streetReflection.value = reflectStreet ? streetReflection.texture : null
      uniforms.streetReflectionReady.value = Number(Boolean(uniforms.streetReflection.value))
      uniforms.directShadows.value = Number(localShadows)
      if (localShadows && geography) {
        const [x,z]=showStreet ? toNaksStreet(pose.x,pose.z) : [pose.x,pose.z]
        shadows.render(renderer,scene,uniforms.sunDirection.value,x,geography.rawHeight(x,z),z)
        const moving=pedestrians.kind==='ready' && pedestrians.group.studentShadow
        if(moving && moving.render(renderer,uniforms.sunDirection.value,camera.position.x,camera.position.y,camera.position.z)){
          uniforms.studentMatrix.value.copy(moving.transform)
          uniforms.studentDepth.value=moving.depth
          uniforms.studentShadows.value=1
        }
      }
    } finally {
      visibility?.restoreDecorations()
    }
    if(campus && nearBusinessBridge()) renderBusinessBridge(campus.business.interior)
    else if(showStreet && metro && 'accessMesh' in metro) renderNaksEntrance(metro)
    else if(approach) {
      const hall=naksHall ?? prepareNaksHall(approach.number)
      if(approach.stairs.powered) hall.advanceEscalator(dt)
      renderNaksEntrance(hall,approach)
    }
    else {
      const target=liftRide?.cab.scene ?? metro?.scene ?? businessScene ?? scene
      if(target===scene && geography?.data.id==='korea-university' && mode==='walk'){
        sportsMirrors.show(scene,pose.x,pose.y,pose.z)
      }
      const cull=target===scene && !underground && !sportsMirrors.visible ? campus?.visibility : undefined
      try {
        cull?.maskOutsideView()
        if(cull)cull.batches.render(renderer,target,camera,sharedMaterial)
        else renderer.render(target,camera)
      } finally {
        cull?.unmask()
        sportsMirrors.hide()
      }
    }
    renderMs = performance.now() - start
    campus?.artwork.prepare(renderer,camera,startup.active?12:3)
    worldTiles?.prepare(startup.active?6:2)
    presentedFrames++
    lastDraws = renderer.info.render.calls
    triangles = renderer.info.render.triangles
    if (startup.active && session.overlay.kind === 'hidden' && lastDraws > 0 &&
        !renderer.getContext().isContextLost() && entry.presented(performance.now())) {
      startup.finish()
      chatPanel.start()
      daejabo.openShared()
    }
    if (lastPaint) paintInterval = now-lastPaint
    lastPaint = now
    if (!session.pending && geography) {
      frameTimes[timingIndex] = elapsed
      timingIndex = (timingIndex+1) % frameTimes.length
      timingSize = Math.min(frameTimes.length,timingSize+1)
    }
    if (now-hudAt > 120 && geography) {
      updateHUD()
      hudAt = now
    }
    if (now-metricsAt > 1100 && !session.pending) {
      updateMetrics()
      if (timingSize >= 60 && renderQuality.sample(p95,fps,window.devicePixelRatio)) requestResize()
      metricsAt = now
    }
  }
  requestAnimationFrame(frame)
}

const chatPanel = bindChatPanel()
const {guestbook} = chatPanel
const daejabo = bindDaejabo(chatPanel.hearts,()=>{
  clearMotionInput()
  syncGameplayPause()
},()=>nearEastNotices(pose.x,pose.z))
guestbook.button.addEventListener('click',clearMotionInput)

function bindPanels() {
  const places = {button:element('places'),panel:element('places-panel')}
  const performancePanel = {button:element('performance'),panel:metrics}
  const panels = [places, {button:element('help'),panel:element('help-panel')},
    {button:soundButton,panel:element('sound-panel')}, performancePanel, chatPanel]
  let expanded: typeof places | undefined
  const selectPanel = (next?:typeof places) => {
    if (expanded === chatPanel && next !== chatPanel) chatPanel.setOpen(false)
    expanded = next
    for (const {button,panel} of panels) {
      const open = panel === next?.panel
      panel.hidden = !open
      button.setAttribute('aria-expanded',String(open))
    }
    if (next === places) places.panel.querySelector('[aria-current="location"]')?.scrollIntoView({block:'nearest'})
    if (next?.panel === metrics) updateMetrics()
    if (next === chatPanel) {
      clearMotionInput()
      chatPanel.setOpen(true)
    }
  }
  new ResizeObserver(([entry]) => {
    if (expanded === performancePanel && entry.contentRect.width === 0) selectPanel()
  }).observe(performancePanel.button)
  for (const entry of panels) {
    entry.button.addEventListener('click',() => selectPanel(expanded === entry ? undefined : entry))
  }
  for (const button of campusTabs) {
    button.addEventListener('click',() => showCampus(button.dataset.campusTab!))
  }
  for (const button of sceneButtons) {
    button.addEventListener('click',event => {
      if (!geography || session.pending) return
      const id = button.dataset.scene!
      const target = getObservation(id)
      if (!target) return
      if (target.region === geography.data.id) goToObservation(id)
      else void loadRegion(target.region,id)
      selectPanel()
      if (event.detail === 0) places.button.focus()
    })
  }
  document.addEventListener('pointerdown',event => {
    const target = event.target
    if (!(target instanceof Node)) return
    if (expanded && !expanded.panel.contains(target) && !expanded.button.contains(target)) selectPanel()
  })
  window.addEventListener('keydown',event => {
    if (event.code !== 'Escape' || mapDialog.open) return
    const opener = expanded?.button
    if (!opener) return
    selectPanel()
    opener.focus()
  })
}

function bindControlLayout() {
  const app = element('app')
  const select = element<HTMLSelectElement>('control-layout')
  const storageKey = 'ku-walk.control-layout'
  const touchLayout = matchMedia('(any-pointer: coarse)')
  // Phone-sized previews can report a mouse even when showing a mobile viewport.
  const compactLayout = matchMedia(
    '(max-width: 650px), (max-width: 1050px) and (max-height: 480px), ' +
    '(max-width: 1100px) and (max-aspect-ratio: 4/5)'
  )
  function update() {
    const useTouchLayout = navigator.maxTouchPoints > 0 || touchLayout.matches ||
      compactLayout.matches || controls.touch === 'observed'
    const next = controls.preference !== 'auto' ? controls.preference :
      useTouchLayout ? 'touch' : 'keyboard'
    if (controls.layout === next) return
    controls.layout = next
    touch.clear()
    flightControls.clear()
    app.dataset.controlLayout = next
  }
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved === 'touch' || saved === 'keyboard') controls.preference = select.value = saved
  } catch {}
  select.addEventListener('change',() => {
    const selected = select.value
    if (selected !== 'auto' && selected !== 'touch' && selected !== 'keyboard') return
    controls.preference = selected
    try { localStorage.setItem(storageKey,selected) } catch {}
    update()
  })
  touchLayout.addEventListener('change',update)
  compactLayout.addEventListener('change',update)
  function rememberTouch(event: PointerEvent) {
    if (event.pointerType !== 'touch') return
    controls.touch = 'observed'
    update()
    window.removeEventListener('pointerdown',rememberTouch)
  }
  window.addEventListener('pointerdown',rememberTouch,{passive:true})
  update()
}

function bindInput() {
  bindControlLayout()
  updateLightLabel()
  onLocaleChange(() => {
    updateLightLabel()
    updateLoadingOverlay()
    refreshAudioControls()
    if (geography) updateHUD()
    if (!metrics.hidden) updateMetrics()
  })
  for (const b of modeButtons) b.addEventListener('click',event=>{
    changeMode(b.dataset.mode as Mode)
    if(event.detail>0)b.blur()
  })
  jumpButton.addEventListener('click',event=>{
    if(event.detail>0)jumpButton.blur()
    startJump()
  })
  metroButton.addEventListener('click',toggleMetro)
  stairsButton.addEventListener('click',event=>{
    if (event.isTrusted && (passageAction.kind === 'lyceum-lift' || passageAction.kind === 'lift' || passageAction.kind === 'campus-lift' || passageAction.kind === 'library-lift')) audio.unlock()
    useNearbyPassage()
  })
  libraryLiftMenu.addEventListener('close',()=> {
    syncGameplayPause()
    if (!libraryLiftRide && !stairsButton.hidden) stairsButton.focus({preventScroll:true})
  })
  for(const button of libraryLiftButtons)
    button.addEventListener('click',()=>startLibraryLift((Number(button.dataset.libraryFloor)-1) as LibraryLiftStop))
  lightButton.addEventListener('click',() => {
    lighting = nextLighting[lighting]
    applyLighting()
  })
  bindPanels()
  chatPanel.panel.addEventListener('focusin',clearMotionInput)
  let mapOpener: HTMLButtonElement | undefined
  for (const button of mapOpeners) button.addEventListener('click',()=>{
    if (!minimap.open()) return
    mapOpener = button
    clearMotionInput()
    syncGameplayPause()
  })
  mapDialog.addEventListener('close',()=>{
    syncGameplayPause()
    const focus = mapOpener?.getClientRects().length ? mapOpener :
      mapOpeners.find(button=>button.getClientRects().length)
    focus?.focus({preventScroll:true})
    mapOpener = undefined
  })
  refreshAudioControls()
  muteSound.addEventListener('click',()=>audio.swapMute())
  effectsVolume.addEventListener('input',()=>audio.setPreferences({effects:Number(effectsVolume.value)/100}))
  musicVolume.addEventListener('input',()=>audio.setPreferences({music:Number(musicVolume.value)/100}))
  const qualitySelect = element<HTMLSelectElement>('quality')
  qualitySelect.addEventListener('change',() => {
    const selected = qualitySelect.value
    if (selected === 'auto' || selected === 'fast' || selected === 'sharp') setQuality(selected)
  })
  retry.addEventListener('click',retryRegion)
  retry.hidden = true
  window.addEventListener('keydown',e => {
    if (startup.active || daejabo.dialog.open || guestbook.dialog.open || mapDialog.open || libraryLiftMenu.open) return
    const target = e.target
    if (target instanceof HTMLElement && (chatPanel.panel.contains(target) || target.matches('input,textarea,select,[contenteditable]')
        || target.matches('button') && e.code === 'Space')) return
    if (runKeys.has(e.code) && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault()
      if(e.code==='Space' && mode==='walk'){
        if(!e.repeat)startJump()
        return
      }
      keys.add(e.code)
      if (e.isTrusted) audio.unlock()
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return
    if (cameraControls.shortcut(e.key)) {
      e.preventDefault()
      return
    }
    if (e.repeat) return
    if (e.code === 'KeyB' && !daejabo.button.hidden) {
      e.preventDefault()
      daejabo.button.click()
      return
    }
    if (e.code === 'KeyB' && !guestbook.button.hidden) {
      e.preventDefault()
      guestbook.button.click()
      return
    }
    if (e.code === 'Digit1') changeMode('drive')
    if (e.code === 'Digit2') changeMode('walk')
    if (e.code === 'Digit3') changeMode('fly')
    if (e.code === 'KeyL') lightButton.click()
    if (e.code === 'KeyF') toggleMetro()
    if (e.code === 'KeyG') {
      if (e.isTrusted && (passageAction.kind === 'lift' || passageAction.kind === 'campus-lift' || passageAction.kind === 'library-lift')) audio.unlock()
      useNearbyPassage()
    }
    if (e.code === 'KeyM' && e.isTrusted) audio.swapMute()
    if (e.code === 'KeyH' && e.isTrusted && mode === 'drive' && geography && !session.pending) {
      audio.unlock()
      void audio.horn()
    }
  })
  window.addEventListener('keyup',e => keys.delete(e.code))
  window.addEventListener('blur',clearMotionInput)
  document.addEventListener('visibilitychange',() => {
    clearMotionInput()
    previous = 0
    audio.visibilityChanged()
    // Mobile browsers can freeze this tab immediately. Relinquish only
    // reproducible working sets, keeping the pose, UI and archive intact.
    if(document.hidden && !canWarmSurroundings()){
      worldTiles?.reset()
      campus?.shops.suspend()
      campus?.artwork.reset()
    }
  })
  releaseCachedGraphics(canvas,renderer.getContext() as WebGL2RenderingContext)
  let graphicsGeneration=0
  canvas.addEventListener('webglcontextlost',e => {
    graphicsGeneration++
    e.preventDefault()
    clearMotionInput()
    session.contextLost()
    // Release old bindings while their context is lost. Deleting them after
    // Three creates the replacement context is an INVALID_OPERATION.
    worldTiles?.reset()
    campus?.shops.reset()
    campus?.artwork.reset()
    sportsMirrors.dispose()
    // Some drivers reset the entire GPU process without ever sending a
    // restore event. Keep listening, but offer an explicit retry as well.
    window.clearTimeout(recoveryTimer)
    recoveryTimer=window.setTimeout(()=>{
      if(session.overlay.kind!=='graphics-recovery')return
      recoveryDelayed=true
      updateLoadingOverlay()
    },8000)
    navigation.cancelPassage()
    syncPassageControls()
    syncGameplayPause()
    updateLoadingOverlay()
  })
  canvas.addEventListener('webglcontextrestored',async () => {
    const generation=graphicsGeneration
    try{
      await restoreStorefrontAtlases()
    }catch(error){
      if(generation!==graphicsGeneration)return
      console.warn('Unable to restore the survey atlas',error)
      recoveryDelayed=true
      updateLoadingOverlay()
      return
    }
    if(generation!==graphicsGeneration || renderer.getContext().isContextLost())return
    window.clearTimeout(recoveryTimer)
    if(recoveryDelayed && startup.active)startup.advance(0,()=>t('startupFrame'))
    recoveryDelayed=false
    shadows.invalidate()
    streetReflection.invalidate()
    requestResize()
    session.contextRestored()
    syncGameplayPause()
    updateLoadingOverlay()
  })
}

declare global {
  interface Window {
    __KU_WALK__?: { snapshot: () => Record<string, unknown> }
  }
}

function snapshot() {
  const metro = navigation.room
  const liftRide = navigation.ride
  return {
    region: session.active, pendingRegion: session.pending?.region, mode, lighting: presets[lighting].label,
    cameraHeight:camera.position.y, jumpHeight:jump.offset(pose.y), flightTransition:flightTransition?.elapsed,
    pose: { ...pose }, view: { zoom:camera.zoom,fov:camera.getEffectiveFOV(),yaw:pose.angle+lookOffset,pitch:pitchOffset },
    metro: metro?.station, metroFloor: metro?.floor, campusSection: campusSection || undefined,
    platformDoors:metro && 'doorOpenings' in metro ? metro.doorOpenings?.slice() : undefined,
    lift: liftRide && {type:liftRide.route.lift.type,id:liftRide.route.lift.id,from:liftRide.route.from.floor,to:liftRide.route.to.floor,
      elapsed:liftRide.elapsed,duration:liftRide.cab.duration,phase:liftRide.phase,motor:liftRide.motor,doors:liftRide.doors},
    steps, fps, p50, p95, renderMs, paintInterval, presentedFrames, drawCalls:lastDraws, triangles, renderRatio:renderer?.getPixelRatio() ?? renderQuality.ratio,
    loadMs: loadingMs, width: canvas.width, height: canvas.height, aerial: Boolean(uniforms.aerialReady.value),
    materials: uniforms.materialReady.value.toArray(), shadows: Boolean(uniforms.directShadows.value),
    graphics: {
      gpu:gpu?.snapshot(),memory:renderMemory.snapshot(),compression:compressedTextures.snapshot(),
      work:sceneWork.snapshot(),fleet:roadTraffic?.prepared(),artwork:campus?.artwork.snapshot(),rooms:campus?.rooms.snapshot(),shops:campus?.shops.snapshot(),visibility:campus?.visibility.snapshot(),stream:stream?.snapshot(),tiles:worldTiles?.snapshot(),
      trees:assetPhases.trees === 'ready',vehicle:vehicle.detailed,environment:assetPhases.environment === 'ready',
      stationTrees:stationTrees.kind === 'ready' && stationTrees.detail.group.visible,
      contact:Boolean(uniforms.contactReady.value), asphaltSurface:Boolean(uniforms.detailReady.value.z),
      streetReflection:Boolean(uniforms.streetReflectionReady.value),
    },
    vehiclePitch: mode==='drive' ? vehicle.body.rotation.x : undefined,
    traffic:roadTraffic?.snapshot(),
    trafficFlow:roadTraffic?.state(),
    buses: scheduledBuses?.snapshot(),
    pedestrians:!metro && !liftRide && pedestrians.kind === 'ready' ? pedestrians.group.snapshot() : undefined,
    audio: audio.snapshot(),
    data: geography?.data.stats,
    state: {
      ...session.snapshot(), startup:entry.snapshot(), metro:navigation.snapshot(), locale:localeSnapshot(), activity:gameplayActivity(), stationTrees:stationTrees.kind,
      assets:{
        ...assetPhases,vehicle:vehicle.phase,pedestrians:pedestrians.kind,
        display:literatureCart?.phase, stall:bungeoppang?.snapshot(), bicycleStations:bicycleStations?.snapshot(),
      }, quality:renderQuality.snapshot(),
      reflections:{street:streetReflection.phase},
      train:metro && 'trainSound' in metro ? metro.trainSound?.phase : undefined,
      actions:{station:stationAction.kind,passage:passageAction.kind}, lighting,
      libraryLift:libraryLift && liftSnapshot(libraryLift),
      museumLifts:museumLifts.map(liftSnapshot),
      input:{layout:{...controls},camera:cameraControls.phase,touch:touch.snapshot(),map:minimap.gesturePhase},
    },
  }
}

function start() {
  window.__KU_WALK__ = { snapshot }
  try {
    const options={antialias:false,powerPreference:'high-performance',alpha:false,depth:true,stencil:false} as const
    const context=canvas.getContext('webgl2',options) as WebGL2RenderingContext|null
    if(!context)throw Error('WebGL 2 unavailable')
    gpu=gpuMemory(context)
    renderer = new WebGLRenderer({ canvas,context,...options })
    // Synchronous driver diagnostics force a round trip per new program.
    renderer.debug.checkShaderErrors=import.meta.env.DEV
  } catch (error) {
    console.error('WebGL 2 초기화 실패',error)
    session.graphicsFailed()
    updateLoadingOverlay()
    return
  }
  session.graphicsStarted()
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.14
  vehicle.body.visible = false
  bindInput()
  applyLighting()
  setQuality('auto')
  // Allocate the initial buffer behind the loading cover, before submitting
  // any shaders or uploads. Subsequent resizes must have a drawable frame.
  prepareProjection()
  applyPendingResize()
  fetchMaterial('asphalt_02',uniforms.asphaltTexture,0)
  fetchMaterial('concrete_floor_worn_001',uniforms.sidewalkTexture,1)
  fetchMaterial('leafy_grass',uniforms.grassTexture,0,true)
  fetchMaterial('brick_wall_001',uniforms.brickTexture,1,true)
  fetchMaterial('asphalt_surface',uniforms.asphaltSurface,2,true,true)
  assetPhases.trees = 'loading'
  void materialTexture('tree-canopies').then(texture => {
    texture.colorSpace = SRGBColorSpace
    texture.anisotropy = Math.min(8,renderer.capabilities.getMaxAnisotropy())
    if(startup.active && session.canRender)renderer.initTexture(texture)
    setTreeTexture(texture)
    assetPhases.trees = 'ready'
    shadows.invalidate()
  }).catch(() => { assetPhases.trees = 'failed' })
  assetPhases.environment = 'loading'
  environmentReady=new HDRLoader().loadAsync(import.meta.env.BASE_URL+'materials/plaza-environment.hdr').then(texture => {
    texture.mapping = EquirectangularReflectionMapping
    scene.environment = texture
    assetPhases.environment = 'ready'
  }).catch(()=>{ assetPhases.environment = 'failed' })
  void vehicle.load()
  new ResizeObserver(requestResize).observe(canvas)
  requestAnimationFrame(frame)
  const params = new URL(window.location.href).searchParams
  const id = params.get('view')
  const observation = getObservation(id)
  const startRegion = observation?.region ?? findRegion(params.get('region')) ?? defaultRegion
  const startObservation = observation && id ? id : regionObservations[startRegion]
  void loadRegion(startRegion,startObservation)
}

start()
