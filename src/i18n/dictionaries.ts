import { defaultLocale, type Locale } from "@/i18n/config";
import type { ThemePreference } from "@/lib/theme";
import type { MissionMomentId } from "@/lib/missionMoments";

type MomentCopy = {
  label: string;
  detail: string;
  note: string;
};

type GlossaryEntry = {
  term: string;
  summary: string;
  whyItMatters: string;
};

type GlossarySection = {
  title: string;
  description: string;
  entries: GlossaryEntry[];
};

export type Dictionary = {
  metadata: {
    title: string;
    description: string;
  };
  navigation: {
    sectionLabel: string;
    simulator: string;
    glossary: string;
  };
  page: {
    eyebrow: string;
    title: string;
    description: string;
    referenceCaption: string;
    referenceAlt: string;
    referenceDialogTitle: string;
    referenceOpenLabel: string;
    referenceCloseLabel: string;
    languageLabel: string;
    languages: Record<Locale, string>;
    themeLabel: string;
    themes: Record<ThemePreference, string>;
  };
  simulator: {
    missionDayTemplate: string;
    missionSpanHelper: string;
    distanceUnits: {
      km: string;
      mi: string;
    };
    activePhase: string;
    controls: {
      play: string;
      pause: string;
      reverse: string;
      reset: string;
    };
    timeline: {
      label: string;
      markers: {
        launch: string;
        tli: string;
        farSide: string;
        return: string;
        splashdown: string;
      };
    };
    telemetry: {
      missionClock: string;
      rangeFromEarth: string;
      rangeFromMoon: string;
      moonAdvance: string;
      gravityDriver: string;
      moonAdvanceHelper: string;
      lunarSteering: string;
      earthPulling: string;
    };
    panels: {
      whyItComesHome: string;
      modelNote: string;
      returnExplanation: string;
      modelNoteBody: string;
      vehicle: string;
      comms: string;
      returnCorridor: string;
      moonMotion: string;
      nextPrefix: string;
    };
    status: {
      vehicleStack: string;
      vehicleOrion: string;
      vehicleCapsule: string;
      commsBlocked: string;
      commsAvailable: string;
      returnLocked: string;
      returnSettingUp: string;
    };
    canvas: {
      earth: string;
      moonNow: string;
      lunarSoi: string;
      farSideCommBlackout: string;
    };
    moments: Record<MissionMomentId, MomentCopy>;
  };
  glossary: {
    metadata: {
      title: string;
      description: string;
    };
    eyebrow: string;
    title: string;
    description: string;
    explainerLabel: string;
    explainerText: string;
    whyItMattersLabel: string;
    backToSimulator: string;
    sections: GlossarySection[];
  };
};

const dictionaries: Record<Locale, Dictionary> = {
  en: {
    metadata: {
      title: "Artemis II Free-Return Simulator",
      description:
        "Interactive Artemis II lunar flyby replay with SLS, Orion, and gravity-driven return telemetry.",
    },
    navigation: {
      sectionLabel: "Explore",
      simulator: "Simulator",
      glossary: "Glossary",
    },
    page: {
      eyebrow: "Artemis II free-return replay",
      title: "Artemis II around the Moon",
      description:
        "Follow a ten-day lunar flyby with SLS at launch, Orion around the Moon's far side, and the gravity-driven free-return arc that bends the crew back toward splashdown while the Moon keeps moving through its own orbit.",
      referenceCaption: "NASA reference trajectory preview",
      referenceAlt: "NASA Artemis II trajectory reference visualization",
      referenceDialogTitle: "NASA reference trajectory",
      referenceOpenLabel: "Open full reference",
      referenceCloseLabel: "Close reference",
      languageLabel: "Language",
      languages: {
        en: "English",
        zh: "中文",
        es: "Español",
      },
      themeLabel: "Theme",
      themes: {
        system: "System",
        dark: "Dark",
        light: "Light",
      },
    },
    simulator: {
      missionDayTemplate: "Day {day}",
      missionSpanHelper: "Approximate ten-day mission span",
      distanceUnits: {
        km: "km",
        mi: "mi",
      },
      activePhase: "Active phase",
      controls: {
        play: "Play",
        pause: "Pause",
        reverse: "Reverse",
        reset: "Reset",
      },
      timeline: {
        label: "Mission timeline",
        markers: {
          launch: "Launch",
          tli: "TLI",
          farSide: "Far side",
          return: "Return",
          splashdown: "Splashdown",
        },
      },
      telemetry: {
        missionClock: "Mission clock",
        rangeFromEarth: "Range from Earth",
        rangeFromMoon: "Range from Moon",
        moonAdvance: "Moon advance",
        gravityDriver: "Gravity driver",
        moonAdvanceHelper: "The Moon keeps moving while Orion chases the intercept point",
        lunarSteering: "The lunar flyby is steering the turn",
        earthPulling: "Earth is doing most of the pulling",
      },
      panels: {
        whyItComesHome: "Why it comes home",
        modelNote: "Model note",
        returnExplanation:
          "The big burn happens on the way out. Orion is placed on a free-return corridor, then the far-side flyby lets lunar gravity rotate the spacecraft's path back toward Earth. After that bend, Earth gravity does the heavy lifting for the trip home even if no big return burn is added.",
        modelNoteBody:
          "This is a simplified mission visual built around NASA's published Artemis II free-return profile. The path is illustrative, while the Earth-Moon pull shares are computed from the current distance to each body.",
        vehicle: "Vehicle",
        comms: "Comms",
        returnCorridor: "Return corridor",
        moonMotion: "Moon motion",
        nextPrefix: "Next",
      },
      status: {
        vehicleStack: "SLS with Orion",
        vehicleOrion: "Orion with service module",
        vehicleCapsule: "Crew module under parachutes",
        commsBlocked: "Moon blocking Earth link",
        commsAvailable: "Deep-space link available",
        returnLocked: "Gravity homebound",
        returnSettingUp: "Still setting up",
      },
      canvas: {
        earth: "Earth",
        moonNow: "Moon now",
        lunarSoi: "Lunar SOI",
        farSideCommBlackout: "Far-side comm blackout",
      },
      moments: {
        launch: {
          label: "Launch",
          detail: "SLS lifts Orion away from Earth and sets up the high-Earth checkout sequence.",
          note: "Boosters, fairings, and abort hardware all peel away during ascent.",
        },
        checkoutOrbit: {
          label: "Checkout orbit",
          detail: "The crew spends the first day close to home verifying Orion before committing to the Moon.",
          note: "This mirrors NASA's two-orbit checkout before the translunar push.",
        },
        translunarInjection: {
          label: "Translunar injection",
          detail: "Orion's main engine gives the last major push that places the spacecraft on the free-return corridor.",
          note: "Orion is now chasing where the Moon will be days later, not where it was at launch.",
        },
        lunarSoi: {
          label: "Lunar sphere of influence",
          detail: "The Moon's gravity starts to take over and the path bends toward the far side.",
          note: "Earth is still pulling, but the Moon now shapes the turn.",
        },
        farSideFlyby: {
          label: "Far-side flyby",
          detail: "Orion passes behind the Moon roughly 4,600 miles beyond the far side and drops out of contact briefly.",
          note: "NASA expects about 30 to 50 minutes of communications blackout here.",
        },
        freeReturnLock: {
          label: "Free-return lock",
          detail: "The swing around the Moon rotates Orion's velocity vector so Earth gravity can carry the crew home.",
          note: "No major powered burn is required for the return leg.",
        },
        entrySetup: {
          label: "Entry setup",
          detail: "The service module is almost done; the crew module lines up the heat shield for reentry.",
          note: "Only small correction burns remain before splashdown.",
        },
        splashdown: {
          label: "Splashdown",
          detail: "The crew module returns to the Pacific after about ten days away from Earth.",
          note: "Parachutes and airbags finish the job for recovery.",
        },
      },
    },
    glossary: {
      metadata: {
        title: "Artemis II Mission Glossary",
        description:
          "Simple explanations for Artemis II mission terms, rocket hardware, and lunar trajectory physics.",
      },
      eyebrow: "Mission basics",
      title: "Space terms in plain language",
      description:
        "A quick guide to the names, spacecraft parts, and trajectory ideas that show up in the Artemis II replay.",
      explainerLabel: "How to read this",
      explainerText:
        "Each term gives the short definition first, then why it matters in the simulator so the mission flow is easier to follow.",
      whyItMattersLabel: "Why it matters here",
      backToSimulator: "Back to simulator",
      sections: [
        {
          title: "Mission and teams",
          description: "The people, program names, and mission labels behind the trip.",
          entries: [
            {
              term: "NASA",
              summary:
                "NASA is the United States civil space agency that plans, funds, and runs missions like Artemis.",
              whyItMatters:
                "The Artemis II profile in this app is based on NASA's published mission outlines and trajectory references.",
            },
            {
              term: "Artemis program",
              summary:
                "Artemis is NASA's long-term Moon program focused on returning astronauts to lunar space and building up future exploration capability.",
              whyItMatters:
                "Artemis II is one mission inside that larger program, and it is the first crewed lunar flyby of the series.",
            },
            {
              term: "Artemis II",
              summary:
                "Artemis II is the planned crewed mission that sends astronauts around the Moon and back without landing.",
              whyItMatters:
                "The whole replay is centered on that ten-day free-return path around the far side of the Moon.",
            },
            {
              term: "Moon flyby",
              summary:
                "A flyby means the spacecraft swings around a body and keeps going instead of stopping to orbit or land.",
              whyItMatters:
                "Orion does not land on the Moon here. It uses the pass behind the Moon to bend its path home.",
            },
          ],
        },
        {
          title: "Rocket and spacecraft hardware",
          description: "The launch vehicle and spacecraft pieces you see change during the mission.",
          entries: [
            {
              term: "SLS",
              summary:
                "SLS stands for Space Launch System, NASA's heavy-lift rocket built to launch Orion on Artemis missions.",
              whyItMatters:
                "At the start of the replay, SLS is the tall launch stack lifting Orion away from Earth.",
            },
            {
              term: "Orion",
              summary:
                "Orion is NASA's deep-space crew spacecraft designed to carry astronauts beyond low Earth orbit.",
              whyItMatters:
                "Once launch is over, Orion is the vehicle that travels to the Moon, swings around it, and comes back.",
            },
            {
              term: "Service module",
              summary:
                "The service module is the part behind the crew cabin that provides power, propulsion, and life-support support systems.",
              whyItMatters:
                "The simulator shows Orion with its service module during most of the mission, before final reentry setup.",
            },
            {
              term: "Crew module",
              summary:
                "The crew module is the conical capsule where the astronauts ride and the only part that returns through Earth's atmosphere.",
              whyItMatters:
                "Near splashdown, the replay switches from the full spacecraft to the returning crew capsule under parachutes.",
            },
            {
              term: "Splashdown",
              summary:
                "Splashdown is a water landing, usually under parachutes, at the end of a capsule mission.",
              whyItMatters:
                "Artemis II ends in the Pacific, which is why the final scene is a capsule recovery rather than a runway landing.",
            },
          ],
        },
        {
          title: "Trajectory and physics",
          description: "The motion concepts that let the spacecraft circle the Moon and come back.",
          entries: [
            {
              term: "Gravity",
              summary:
                "Gravity is the pull between masses, and in this mission the main players are Earth and the Moon.",
              whyItMatters:
                "The telemetry cards show how the Earth pull and Moon pull trade off as Orion moves through cislunar space.",
            },
            {
              term: "Free-return trajectory",
              summary:
                "A free-return trajectory is a path set up so the spacecraft naturally loops around the Moon and heads back toward Earth even without a large return burn.",
              whyItMatters:
                "This is the key idea behind Artemis II in the simulator: the outbound push and lunar flyby geometry do most of the return work.",
            },
            {
              term: "Translunar injection (TLI)",
              summary:
                "TLI is the big engine burn that leaves Earth orbit and sends the spacecraft onto a Moon-bound path.",
              whyItMatters:
                "After TLI, the mission stops being about circling Earth and starts being about meeting the Moon at the right future position.",
            },
            {
              term: "Lunar sphere of influence",
              summary:
                "The lunar sphere of influence is the region where the Moon's gravity starts to shape the spacecraft's path more strongly.",
              whyItMatters:
                "In the replay, this is when the path visibly bends and the Moon's pull share rises.",
            },
            {
              term: "Far side of the Moon",
              summary:
                "The far side is the hemisphere of the Moon that faces away from Earth at a given moment.",
              whyItMatters:
                "When Orion passes behind that side, the Moon blocks the line of sight to Earth and communications drop for a while.",
            },
            {
              term: "Lunar flyby",
              summary:
                "A lunar flyby is the close pass that uses the Moon's gravity to turn the spacecraft's velocity direction.",
              whyItMatters:
                "That bend is what converts the outbound motion into a homeward arc instead of leaving Orion drifting away.",
            },
          ],
        },
      ],
    },
  },
  zh: {
    metadata: {
      title: "阿耳忒弥斯二号自由返回模拟器",
      description: "交互式阿耳忒弥斯二号绕月飞行回放，展示 SLS、猎户座和重力主导的返航轨迹。",
    },
    navigation: {
      sectionLabel: "内容",
      simulator: "模拟器",
      glossary: "术语页",
    },
    page: {
      eyebrow: "阿耳忒弥斯二号自由返回回放",
      title: "阿耳忒弥斯二号绕月任务",
      description:
        "查看一次约十天的绕月飞行：SLS 发射升空，猎户座飞越月球背面，然后沿着自由返回轨迹在地月引力作用下回到地球，同时月球本身也在轨道上继续运动。",
      referenceCaption: "NASA 参考轨迹预览",
      referenceAlt: "NASA 阿耳忒弥斯二号任务轨迹参考图",
      referenceDialogTitle: "NASA 参考轨迹",
      referenceOpenLabel: "打开完整参考图",
      referenceCloseLabel: "关闭参考图",
      languageLabel: "语言",
      languages: {
        en: "English",
        zh: "中文",
        es: "Español",
      },
      themeLabel: "主题",
      themes: {
        system: "跟随系统",
        dark: "深色",
        light: "浅色",
      },
    },
    simulator: {
      missionDayTemplate: "第 {day} 天",
      missionSpanHelper: "约十天任务时间轴",
      distanceUnits: {
        km: "公里",
        mi: "英里",
      },
      activePhase: "当前阶段",
      controls: {
        play: "播放",
        pause: "暂停",
        reverse: "倒放",
        reset: "重置",
      },
      timeline: {
        label: "任务时间轴",
        markers: {
          launch: "发射",
          tli: "月转移",
          farSide: "月背",
          return: "返航",
          splashdown: "溅落",
        },
      },
      telemetry: {
        missionClock: "任务时钟",
        rangeFromEarth: "距地球距离",
        rangeFromMoon: "距月球距离",
        moonAdvance: "月球前进角度",
        gravityDriver: "主导引力",
        moonAdvanceHelper: "猎户座追的是未来位置上的月球，而不是发射时的位置",
        lunarSteering: "月球飞掠正在改变返航方向",
        earthPulling: "当前主要仍由地球引力主导",
      },
      panels: {
        whyItComesHome: "为什么它能回来",
        modelNote: "模型说明",
        returnExplanation:
          "最大的推进发生在去程。猎户座先被送入自由返回走廊，然后在月球背面飞掠时由月球引力转动速度方向，让航天器重新朝向地球。完成这一转向后，就算没有额外的大型返航点火，地球引力也会把它继续拉回家。",
        modelNoteBody:
          "这是基于 NASA 公布的阿耳忒弥斯二号自由返回任务轮廓制作的简化可视化。轨迹本身是示意性的，但地球和月球引力占比是根据当前距离实时计算的。",
        vehicle: "飞行器",
        comms: "通信",
        returnCorridor: "返航走廊",
        moonMotion: "月球运动",
        nextPrefix: "下一项",
      },
      status: {
        vehicleStack: "SLS 与猎户座组合体",
        vehicleOrion: "带服务舱的猎户座",
        vehicleCapsule: "降落伞下的返回舱",
        commsBlocked: "月球遮挡了地球通信链路",
        commsAvailable: "深空通信链路可用",
        returnLocked: "已进入重力返航",
        returnSettingUp: "仍在建立返航几何",
      },
      canvas: {
        earth: "地球",
        moonNow: "月球当前位置",
        lunarSoi: "月球引力势力范围",
        farSideCommBlackout: "月背通信中断",
      },
      moments: {
        launch: {
          label: "发射",
          detail: "SLS 将猎户座送离地球，并开始高椭圆地球轨道上的系统检查。",
          note: "助推器、整流罩和逃逸系统会在上升阶段依次分离。",
        },
        checkoutOrbit: {
          label: "检查轨道",
          detail: "任务第一天，乘组仍靠近地球，对猎户座进行确认后才真正奔赴月球。",
          note: "这对应 NASA 规划中的两圈近地检查阶段。",
        },
        translunarInjection: {
          label: "月转移注入",
          detail: "猎户座主发动机完成最后一次大推力点火，把飞船送入自由返回轨道。",
          note: "此后关键不再是持续推进，而是正确的几何关系。",
        },
        lunarSoi: {
          label: "进入月球引力范围",
          detail: "月球引力开始明显接管，轨迹逐渐朝月背弯折。",
          note: "地球仍在拉拽，但月球开始主导转向。",
        },
        farSideFlyby: {
          label: "月背飞掠",
          detail: "猎户座从月球背后掠过，最近点大约位于月背外 4,600 英里，并暂时失去通信。",
          note: "NASA 预计这里会有约 30 到 50 分钟的通信中断。",
        },
        freeReturnLock: {
          label: "锁定自由返回",
          detail: "绕月摆动改变了猎户座的速度方向，使地球引力能够把乘组自然带回地球。",
          note: "返程不需要额外的大型动力点火。",
        },
        entrySetup: {
          label: "再入准备",
          detail: "服务舱任务即将完成，返回舱开始把防热盾对准再入方向。",
          note: "在溅落前只剩少量轨道修正点火。",
        },
        splashdown: {
          label: "溅落",
          detail: "大约十天后，返回舱在太平洋完成回收前的最后落水。",
          note: "降落伞和气囊完成最后的减速与扶正。",
        },
      },
    },
    glossary: {
      metadata: {
        title: "阿耳忒弥斯二号任务术语页",
        description: "用简单语言解释阿耳忒弥斯二号任务中的火箭、航天器和绕月轨迹概念。",
      },
      eyebrow: "任务基础",
      title: "用直白的话看懂太空术语",
      description:
        "这里把阿耳忒弥斯二号回放里出现的机构名称、飞行器部件和轨道物理概念拆成简明解释。",
      explainerLabel: "怎么看",
      explainerText:
        "每个条目先给一个简短定义，再说明它为什么会在模拟器里出现，这样更容易把整段任务流程串起来。",
      whyItMattersLabel: "在这里为什么重要",
      backToSimulator: "返回模拟器",
      sections: [
        {
          title: "任务与机构",
          description: "先认识任务名称、执行机构和这次飞行属于什么计划。",
          entries: [
            {
              term: "NASA",
              summary:
                "NASA 是美国的民用航天机构，负责规划、组织并执行像阿耳忒弥斯这样的太空任务。",
              whyItMatters:
                "这个应用里的阿耳忒弥斯二号轨迹说明，都是根据 NASA 公布的任务资料和参考图整理出来的。",
            },
            {
              term: "阿耳忒弥斯计划",
              summary:
                "阿耳忒弥斯计划是 NASA 的长期登月与深空探索计划，目标是把人类重新带回月球附近并为后续探索做准备。",
              whyItMatters:
                "阿耳忒弥斯二号只是这个大计划中的一个阶段，而且是载人绕月飞行的重要一步。",
            },
            {
              term: "阿耳忒弥斯二号",
              summary:
                "阿耳忒弥斯二号是一项计划中的载人绕月任务，宇航员会飞到月球附近绕行后返回地球，但不会登陆。",
              whyItMatters:
                "整个模拟器展示的就是这次大约十天的绕月自由返回飞行。",
            },
            {
              term: "月球飞掠",
              summary:
                "飞掠的意思是航天器从天体附近掠过并继续前进，而不是停下来进入长期环绕轨道或着陆。",
              whyItMatters:
                "猎户座这次不会在月球停下，它是借月球引力拐弯后继续返航。",
            },
          ],
        },
        {
          title: "火箭与航天器",
          description: "这些是你在任务不同阶段看到的主要飞行器与部件。",
          entries: [
            {
              term: "SLS",
              summary:
                "SLS 是 Space Launch System 的缩写，是 NASA 为阿耳忒弥斯任务使用的重型运载火箭。",
              whyItMatters:
                "在回放一开始，那根高大的发射组合体就是 SLS，它负责把猎户座送离地球。",
            },
            {
              term: "猎户座",
              summary:
                "猎户座是 NASA 的深空载人飞船，用来把宇航员送到低地轨道之外的任务环境中。",
              whyItMatters:
                "发射结束后，真正飞去月球、绕月并返航的主体就是猎户座。",
            },
            {
              term: "服务舱",
              summary:
                "服务舱位于乘员舱后方，负责提供推进、电力和一部分生命保障所需的系统支持。",
              whyItMatters:
                "在大部分航程里，模拟器显示的都是带服务舱的完整猎户座飞船。",
            },
            {
              term: "返回舱",
              summary:
                "返回舱是锥形的乘员舱，也是整套飞船里唯一会穿越大气层并最终回到地球的部分。",
              whyItMatters:
                "接近溅落时，画面会从整船切换成降落伞下的返回舱，因为最后回来的只有它。",
            },
            {
              term: "溅落",
              summary:
                "溅落就是返回舱在降落伞减速后落入海面的着陆方式。",
              whyItMatters:
                "阿耳忒弥斯二号预计在太平洋回收，所以任务结尾不是跑道着陆，而是海上回收。",
            },
          ],
        },
        {
          title: "轨迹与物理",
          description: "这一组术语解释为什么飞船能绕过月球并自然飞回地球。",
          entries: [
            {
              term: "引力",
              summary:
                "引力是物体之间互相吸引的作用，在这次任务里最关键的两个来源是地球和月球。",
              whyItMatters:
                "遥测卡片里显示的地球引力占比和月球引力占比，正是在描述这两股拉力如何变化。",
            },
            {
              term: "自由返回轨迹",
              summary:
                "自由返回轨迹是一种预先设计好的路线，让飞船绕过月球后，即使没有大型返航点火，也能自然重新朝向地球。",
              whyItMatters:
                "这正是阿耳忒弥斯二号的核心概念：去程的大推力加上绕月几何关系，决定了它能自己回来。",
            },
            {
              term: "月转移注入（TLI）",
              summary:
                "TLI 是离开地球轨道、把飞船送上奔月轨道的关键大推力点火。",
              whyItMatters:
                "完成 TLI 之后，任务重点就不再是绕地，而是按正确时机去追上未来位置上的月球。",
            },
            {
              term: "月球引力势力范围",
              summary:
                "这是一个近似概念，表示飞船进入某个区域后，月球引力对轨迹形状的影响开始变得更明显。",
              whyItMatters:
                "在模拟器里，当飞船接近这一区域时，你会看到轨迹弯折更明显，月球引力占比上升。",
            },
            {
              term: "月球背面",
              summary:
                "月球背面指的是某一时刻背向地球的那一侧半球。",
              whyItMatters:
                "当猎户座从那一侧后方经过时，月球会挡住地球方向的视线，所以会短暂失联。",
            },
            {
              term: "绕月飞掠",
              summary:
                "绕月飞掠是指飞船从月球附近掠过，并利用月球引力改变自身速度方向。",
              whyItMatters:
                "这一拐弯动作把原本向外的飞行趋势变成返地弧线，是任务返航成立的关键。",
            },
          ],
        },
      ],
    },
  },
  es: {
    metadata: {
      title: "Simulador de retorno libre de Artemis II",
      description:
        "Replay interactivo del sobrevuelo lunar de Artemis II con SLS, Orion y telemetría del regreso guiado por la gravedad.",
    },
    navigation: {
      sectionLabel: "Explorar",
      simulator: "Simulador",
      glossary: "Glosario",
    },
    page: {
      eyebrow: "Replay de retorno libre de Artemis II",
      title: "Artemis II alrededor de la Luna",
      description:
        "Sigue un sobrevuelo lunar de diez días con el SLS en el lanzamiento, Orion pasando por la cara oculta de la Luna y el arco de retorno libre guiado por la gravedad mientras la Luna sigue moviéndose en su propia órbita.",
      referenceCaption: "Vista de referencia de la trayectoria de NASA",
      referenceAlt: "Visualización de referencia de la trayectoria de Artemis II de NASA",
      referenceDialogTitle: "Trayectoria de referencia de NASA",
      referenceOpenLabel: "Abrir referencia completa",
      referenceCloseLabel: "Cerrar referencia",
      languageLabel: "Idioma",
      languages: {
        en: "English",
        zh: "中文",
        es: "Español",
      },
      themeLabel: "Tema",
      themes: {
        system: "Sistema",
        dark: "Oscuro",
        light: "Claro",
      },
    },
    simulator: {
      missionDayTemplate: "Día {day}",
      missionSpanHelper: "Escala aproximada de diez días de misión",
      distanceUnits: {
        km: "km",
        mi: "mi",
      },
      activePhase: "Fase activa",
      controls: {
        play: "Reproducir",
        pause: "Pausar",
        reverse: "Invertir",
        reset: "Reiniciar",
      },
      timeline: {
        label: "Cronología de la misión",
        markers: {
          launch: "Lanzamiento",
          tli: "TLI",
          farSide: "Cara oculta",
          return: "Regreso",
          splashdown: "Amerizaje",
        },
      },
      telemetry: {
        missionClock: "Reloj de misión",
        rangeFromEarth: "Distancia a la Tierra",
        rangeFromMoon: "Distancia a la Luna",
        moonAdvance: "Avance de la Luna",
        gravityDriver: "Gravedad dominante",
        moonAdvanceHelper: "La Luna sigue avanzando mientras Orion persigue el punto de encuentro",
        lunarSteering: "El sobrevuelo lunar está guiando el giro",
        earthPulling: "La Tierra sigue tirando con más fuerza",
      },
      panels: {
        whyItComesHome: "Por qué vuelve",
        modelNote: "Nota del modelo",
        returnExplanation:
          "La gran maniobra ocurre en la ida. Orion entra en un corredor de retorno libre y, durante el paso por la cara oculta, la gravedad lunar gira su trayectoria de nuevo hacia la Tierra. Después de ese giro, la gravedad terrestre hace la mayor parte del trabajo para traer la nave de vuelta incluso sin una gran maniobra de regreso.",
        modelNoteBody:
          "Esta es una visualización simplificada basada en el perfil público de retorno libre de Artemis II de NASA. La trayectoria es ilustrativa, pero la proporción de tirón Tierra-Luna se calcula a partir de la distancia actual a cada cuerpo.",
        vehicle: "Vehículo",
        comms: "Comunicaciones",
        returnCorridor: "Corredor de regreso",
        moonMotion: "Movimiento lunar",
        nextPrefix: "Siguiente",
      },
      status: {
        vehicleStack: "SLS con Orion",
        vehicleOrion: "Orion con módulo de servicio",
        vehicleCapsule: "Cápsula tripulada bajo paracaídas",
        commsBlocked: "La Luna bloquea el enlace con la Tierra",
        commsAvailable: "Enlace de espacio profundo disponible",
        returnLocked: "Regreso fijado por gravedad",
        returnSettingUp: "Aún configurándose",
      },
      canvas: {
        earth: "Tierra",
        moonNow: "Luna actual",
        lunarSoi: "SOI lunar",
        farSideCommBlackout: "Corte de comunicaciones en la cara oculta",
      },
      moments: {
        launch: {
          label: "Lanzamiento",
          detail: "El SLS impulsa a Orion fuera de la Tierra y prepara la secuencia de comprobación en órbita alta terrestre.",
          note: "Durante el ascenso se desprenden los propulsores, carenados y el sistema de aborto.",
        },
        checkoutOrbit: {
          label: "Órbita de comprobación",
          detail: "La tripulación pasa el primer día cerca de casa verificando Orion antes de comprometerse con la Luna.",
          note: "Esto refleja las dos órbitas de revisión antes del empuje translunar.",
        },
        translunarInjection: {
          label: "Inyección translunar",
          detail: "El motor principal de Orion da el último gran impulso y coloca a la nave en el corredor de retorno libre.",
          note: "Ahora Orion persigue dónde estará la Luna días después, no donde estaba al despegar.",
        },
        lunarSoi: {
          label: "Esfera de influencia lunar",
          detail: "La gravedad de la Luna empieza a dominar y la trayectoria se curva hacia la cara oculta.",
          note: "La Tierra sigue tirando, pero la Luna empieza a moldear el giro.",
        },
        farSideFlyby: {
          label: "Sobrevuelo de la cara oculta",
          detail: "Orion pasa por detrás de la Luna a unas 4.600 millas más allá de la cara oculta y pierde contacto por un rato.",
          note: "NASA espera entre 30 y 50 minutos de apagón de comunicaciones en este tramo.",
        },
        freeReturnLock: {
          label: "Retorno libre asegurado",
          detail: "El rodeo alrededor de la Luna rota el vector de velocidad de Orion para que la gravedad terrestre pueda traerla de vuelta.",
          note: "La pierna de regreso no necesita una gran maniobra propulsiva.",
        },
        entrySetup: {
          label: "Preparación de reentrada",
          detail: "El módulo de servicio está casi listo para separarse y la cápsula se orienta con el escudo térmico.",
          note: "Solo quedan pequeñas correcciones antes del amerizaje.",
        },
        splashdown: {
          label: "Amerizaje",
          detail: "La cápsula regresa al Pacífico tras unos diez días lejos de la Tierra.",
          note: "Los paracaídas y los airbags rematan la recuperación.",
        },
      },
    },
    glossary: {
      metadata: {
        title: "Glosario de la misión Artemis II",
        description:
          "Explicaciones simples sobre cohetes, naves y conceptos de trayectoria lunar usados en Artemis II.",
      },
      eyebrow: "Conceptos básicos",
      title: "Términos espaciales en lenguaje claro",
      description:
        "Una guía rápida para entender los nombres, las piezas de la nave y las ideas de física orbital que aparecen en el replay de Artemis II.",
      explainerLabel: "Cómo leerlo",
      explainerText:
        "Cada entrada empieza con una definición breve y luego explica por qué importa dentro del simulador, para que el recorrido se entienda con más facilidad.",
      whyItMattersLabel: "Por qué importa aquí",
      backToSimulator: "Volver al simulador",
      sections: [
        {
          title: "Misión y organizaciones",
          description: "Quién organiza la misión y cómo encaja este vuelo dentro del programa lunar.",
          entries: [
            {
              term: "NASA",
              summary:
                "NASA es la agencia espacial civil de Estados Unidos y es la responsable de planear y ejecutar misiones como Artemis.",
              whyItMatters:
                "El perfil de Artemis II que aparece en la app se apoya en los resúmenes públicos y las trayectorias de referencia de NASA.",
            },
            {
              term: "Programa Artemis",
              summary:
                "Artemis es el programa lunar de largo plazo de NASA para devolver astronautas al entorno lunar y preparar futuras misiones de exploración.",
              whyItMatters:
                "Artemis II es una pieza de ese plan más grande y representa el primer gran sobrevuelo lunar tripulado del programa.",
            },
            {
              term: "Artemis II",
              summary:
                "Artemis II es la misión tripulada planificada que lleva astronautas alrededor de la Luna y de vuelta a la Tierra sin aterrizar.",
              whyItMatters:
                "Todo el replay gira alrededor de ese recorrido de unos diez días con retorno libre.",
            },
            {
              term: "Sobrevuelo lunar",
              summary:
                "Un sobrevuelo ocurre cuando la nave pasa cerca de un cuerpo celeste y sigue de largo en lugar de quedarse orbitando o aterrizar.",
              whyItMatters:
                "Orion no se queda en la Luna en esta misión; usa ese paso para curvar su trayectoria y regresar.",
            },
          ],
        },
        {
          title: "Cohete y nave",
          description: "Los vehículos y módulos que aparecen a lo largo del viaje.",
          entries: [
            {
              term: "SLS",
              summary:
                "SLS significa Space Launch System, el cohete pesado de NASA diseñado para lanzar Orion en las misiones Artemis.",
              whyItMatters:
                "Al comienzo del replay, SLS es la gran torre de lanzamiento que saca a Orion del entorno terrestre.",
            },
            {
              term: "Orion",
              summary:
                "Orion es la nave tripulada de espacio profundo de NASA, pensada para llevar astronautas más allá de la órbita baja terrestre.",
              whyItMatters:
                "Después del lanzamiento, Orion es la nave que viaja hasta la Luna, rodea su cara oculta y vuelve.",
            },
            {
              term: "Módulo de servicio",
              summary:
                "El módulo de servicio es la sección detrás de la cabina de la tripulación que aporta propulsión, energía y soporte de sistemas.",
              whyItMatters:
                "Durante casi toda la misión, el simulador muestra a Orion junto con este módulo.",
            },
            {
              term: "Módulo tripulado",
              summary:
                "El módulo tripulado es la cápsula cónica donde viajan los astronautas y la única parte que reentra en la atmósfera terrestre.",
              whyItMatters:
                "Cerca del final, la animación cambia de la nave completa a la cápsula con paracaídas porque solo esa parte regresa.",
            },
            {
              term: "Amerizaje",
              summary:
                "Amerizaje es el aterrizaje en el agua al final de una misión en cápsula.",
              whyItMatters:
                "Artemis II termina en el Pacífico, así que la última fase es una recuperación en el mar y no un aterrizaje en pista.",
            },
          ],
        },
        {
          title: "Trayectoria y física",
          description: "Los conceptos que explican por qué la nave puede rodear la Luna y volver.",
          entries: [
            {
              term: "Gravedad",
              summary:
                "La gravedad es la fuerza de atracción entre masas, y aquí las dos fuentes principales son la Tierra y la Luna.",
              whyItMatters:
                "Las tarjetas de telemetría muestran cómo cambia el reparto entre el tirón terrestre y el lunar a lo largo del viaje.",
            },
            {
              term: "Trayectoria de retorno libre",
              summary:
                "Es una ruta preparada para que la nave rodee la Luna y vuelva hacia la Tierra incluso sin una gran maniobra de regreso.",
              whyItMatters:
                "Ese es el corazón del simulador: el gran impulso de salida y la geometría del sobrevuelo hacen la mayor parte del trabajo.",
            },
            {
              term: "Inyección translunar (TLI)",
              summary:
                "La TLI es la gran maniobra que saca a la nave de la órbita terrestre y la envía por una ruta hacia la Luna.",
              whyItMatters:
                "Después de la TLI, la misión ya no trata de quedarse cerca de la Tierra, sino de encontrarse con la Luna en el lugar correcto y en el momento correcto.",
            },
            {
              term: "Esfera de influencia lunar",
              summary:
                "Es una forma práctica de hablar de la región donde la gravedad lunar empieza a moldear con más claridad la trayectoria.",
              whyItMatters:
                "En el replay, ahí es donde la curva se hace más evidente y la participación gravitatoria de la Luna sube.",
            },
            {
              term: "Cara oculta de la Luna",
              summary:
                "La cara oculta es el hemisferio que en ese momento queda orientado en dirección opuesta a la Tierra.",
              whyItMatters:
                "Cuando Orion pasa detrás de esa zona, la Luna bloquea la línea de visión y se produce un apagón temporal de comunicaciones.",
            },
            {
              term: "Flyby lunar",
              summary:
                "Un flyby lunar es el paso cercano que aprovecha la gravedad de la Luna para girar la dirección de la velocidad de la nave.",
              whyItMatters:
                "Ese giro transforma el movimiento de salida en un arco de regreso, en lugar de dejar que la nave siga alejándose.",
            },
          ],
        },
      ],
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}
