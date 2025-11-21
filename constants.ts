import { RegionData, RegionType, MapLocation, LocationType, DangerLevel } from './types';

export const PLANET_NAME = "Aelis (Terra Dualis)";

export const LORE_SUMMARY = `
Планета Аэлис — мир строгого баланса. 
ЦЕНТР: "Башня Равновесия" в городе Террария (Экватор). Поддерживается редкой кастой Магов Ветра (город Левиафан). Они создают климатические купола в городах, пригодные для жизни всех рас.
ГЕОГРАФИЯ И ПОЛИТИКА:
- Столицы: Холодожер (Север) и Глациогней (Юг). Имеют дип-зоны.
- Пограничье: Глейсволк (Запад) и Фростмагн (Восток). Стыки стихий, торговые зоны.
- Конфликты: Города Полармагма (Юг) и Ледопламя (Север) настроены враждебной к чужакам.
ВЫЖИВАНИЕ:
- Маги Огня и Воды умирают через 24 часа вне своих зон без купола.
- Маги Земли живут на полюсах до 1 недели.
УГРОЗА:
Из-за экспериментов кланов (скафандры, буры) кора планеты треснула. Ночью из "Разломов" выходят монстры.
`;

export const REGIONS: Record<RegionType, RegionData> = {
  [RegionType.NORTH]: {
    id: RegionType.NORTH,
    name: "Северный Полюс",
    title: "Царство Льда и Магии Воды",
    description: "Обитель Магов Воды. Ледяные массивы, геотермальные моря и лаборатории отступников.",
    climate: "Смертелен для огненных рас без защиты. В городах поддерживаются купола.",
    landscape: "Дрейфующие айсберги, горячие источники среди льдов.",
    themeColor: "cyan",
    image: "https://i.pinimg.com/736x/05/bd/d4/05bdd4836e2018391e5de3252eee5f4e.jpg",
    cities: [
      { name: "Холодожер", description: "Столица. Огромный город с Башней Равновесия и дипломатическим уголком для всех рас." },
      { name: "Айсбергейзер", description: "Город ледяных массивов и горячих источников." },
      { name: "Криолава", description: "Полуостров-айсберг на востоке, окруженный лавой. Торговый порт." },
      { name: "Ледопламя", description: "Тающий айсберг на западе. Жители ненавидят южан и требуют свою Башню." }
    ],
    entities: [
      { id: "n1", name: "Термо-водоросли", description: "Светятся в теплой воде, создавая подводные реки.", type: "flora" },
      { id: "n2", name: "Кремниевые мхи", description: "Структура напоминает стекло или хрусталь.", type: "flora" },
      { id: "n3", name: "Паролюбивые лишайники", description: "Поглощают влагу прямо из воздуха.", type: "flora" },
      { id: "n4", name: "Гейзерные крабы", description: "Имеют теплоизолированный панцирь, питаются минералами.", type: "fauna" },
      { id: "n5", name: "Туманные скорпионы", description: "Ловят добычу в тумане с помощью длинных щупалец.", type: "fauna" },
      { id: "n6", name: "Ледяной Потрошитель", description: "Монстр из Разлома. Выходит на охоту только полярной ночью.", type: "fauna" },
    ]
  },
  [RegionType.SOUTH]: {
    id: RegionType.SOUTH,
    name: "Южный Полюс",
    title: "Царство Огня и Технологий",
    description: "Родина Магов Огня. Вулканы, лавовые реки и кузницы. Здесь создают машины и скафандры.",
    climate: "Испепеляющий жар. Выживание других рас возможно только в скафандрах или под куполом.",
    landscape: "Лавовые реки, обсидиановые крепости, пепельные пустоши.",
    themeColor: "rose",
    image: "https://i.pinimg.com/1200x/76/5d/6f/765d6f481cf5d9ad4ba7e84ca4254a94.jpg",
    cities: [
      { name: "Глациогней", description: "Столица. Дипломатический центр с Башней Равновесия, доступен для воздушных шаров." },
      { name: "Термополис", description: "Большой промышленный город с многочисленными мини-вулканами." },
      { name: "Иней-Вулкан", description: "Город с Башней, регулирующей выбросы. Комфортен для всех рас." },
      { name: "Полармагма", description: "Самый дальний город. Воинственные кланы, ненавидящие чужаков." }
    ],
    entities: [
      { id: "s1", name: "Огненные кактусы", description: "Огнеупорная кора, накапливают влагу из пепла.", type: "flora" },
      { id: "s2", name: "Пеплоцветы", description: "Раскрываются только во время пеплопадов.", type: "flora" },
      { id: "s3", name: "Лавовые лианы", description: "Корни поглощают минералы из раскаленной породы.", type: "flora" },
      { id: "s4", name: "Огнеядные ящерицы", description: "Поглощают тепло лавы.", type: "fauna" },
      { id: "s5", name: "Базальтовые черепахи", description: "Используются кланами как живые танки.", type: "fauna" },
      { id: "s6", name: "Пепельный Сталкер", description: "Монстр Разлома. Похищает всё, что не прибито к земле.", type: "fauna" },
    ]
  },
  [RegionType.EQUATOR]: {
    id: RegionType.EQUATOR,
    name: "Экваториальный Пояс",
    title: "Владения Магов Земли",
    description: "Торговый мост между полюсами. Здесь живут Маги Земли и скрытные Маги Ветра в небесах.",
    climate: "Идеальный баланс. Рай для всех рас благодаря Магам Ветра.",
    landscape: "Города-мегаполисы, тракты, летающие острова.",
    themeColor: "emerald",
    image: "https://i.pinimg.com/1200x/33/e2/a9/33e2a9f497ab059bef7ae94828128ea1.jpg",
    cities: [
      { name: "Террария", description: "Основной город Земли. Главная Башня Равновесия. Зона мира." },
      { name: "Левиафан", description: "Дрейфующий небесный город Магов Ветра. Редко спускается." },
      { name: "Северодвинск", description: "Граница с севером. Умеренный климат для Магов Воды и Земли." },
      { name: "Землелав", description: "Граница с югом. Умеренный климат для Магов Огня и Земли." },
      { name: "Глейсволк", description: "Западный стык. Айсберг с вулканом. Маги Огня ходят в спец-ботинках." },
      { name: "Фростмагн", description: "Восточный стык. Торговые ряды на границе температур." }
    ],
    entities: [
      { id: "e1", name: "Деревья-хамелеоны", description: "Листья поворачиваются к влаге или теплу.", type: "flora" },
      { id: "e2", name: "Гибридные ягоды", description: "Сочетают свойства северных и южных растений.", type: "flora" },
      { id: "e3", name: "Броненосный Мул", description: "Транспортное животное караванов Магов Земли.", type: "fauna" },
      { id: "e4", name: "Страж-медведи", description: "Охраняют входы в Гильдии от ночных нападений.", type: "fauna" },
    ]
  }
};

export const MAP_LOCATIONS: MapLocation[] = [
  // --- SKY ---
  { id: 'sky_lev', name: 'Левиафан', description: 'Дрейфующий город Магов Ветра. Скрыт в облаках, крайне редко спускается.', type: 'TOWER', dangerLevel: DangerLevel.SAFE, x: 80, y: 45, region: RegionType.EQUATOR },

  // --- NORTH (Ice & Water) ---
  { id: 'n_cap', name: 'Холодожер', description: 'Столица Царства Воды. Башня Равновесия и дип-зона.', type: 'CITY', dangerLevel: DangerLevel.SAFE, x: 50, y: 8, region: RegionType.NORTH },
  { id: 'n_ice', name: 'Айсбергейзер', description: 'Ледяные массивы и горячие источники.', type: 'CITY', dangerLevel: DangerLevel.SAFE, x: 35, y: 15, region: RegionType.NORTH },
  { id: 'n_cryo', name: 'Криолава', description: 'Полуостров-айсберг на востоке, окруженный лавой.', type: 'CITY', dangerLevel: DangerLevel.MEDIUM, x: 85, y: 18, region: RegionType.NORTH },
  { id: 'n_fireice', name: 'Ледопламя', description: 'Тающий айсберг на западе. Враждебность к южанам.', type: 'CITY', dangerLevel: DangerLevel.HIGH, x: 15, y: 18, region: RegionType.NORTH },
  { id: 'n_rift', name: 'Разлом "Бездна"', description: 'Логово Ледяных Потрошителей.', type: 'CAVE', dangerLevel: DangerLevel.EXTREME, x: 25, y: 10, region: RegionType.NORTH },

  // --- BORDER / EQUATOR (Earth) ---
  { id: 'e_west_junc', name: 'Глейсволк', description: 'Западный стык. Айсберг с вулканом. Маги Огня носят спец-обувь.', type: 'CITY', dangerLevel: DangerLevel.LOW, x: 10, y: 35, region: RegionType.EQUATOR },
  { id: 'e_east_junc', name: 'Фростмагн', description: 'Восточный стык. Холодные гейзеры и вулканы. Торговый центр.', type: 'CITY', dangerLevel: DangerLevel.SAFE, x: 90, y: 35, region: RegionType.EQUATOR },
  { id: 'e_north_bord', name: 'Северодвинск', description: 'Граница с Севером. Умеренный климат для Магов Воды и Земли.', type: 'CITY', dangerLevel: DangerLevel.SAFE, x: 40, y: 32, region: RegionType.EQUATOR },
  { id: 'e_cap', name: 'ТЕРРАРИЯ', description: 'Основная Башня Равновесия. Мирная зона.', type: 'TOWER', dangerLevel: DangerLevel.SAFE, x: 50, y: 50, region: RegionType.EQUATOR },
  { id: 'e_south_bord', name: 'Землелав', description: 'Граница с Югом. Умеренный климат для Магов Огня и Земли.', type: 'CITY', dangerLevel: DangerLevel.SAFE, x: 60, y: 68, region: RegionType.EQUATOR },
  { id: 'e_cave', name: 'Пещеры Контрабандистов', description: 'Нелегальные склады оружия кланов.', type: 'CAVE', dangerLevel: DangerLevel.MEDIUM, x: 20, y: 60, region: RegionType.EQUATOR },

  // --- SOUTH (Fire & Ash) ---
  { id: 's_tower_city', name: 'Иней-Вулкан', description: 'Город с Башней. Регулируемые выбросы.', type: 'CITY', dangerLevel: DangerLevel.SAFE, x: 50, y: 78, region: RegionType.SOUTH },
  { id: 's_ind', name: 'Термополис', description: 'Город тысячи мини-вулканов.', type: 'CITY', dangerLevel: DangerLevel.LOW, x: 25, y: 85, region: RegionType.SOUTH },
  { id: 's_cap', name: 'Глациогней', description: 'Столица Царства Огня. Дипломатический оазис.', type: 'CITY', dangerLevel: DangerLevel.SAFE, x: 60, y: 90, region: RegionType.SOUTH },
  { id: 's_war', name: 'Полармагма', description: 'Самый дальний рубеж. Воинственные радикалы.', type: 'CITY', dangerLevel: DangerLevel.EXTREME, x: 45, y: 95, region: RegionType.SOUTH },
  { id: 's_cave', name: 'Лавовые Туннели', description: 'Древние ходы с монстрами.', type: 'CAVE', dangerLevel: DangerLevel.HIGH, x: 80, y: 88, region: RegionType.SOUTH },
];