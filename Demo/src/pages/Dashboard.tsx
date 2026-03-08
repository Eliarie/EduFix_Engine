import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MessageSquare, BarChart3, Send, Plus, Search, Clock, Mic, TrendingUp, Calendar, Sparkles, FileText, CheckCircle2, AlertCircle, MessageCircle, FolderOpen, User, ChevronLeft, ChevronRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface Discussion {
  round: number;
  date: Date;
  concern: string;
  rootCause: string;
  strategies: string[];
  outcome?: string;
}

interface Session {
  id: string;
  title: string;
  category: string;
  status: 'ongoing' | 'resolved';
  discussions: Discussion[];
  createdAt: Date;
  updatedAt: Date;
  summary?: string;
  finalReflection?: string;
}

interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

interface MonthlyStats {
  month: string;
  totalSessions: number;
  resolved: number;
  ongoing: number;
  topCategories: { name: string; count: number }[];
  insights: string;
}

interface YearlyStats {
  year: number;
  totalSessions: number;
  resolved: number;
  resolveRate: number;
  totalDiscussions: number;
  avgDiscussionsPerSession: number;
  topCategories: { name: string; count: number }[];
  monthlyTrend: { month: string; count: number }[];
}

export default function Dashboard() {
  const [currentView, setCurrentView] = useState<'chat' | 'structured' | 'categories' | 'analytics'>('chat');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedCategorySessionId, setSelectedCategorySessionId] = useState<string | null>(null);
  const [categorySearchQuery, setCategorySearchQuery] = useState('');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [categoryListScrollTop, setCategoryListScrollTop] = useState(0);
  const categoryScrollAreaRef = useRef<HTMLDivElement | null>(null);
  const [sessions, setSessions] = useState<Session[]>([
    {
      id: '1',
      title: '如何帮助孩子调节输赢情绪',
      category: '情绪管理',
      status: 'ongoing',
      discussions: [
        {
          round: 1,
          date: new Date(),
          concern: '有些孩子在游戏时经常因为输了就大哭大闹，影响集体活动',
          rootCause: '幼儿的挫折承受能力较弱，缺乏情绪调节技能，可能与家庭教育中过度保护有关',
          strategies: [
            '教授简单的情绪识别和表达方法（如情绪脸谱）',
            '在游戏前设定明确的规则和期望',
            '当情绪激动时，引导深呼吸和数数',
            '表扬任何积极的情绪控制行为'
          ],
          outcome: '实施一周后，孩子在输掉游戏时仍然会哭，但持续时间缩短了'
        },
        {
          round: 2,
          date: new Date(),
          concern: '策略有一定效果但不够显著，部分孩子还是很容易情绪失控',
          rootCause: '深层原因可能是：1）在家中是独生子，缺乏与同龄人竞争的经验；2）家长可能在家中对输赢过于敏感；3）需要更多的情感支持和安全感',
          strategies: [
            '与家长沟通，了解家庭教育方式，建议在家中玩一些有输赢的简单游戏',
            '创设"安全输掉"的环境：设计一些难度递增的活动，让他逐渐体验失败',
            '使用"情绪温度计"帮助他识别情绪强度',
            '建立"冷静角"，配备感官玩具帮助他自我调节',
            '每天给予特别的一对一关注时间，增强安全感'
          ]
        }
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
      summary: '正在帮助孩子提升情绪调节能力，已进行2轮讨论和策略调整'
    },
    {
      id: '2',
      title: '帮助孩子克服入园分离焦虑',
      category: '情绪管理',
      status: 'resolved',
      discussions: [
        {
          round: 1,
          date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
          concern: '有孩子每天早上入园时都会大哭，抱着家长不放',
          rootCause: '分离焦虑，对新环境和陌生人的恐惧，与主要照顾者的依恋过强',
          strategies: [
            '建立稳定的告别仪式',
            '使用过渡性物品（如家里的玩具）',
            '逐步延长家长离开的时间',
            '分散注意力，引导参与有趣的活动'
          ],
          outcome: '两周后明显好转，哭闹时间从30分钟减少到5分钟'
        }
      ],
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
      summary: '成功帮助孩子缓解分离焦虑',
      finalReflection: '通过建立稳定的告别仪式和使用过渡性物品，孩子在两周内更快适应园所生活。关键是保持一致性和耐心。'
    },
    {
      id: '3',
      title: '提升分享意识与同伴协作',
      category: '社交技能',
      status: 'ongoing',
      discussions: [
        {
          round: 1,
          date: new Date(),
          concern: '部分孩子不愿意和同伴分享玩具，经常独占',
          rootCause: '可能处于自我中心期，还未发展出分享的概念，也可能缺乏安全感',
          strategies: [
            '通过故事和角色扮演教授分享的概念',
            '设计需要合作的游戏活动',
            '表扬分享行为，建立正面联结',
            '确保他有"专属"的物品，降低焦虑'
          ]
        }
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
      summary: '帮助孩子学习分享'
    }
  ]);

  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [inputMessage, setInputMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [showSummaryDialog, setShowSummaryDialog] = useState(false);

  const currentSession = sessions.find(s => s.id === currentSessionId);
  const sortedSessions = [...sessions].sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());

  const handleNewSession = () => {
    setChatMessages([]);
    setCurrentSessionId(null);
  };

  const handleContinueDiscussion = (sessionId: string) => {
    const session = sessions.find(s => s.id === sessionId);
    if (session) {
      setCurrentSessionId(sessionId);
      setCurrentView('chat');
      setChatMessages([{
        id: 'system-' + Date.now(),
        content: `继续讨论"${session.title}"。\n\n上次讨论的策略效果如何？是否需要调整？`,
        role: 'assistant',
        timestamp: new Date()
      }]);
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      role: 'user',
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, newMessage]);
    setInputMessage('');

    // 模拟AI响应
    setTimeout(() => {
      const isFirstRound = chatMessages.filter(m => m.role === 'user').length === 0;
      const categories = ['情绪管理', '社交技能', '学习习惯', '行为问题', '语言发展'];
      const randomCategory = categories[Math.floor(Math.random() * categories.length)];

      let aiResponse = '';
      
      if (isFirstRound) {
        aiResponse = `我来帮您深入分析这个教育问题。

**问题本质分析：**
根据您的描述，核心问题可能涉及以下几个层面：
- 幼儿的发展阶段特征
- 环境因素的影响
- 家庭教育方式的影响
- 幼儿个体差异

**具体原因分析：**
1. 认知发展水平：幼儿可能还没有发展出相应的能力
2. 情感需求：可能存在未被满足的情感需求
3. 行为习惯：可能缺乏必要的技能或经验
4. 外部环境：环境中可能存在触发因素

**策略建议：**

**短期应对策略（1-2周）：**
- 观察和记录具体情境下的行为模式
- 建立清晰的规则和期望
- 使用正面强化和具体表扬
- 提供情感支持和安全感

**中期调整方案（2-4周）：**
- 根据观察结果调整策略
- 与家长沟通，保持家园一致性
- 教授具体的技能或方法
- 创设支持性的环境

**长期发展计划（1-3个月）：**
- 培养幼儿的自我调节能力
- 建立持续的观察和反馈机制
- 关注幼儿的整体发展
- 定期评估和调整

**记录建议：**
- 请记录实施后的效果
- 注意观察幼儿的变化
- 下次可以继续讨论调整策略

这个问题已归类为"${randomCategory}"。`;
      } else {
        aiResponse = `感谢您的反馈！让我们一起分析当前情况。

**效果评估：**
听起来策略有一定效果，但还需要进一步调整。让我分析可能的原因。

**深层原因分析：**
之前可能没有充分考虑到：
- 幼儿的家庭背景和生活经历
- 个体气质特点对行为的影响
- 环境中的隐藏压力源
- 发展敏感期的特殊需求

**策略升级方案：**

**立即调整：**
- 根据新的观察调整具体做法
- 增加个性化的支持
- 加强与家长的协作

**深度干预：**
- 设计更有针对性的活动
- 提供更多的情感连接机会
- 创设渐进式的挑战

**持续观察：**
- 继续记录变化
- 注意新的行为模式
- 保持灵活调整

建议：再实施2-3周后，我们可以再次讨论效果。`;
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: aiResponse,
        role: 'assistant',
        timestamp: new Date()
      };

      setChatMessages(prev => [...prev, aiMessage]);

      // 如果是第一轮，弹出保存对话提示
      if (isFirstRound && !currentSessionId) {
        setTimeout(() => {
          if (confirm('是否保存这次讨论？保存后可以随时查看结构化摘要和继续讨论。')) {
            handleSaveSession(newMessage.content, randomCategory);
          }
        }, 1000);
      } else if (currentSessionId) {
        // 更新现有session
        handleUpdateSession();
      }
    }, 1500);
  };

  const handleSaveSession = (concern: string, category: string) => {
    const newSession: Session = {
      id: Date.now().toString(),
      title: concern.substring(0, 30) + (concern.length > 30 ? '...' : ''),
      category: category,
      status: 'ongoing',
      discussions: [{
        round: 1,
        date: new Date(),
        concern: concern,
        rootCause: '待总结',
        strategies: ['待总结'],
      }],
      createdAt: new Date(),
      updatedAt: new Date(),
      summary: concern.substring(0, 50)
    };
    setSessions(prev => [newSession, ...prev]);
    setCurrentSessionId(newSession.id);
  };

  const handleUpdateSession = () => {
    if (!currentSessionId) return;
    
    setSessions(prev => prev.map(s => {
      if (s.id === currentSessionId) {
        const lastUserMessage = chatMessages.filter(m => m.role === 'user').pop();
        return {
          ...s,
          discussions: [...s.discussions, {
            round: s.discussions.length + 1,
            date: new Date(),
            concern: lastUserMessage?.content || '继续讨论',
            rootCause: '待总结',
            strategies: ['待总结']
          }],
          updatedAt: new Date()
        };
      }
      return s;
    }));
  };

  const handleMarkResolved = (sessionId: string) => {
    const reflection = prompt('请总结这次问题解决的经验和反思：');
    if (reflection) {
      setSessions(prev => prev.map(s => 
        s.id === sessionId 
          ? { ...s, status: 'resolved' as const, finalReflection: reflection, updatedAt: new Date() }
          : s
      ));
    }
  };

  const handleVoiceInput = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => {
        setInputMessage('这是通过语音输入的测试内容...');
        setIsRecording(false);
      }, 2000);
    }
  };

  const filteredSessions = sortedSessions.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getMonthlyStats = (): MonthlyStats[] => {
    const monthsData: { [key: string]: MonthlyStats } = {};
    
    sessions.forEach(session => {
      const monthKey = session.createdAt.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long' });
      
      if (!monthsData[monthKey]) {
        monthsData[monthKey] = {
          month: monthKey,
          totalSessions: 0,
          resolved: 0,
          ongoing: 0,
          topCategories: [],
          insights: ''
        };
      }
      
      monthsData[monthKey].totalSessions++;
      if (session.status === 'resolved') {
        monthsData[monthKey].resolved++;
      } else {
        monthsData[monthKey].ongoing++;
      }
    });

    // 为每个月计算top categories
    Object.keys(monthsData).forEach(monthKey => {
      const monthSessions = sessions.filter(s => 
        s.createdAt.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long' }) === monthKey
      );

      // Top categories
      const categoryCount: { [key: string]: number } = {};
      monthSessions.forEach(s => {
        categoryCount[s.category] = (categoryCount[s.category] || 0) + 1;
      });
      monthsData[monthKey].topCategories = Object.entries(categoryCount)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 3);

      // Generate insights - 深度洞察分析
      const resolveRate = monthsData[monthKey].totalSessions > 0 
        ? Math.round((monthsData[monthKey].resolved / monthsData[monthKey].totalSessions) * 100)
        : 0;
      
      const topCategory = monthsData[monthKey].topCategories[0]?.name || '暂无';
      const ongoingCount = monthsData[monthKey].ongoing;
      const totalDiscussions = monthSessions.reduce((sum, s) => sum + s.discussions.length, 0);
      const avgDiscussions = monthSessions.length > 0 ? (totalDiscussions / monthSessions.length).toFixed(1) : 0;
      
      // 根据不同分类生成针对性建议（精简版）
      const categoryInsights: { [key: string]: { observation: string; suggestion: string } } = {
        '情绪管理': {
          observation: '您对幼儿情感发展高度关注，善于观察情绪表现并积极寻找应对策略',
          suggestion: '建议深入了解每个幼儿的情绪触发点，引入情绪温度计或情绪角等工具，教授具体的情绪调节技能'
        },
        '社交技能': {
          observation: '您重视同伴互动对成长的重要性，对群体动态有细致观察',
          suggestion: '可设计更多合作游戏，为不同社交能力的幼儿提供差异化支持，关注相对被动的幼儿'
        },
        '课堂管理': {
          observation: '您不断尝试不同策略，展现出持续优化的专业精神',
          suggestion: '建议建立清晰的规则体系和视觉提示，引入积极行为支持系统，预防往往比事后干预更有效'
        },
        '学习习惯': {
          observation: '您看重长期发展，思考深度体现在对行为背后原因的探索',
          suggestion: '从简单任务选择开始培养自主性，建立一致的作息流程，使用视觉时间表支持自我管理'
        },
        '家校沟通': {
          observation: '您理解家园一致性的重要性，沟通意识很强',
          suggestion: '定期分享具体观察和成长亮点，不只在有问题时沟通，用照片或视频让家长更直观了解进步'
        },
        '行为问题': {
          observation: '您保持专业态度，尝试理解行为背后的需求而非简单贴标签',
          suggestion: '进行ABC行为分析找出模式，理解行为功能后，教授替代性的适当行为来满足同样需求'
        },
        '语言发展': {
          observation: '您关注语言发展这一认知基础，理解其对沟通和思维的影响',
          suggestion: '创造丰富语言环境，多用开放性问题。对发展迟缓幼儿可使用图片、手势等多模态方式'
        },
        '专注力': {
          observation: '您注意到专注力对学习的影响，有前瞻性',
          suggestion: '根据发展水平设定合理时长，使用计时器和任务分解，减少环境干扰，通过游戏渐进延长专注时间'
        }
      };

      const defaultInsight = {
        observation: '您全面关注幼儿发展，善于从不同角度思考问题',
        suggestion: '建议聚焦1-2个最需突破的领域深入研究，保持记录反思习惯，对持续未解决的问题可换个角度审视'
      };

      const insight = categoryInsights[topCategory] || defaultInsight;
      
      // 根据解决率给予反馈
      let progressFeedback = '';
      if (resolveRate >= 70) {
        progressFeedback = `您的问题解决率达到了${resolveRate}%，这是非常出色的表现！说明您的策略得当，执行力强。`;
      } else if (resolveRate >= 40) {
        progressFeedback = `您的问题解决率为${resolveRate}%，有一半以上的问题还在探索中。这很正常，教育问题往往需要持续观察和调整。`;
      } else if (monthsData[monthKey].totalSessions > 0) {
        progressFeedback = `目前有${ongoingCount}个问题还在持续关注中。请不要着急，复杂的教育问题需要时间和耐心，保持记录和反思本身就是在进步。`;
      }

      // 根据讨论轮次给予反馈
      let discussionFeedback = '';
      if (parseFloat(avgDiscussions as string) >= 2) {
        discussionFeedback = `每个问题平均讨论${avgDiscussions}轮，体现出您愿意深入分析和持续改进的专业态度。`;
      } else {
        discussionFeedback = `平均每个问题讨论${avgDiscussions}轮。如果策略效果不理想，建议继续跟进讨论，深入分析原因并调整方案。`;
      }

      // 精简版洞察文字
      let insightText = `${insight.observation}。`;
      
      if (resolveRate >= 70) {
        insightText += `问题解决率达${resolveRate}%，表现出色！`;
      } else if (resolveRate >= 40) {
        insightText += `目前${ongoingCount}个问题在持续探索中，请保持耐心。`;
      } else if (monthsData[monthKey].totalSessions > 0) {
        insightText += `${ongoingCount}个问题正在持续跟进，教育需要时间。`;
      }

      insightText += `\n\n💡 建议：${insight.suggestion}`;

      monthsData[monthKey].insights = insightText.trim();
    });
    
    return Object.values(monthsData).sort((a, b) => 
      new Date(b.month).getTime() - new Date(a.month).getTime()
    );
  };

  const getYearlyStats = (): YearlyStats[] => {
    const yearsData: { [key: number]: YearlyStats } = {};
    
    sessions.forEach(session => {
      const year = session.createdAt.getFullYear();
      
      if (!yearsData[year]) {
        yearsData[year] = {
          year,
          totalSessions: 0,
          resolved: 0,
          resolveRate: 0,
          totalDiscussions: 0,
          avgDiscussionsPerSession: 0,
          topCategories: [],
          monthlyTrend: []
        };
      }
      
      yearsData[year].totalSessions++;
      yearsData[year].totalDiscussions += session.discussions.length;
      if (session.status === 'resolved') {
        yearsData[year].resolved++;
      }
    });

    // Calculate additional stats for each year
    Object.keys(yearsData).forEach(yearKey => {
      const year = parseInt(yearKey);
      const yearSessions = sessions.filter(s => s.createdAt.getFullYear() === year);
      
      yearsData[year].resolveRate = Math.round(
        (yearsData[year].resolved / yearsData[year].totalSessions) * 100
      );
      
      yearsData[year].avgDiscussionsPerSession = Math.round(
        (yearsData[year].totalDiscussions / yearsData[year].totalSessions) * 10
      ) / 10;

      // Top categories for the year
      const categoryCount: { [key: string]: number } = {};
      yearSessions.forEach(s => {
        categoryCount[s.category] = (categoryCount[s.category] || 0) + 1;
      });
      yearsData[year].topCategories = Object.entries(categoryCount)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

      // Monthly trend for the year
      const monthlyCount: { [key: string]: number } = {};
      for (let m = 0; m < 12; m++) {
        const monthKey = `${year}-${String(m + 1).padStart(2, '0')}`;
        monthlyCount[monthKey] = 0;
      }
      yearSessions.forEach(s => {
        const monthKey = `${year}-${String(s.createdAt.getMonth() + 1).padStart(2, '0')}`;
        monthlyCount[monthKey]++;
      });
      yearsData[year].monthlyTrend = Object.entries(monthlyCount)
        .map(([month, count]) => ({ month, count }));
    });

    return Object.values(yearsData).sort((a, b) => b.year - a.year);
  };

  const getAllTimeStats = () => {
    const totalSessions = sessions.length;
    const resolvedSessions = sessions.filter(s => s.status === 'resolved').length;
    const resolveRate = totalSessions > 0 ? Math.round((resolvedSessions / totalSessions) * 100) : 0;
    const totalDiscussions = sessions.reduce((acc, s) => acc + s.discussions.length, 0);
    const avgDiscussions = totalSessions > 0 ? Math.round((totalDiscussions / totalSessions) * 10) / 10 : 0;

    // Most common category
    const categoryCount: { [key: string]: number } = {};
    sessions.forEach(s => {
      categoryCount[s.category] = (categoryCount[s.category] || 0) + 1;
    });
    const topCategory = Object.entries(categoryCount)
      .sort((a, b) => b[1] - a[1])[0];

    return {
      totalSessions,
      resolvedSessions,
      resolveRate,
      totalDiscussions,
      avgDiscussions,
      topCategory: topCategory ? { name: topCategory[0], count: topCategory[1] } : null,
      allCategories: Object.entries(categoryCount)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
    };
  };

  const getCategoryStats = () => {
    const categoryCount: { [key: string]: number } = {};
    sessions.forEach(session => {
      categoryCount[session.category] = (categoryCount[session.category] || 0) + 1;
    });
    return Object.entries(categoryCount).map(([name, count]) => ({ name, count }));
  };

  const getCategoryViewport = () => {
    return categoryScrollAreaRef.current?.querySelector('[data-radix-scroll-area-viewport]') as HTMLElement | null;
  };

  const openCategorySessionDetail = (sessionId: string) => {
    const viewport = getCategoryViewport();
    setCategoryListScrollTop(viewport?.scrollTop || 0);
    setSelectedCategorySessionId(sessionId);
  };

  useEffect(() => {
    if (currentView === 'categories' && selectedCategory && !selectedCategorySessionId) {
      const viewport = getCategoryViewport();
      if (viewport) {
        viewport.scrollTop = categoryListScrollTop;
      }
    }
  }, [currentView, selectedCategory, selectedCategorySessionId, categoryListScrollTop]);

  return (
    <div className="flex h-screen bg-background">
      {/* 侧边栏 */}
      {!isSidebarCollapsed ? (
        <div className="w-80 border-r bg-card flex flex-col">
          <div className="p-4 border-b">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-xl font-bold whitespace-nowrap ml-3">
                <span className="text-black">育问引擎</span>
              </h1>
              <div className="flex items-center gap-1">
                <Button size="icon" variant="ghost" onClick={handleNewSession}>
                  <Plus className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="ghost" onClick={() => setIsSidebarCollapsed(true)}>
                  <ChevronLeft className="h-5 w-5" />
                </Button>
              </div>
            </div>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="搜索问题..." 
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Tabs value={currentView} onValueChange={(v) => setCurrentView(v as 'chat' | 'structured' | 'categories' | 'analytics')} className="w-full">
              <TabsList className="grid w-full grid-cols-2 h-auto">
                <TabsTrigger value="chat" className="text-xs py-2">
                  <MessageSquare className="h-3 w-3 mr-1" />
                  对话
                </TabsTrigger>
                <TabsTrigger value="structured" className="text-xs py-2">
                  <FileText className="h-3 w-3 mr-1" />
                  记录
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-4 space-y-2">
              {filteredSessions.map((session) => (
                <Card 
                  key={session.id}
                  className={`cursor-pointer transition-colors hover:bg-accent ${
                    currentSessionId === session.id ? 'bg-accent border-primary' : ''
                  }`}
                  onClick={() => {
                    setCurrentSessionId(session.id);
                    if (currentView === 'chat') {
                      handleContinueDiscussion(session.id);
                    } else {
                      setCurrentView('structured');
                    }
                  }}
                >
                  <CardHeader className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <CardTitle className="text-sm truncate">{session.title}</CardTitle>
                      </div>
                      <div className="flex flex-col gap-1 items-end">
                        <Badge variant={session.status === 'resolved' ? 'default' : 'secondary'} className={`text-xs ${session.status === 'resolved' ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-950 dark:text-orange-300 dark:border-orange-800'}`}>
                          {session.status === 'resolved' ? '✓ 已解决' : '◷ 进行中'}
                        </Badge>
                        <Badge variant="outline" className="text-xs bg-gray-800 text-white border-gray-800 dark:bg-gray-200 dark:text-gray-900 dark:border-gray-200">
                          {session.category}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground mt-2">
                      <div className="flex items-center">
                        <MessageCircle className="h-3 w-3 mr-1" />
                        {session.discussions.length} 轮
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {session.updatedAt.toLocaleDateString('zh-CN')}
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </ScrollArea>

          {/* 底部：分类 & 数据 + 账号 */}
          <div className="border-t">
            <Tabs value={currentView} onValueChange={(v) => setCurrentView(v as 'chat' | 'structured' | 'categories' | 'analytics')} className="w-full">
              <TabsList className="grid w-full grid-cols-2 h-auto rounded-none border-b">
                <TabsTrigger value="categories" className="text-xs py-2">
                  <FolderOpen className="h-3 w-3 mr-1" />
                  分类
                </TabsTrigger>
                <TabsTrigger value="analytics" className="text-xs py-2">
                  <BarChart3 className="h-3 w-3 mr-1" />
                  数据
                </TabsTrigger>
              </TabsList>
            </Tabs>
            <div className="p-3">
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-accent transition-colors text-sm">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-medium text-foreground">我的账号</p>
                  <p className="text-xs text-muted-foreground">设置与偏好</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-16 border-r bg-card flex flex-col items-center py-3 gap-2">
          <Button size="icon" variant="ghost" onClick={() => setIsSidebarCollapsed(false)}>
            <ChevronRight className="h-5 w-5" />
          </Button>
          <Separator className="w-10" />
          <Button size="icon" variant={currentView === 'chat' ? 'default' : 'ghost'} onClick={() => setCurrentView('chat')}>
            <MessageSquare className="h-4 w-4" />
          </Button>
          <Button size="icon" variant={currentView === 'structured' ? 'default' : 'ghost'} onClick={() => setCurrentView('structured')}>
            <FileText className="h-4 w-4" />
          </Button>
          <Button size="icon" variant={currentView === 'categories' ? 'default' : 'ghost'} onClick={() => setCurrentView('categories')}>
            <FolderOpen className="h-4 w-4" />
          </Button>
          <Button size="icon" variant={currentView === 'analytics' ? 'default' : 'ghost'} onClick={() => setCurrentView('analytics')}>
            <BarChart3 className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="ghost" onClick={handleNewSession}>
            <Plus className="h-4 w-4" />
          </Button>
          <div className="mt-auto pt-2">
            <Button size="icon" variant="ghost">
              <User className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* 主内容区 */}
      <div className="flex-1 flex flex-col">
        {currentView === 'chat' ? (
          <>
            {/* 对话界面 */}
            {chatMessages.length > 0 || currentSession ? (
              <>
                <ScrollArea className="flex-1 p-6">
                  <div className="max-w-4xl mx-auto space-y-6">
                    {chatMessages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <Card className={`max-w-[80%] ${
                          message.role === 'user' 
                            ? 'bg-primary text-primary-foreground' 
                            : 'bg-card'
                        }`}>
                          <CardContent className="p-4">
                            <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                            <p className={`text-xs mt-2 ${
                              message.role === 'user' 
                                ? 'text-primary-foreground/70' 
                                : 'text-muted-foreground'
                            }`}>
                              {message.timestamp.toLocaleTimeString('zh-CN')}
                            </p>
                          </CardContent>
                        </Card>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center p-6">
                <div className="max-w-3xl w-full text-center">
                  <div className="mb-8">
                    <Sparkles className="h-16 w-16 mx-auto mb-4 text-primary" />
                    <h2 className="text-3xl font-bold mb-2 whitespace-nowrap text-black">育问引擎</h2>
                    <p className="text-muted-foreground">
                      描述您遇到的教育问题，我会帮您分析本质原因并提供策略建议
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    <Card className="cursor-pointer hover:bg-accent transition-colors text-left" onClick={() => setInputMessage('游戏中输赢引发哭闹，应该如何干预？')}>
                      <CardHeader className="p-4">
                        <CardTitle className="text-sm">情绪调节</CardTitle>
                        <CardDescription className="text-xs">孩子输了就哭闹怎么办？</CardDescription>
                      </CardHeader>
                    </Card>
                    <Card className="cursor-pointer hover:bg-accent transition-colors text-left" onClick={() => setInputMessage('入园分离焦虑反复出现，如何逐步缓解？')}>
                      <CardHeader className="p-4">
                        <CardTitle className="text-sm">分离焦虑</CardTitle>
                        <CardDescription className="text-xs">入园分离焦虑如何应对？</CardDescription>
                      </CardHeader>
                    </Card>
                    <Card className="cursor-pointer hover:bg-accent transition-colors text-left" onClick={() => setInputMessage('孩子不愿意分享玩具，该怎么引导？')}>
                      <CardHeader className="p-4">
                        <CardTitle className="text-sm">社交技能</CardTitle>
                        <CardDescription className="text-xs">如何培养分享意识？</CardDescription>
                      </CardHeader>
                    </Card>
                    <Card className="cursor-pointer hover:bg-accent transition-colors text-left" onClick={() => setInputMessage('课堂中注意力不集中，如何改善？')}>
                      <CardHeader className="p-4">
                        <CardTitle className="text-sm">专注力</CardTitle>
                        <CardDescription className="text-xs">提升专注力的方法</CardDescription>
                      </CardHeader>
                    </Card>
                  </div>
                </div>
              </div>
            )}

            {/* 输入区域 */}
            <div className="p-4 border-t bg-card">
              <div className="max-w-4xl mx-auto">
                <div className="flex gap-2 items-end">
                  <Textarea
                    placeholder="描述您遇到的教育问题，或反馈上次策略的效果..."
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    className="min-h-[60px] max-h-[200px] resize-none"
                  />
                  <Button 
                    size="icon"
                    variant="outline"
                    className={`h-[60px] ${isRecording ? 'bg-red-500 text-white' : ''}`}
                    onClick={handleVoiceInput}
                  >
                    <Mic className="h-5 w-5" />
                  </Button>
                  <Button 
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim()}
                    size="icon"
                    className="h-[60px]"
                  >
                    <Send className="h-5 w-5" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  按 Enter 发送，Shift + Enter 换行 | 点击麦克风进行语音输入
                </p>
              </div>
            </div>
          </>
        ) : currentView === 'structured' ? (
          /* 结构化记录视图 */
          <ScrollArea ref={categoryScrollAreaRef} className="flex-1 p-6">
            <div className="max-w-4xl mx-auto space-y-6">
              {currentSession ? (
                <>
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">{currentSession.title}</h2>
                      <div className="flex items-center gap-2">
                        <Badge variant={currentSession.status === 'resolved' ? 'default' : 'secondary'} className={currentSession.status === 'resolved' ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-950 dark:text-orange-300 dark:border-orange-800'}>
                          {currentSession.status === 'resolved' ? '✓ 已解决' : '◷ 进行中'}
                        </Badge>
                        <Badge variant="outline">{currentSession.category}</Badge>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {currentSession.status === 'ongoing' && (
                        <>
                          <Button variant="outline" onClick={() => handleContinueDiscussion(currentSession.id)}>
                            继续讨论
                          </Button>
                          <Button onClick={() => handleMarkResolved(currentSession.id)}>
                            标记为已解决
                          </Button>
                        </>
                      )}
                    </div>
                  </div>

                  <Separator />

                  {/* 讨论历程 */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold">问题解决历程</h3>
                    
                    {currentSession.discussions.map((discussion, index) => (
                      <Card key={index} className="relative">
                        <div className="absolute -left-3 top-6 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                          {discussion.round}
                        </div>
                        <CardHeader className="pl-8">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-base">第 {discussion.round} 轮讨论</CardTitle>
                            <span className="text-xs text-muted-foreground">
                              {discussion.date.toLocaleDateString('zh-CN')}
                            </span>
                          </div>
                        </CardHeader>
                        <CardContent className="pl-8 space-y-4">
                          <div>
                            <h4 className="font-semibold text-sm mb-2 flex items-center">
                              <AlertCircle className="h-4 w-4 mr-2 text-orange-500" />
                              当时的疑惑
                            </h4>
                            <p className="text-sm text-muted-foreground bg-accent/50 p-3 rounded-md">
                              {discussion.concern}
                            </p>
                          </div>

                          <div>
                            <h4 className="font-semibold text-sm mb-2">问题本质分析</h4>
                            <p className="text-sm text-muted-foreground bg-accent/50 p-3 rounded-md">
                              {discussion.rootCause}
                            </p>
                          </div>

                          <div>
                            <h4 className="font-semibold text-sm mb-2">应对策略</h4>
                            <ul className="space-y-2">
                              {discussion.strategies.map((strategy, i) => (
                                <li key={i} className="text-sm text-muted-foreground flex items-start">
                                  <span className="inline-block w-5 h-5 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center mr-2 mt-0.5 shrink-0">
                                    {i + 1}
                                  </span>
                                  <span>{strategy}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {discussion.outcome && (
                            <div>
                              <h4 className="font-semibold text-sm mb-2 flex items-center">
                                <TrendingUp className="h-4 w-4 mr-2 text-green-500" />
                                实施效果
                              </h4>
                              <p className="text-sm text-muted-foreground bg-green-50 dark:bg-green-950 p-3 rounded-md border border-green-200 dark:border-green-800">
                                {discussion.outcome}
                              </p>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* 最终反思 */}
                  {currentSession.finalReflection && (
                    <>
                      <Separator />
                      <Card className="border-green-200 dark:border-green-800">
                        <CardHeader>
                          <CardTitle className="flex items-center text-green-700 dark:text-green-400">
                            <CheckCircle2 className="h-5 w-5 mr-2" />
                            问题解决总结
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                            {currentSession.finalReflection}
                          </p>
                        </CardContent>
                      </Card>
                    </>
                  )}
                </>
              ) : (
                <div className="text-center py-12">
                  <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold mb-2">选择一个问题</h3>
                  <p className="text-muted-foreground">从左侧列表中选择一个问题查看详细记录</p>
                </div>
              )}
            </div>
          </ScrollArea>
        ) : currentView === 'categories' ? (
          /* 分类视图 */
          <ScrollArea className="flex-1 p-6">
            <div className="max-w-6xl mx-auto space-y-6">

              {/* 未选中分类时：显示分类卡片列表 */}
              {!selectedCategory ? (
                <>
                  <div>
                    <h2 className="text-2xl font-bold mb-2">问题分类</h2>
                    <p className="text-muted-foreground">先按分类快速定位，再进入查看具体问题</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {getCategoryStats().map((category) => {
                      const categorySessions = sessions.filter(s => s.category === category.name);
                      const resolvedCount = categorySessions.filter(s => s.status === 'resolved').length;
                      const ongoingCount = categorySessions.filter(s => s.status === 'ongoing').length;
                      
                      const categoryIcons: { [key: string]: string } = {
                        '情绪管理': '😊',
                        '社交技能': '🤝',
                        '课堂管理': '📋',
                        '学习习惯': '📚',
                        '家校沟通': '💬',
                        '行为问题': '⚠️',
                        '语言发展': '🗣️',
                        '专注力': '🎯'
                      };

                      return (
                        <Card 
                          key={category.name} 
                          className="hover:shadow-lg transition-all cursor-pointer group"
                          onClick={() => {
                            setSelectedCategory(category.name);
                            setSelectedCategorySessionId(null);
                            setCategorySearchQuery('');
                            setCategoryListScrollTop(0);
                          }}
                        >
                          <CardHeader>
                            <div className="flex items-start justify-between">
                              <div className="flex items-center gap-3">
                                <div className="text-4xl">{categoryIcons[category.name] || '📁'}</div>
                                <div>
                                  <CardTitle className="group-hover:text-primary transition-colors">
                                    {category.name}
                                  </CardTitle>
                                  <CardDescription className="mt-1">共 {category.count} 个问题</CardDescription>
                                </div>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-green-600">已解决 {resolvedCount}</span>
                              <span className="text-orange-600">进行中 {ongoingCount}</span>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </>
              ) : (
                /* 选中分类后：先简洁列表，点选后查看详情 */
                (() => {
                  const categorySessions = sessions
                    .filter(s => s.category === selectedCategory)
                    .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
                  const quickFilteredSessions = categorySessions.filter((session) => {
                    const q = categorySearchQuery.trim().toLowerCase();
                    if (!q) return true;
                    return session.title.toLowerCase().includes(q);
                  });
                  const selectedCategorySession = categorySessions.find(s => s.id === selectedCategorySessionId) || null;
                  const resolvedCount = categorySessions.filter(s => s.status === 'resolved').length;
                  const ongoingCount = categorySessions.filter(s => s.status === 'ongoing').length;

                  const categoryIcons: { [key: string]: string } = {
                    '情绪管理': '😊', '社交技能': '🤝', '课堂管理': '📋',
                    '学习习惯': '📚', '家校沟通': '💬', '行为问题': '⚠️',
                    '语言发展': '🗣️', '专注力': '🎯'
                  };

                  return (
                    <>
                      {/* 顶部导航 + 统计 */}
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <button
                          className="hover:text-foreground transition-colors"
                          onClick={() => setSelectedCategory(null)}
                        >
                          问题分类
                        </button>
                        <span>/</span>
                        <span className="text-foreground font-medium">{selectedCategory}</span>
                      </div>

                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="text-4xl">{categoryIcons[selectedCategory] || '📁'}</div>
                          <div>
                            <h2 className="text-2xl font-bold">{selectedCategory}</h2>
                            <p className="text-muted-foreground text-sm mt-1">
                              共 {categorySessions.length} 个问题 · 
                              <span className="text-green-600 ml-1">✓ 已解决 {resolvedCount}</span> · 
                              <span className="text-orange-600 ml-1">◷ 进行中 {ongoingCount}</span>
                            </p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => setSelectedCategory(null)}>
                          ← 返回分类
                        </Button>
                      </div>

                      <div className="relative max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="在该分类中快速查找问题..."
                          className="pl-9"
                          value={categorySearchQuery}
                          onChange={(e) => setCategorySearchQuery(e.target.value)}
                        />
                      </div>

                      <Separator />

                      {!selectedCategorySession ? (
                        <div className="space-y-3">
                          {quickFilteredSessions.map((session) => (
                            <Card
                              key={session.id}
                              className="cursor-pointer transition-colors hover:bg-accent/30"
                              onClick={() => openCategorySessionDetail(session.id)}
                            >
                              <CardContent className="p-4">
                                <div className="flex items-center justify-between gap-3">
                                  <div className="min-w-0">
                                    <p className="font-medium truncate">{session.title}</p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                      {session.discussions.length} 轮 · 更新于 {session.updatedAt.toLocaleDateString('zh-CN')}
                                    </p>
                                  </div>
                                  <Badge className={`text-xs shrink-0 ${session.status === 'resolved' ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-950 dark:text-orange-300 dark:border-orange-800'}`}>
                                    {session.status === 'resolved' ? '✓ 已解决' : '◷ 进行中'}
                                  </Badge>
                                </div>
                              </CardContent>
                            </Card>
                          ))}

                          {quickFilteredSessions.length === 0 && (
                            <div className="text-center py-10 text-muted-foreground text-sm">
                              当前分类下未找到匹配的问题
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="text-sm text-muted-foreground">
                              {selectedCategory} / <span className="text-foreground font-medium">{selectedCategorySession.title}</span>
                            </div>
                            <Button variant="outline" size="sm" onClick={() => setSelectedCategorySessionId(null)}>
                              ← 返回问题列表
                            </Button>
                          </div>

                          <Card className="overflow-hidden">
                            <CardHeader className={`border-b ${selectedCategorySession.status === 'resolved' ? 'bg-green-50/50 dark:bg-green-950/20' : 'bg-orange-50/50 dark:bg-orange-950/20'}`}>
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <CardTitle className="text-lg">{selectedCategorySession.title}</CardTitle>
                                    <Badge className={`text-xs ${selectedCategorySession.status === 'resolved' ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-950 dark:text-orange-300 dark:border-orange-800'}`}>
                                      {selectedCategorySession.status === 'resolved' ? '✓ 已解决' : '◷ 进行中'}
                                    </Badge>
                                  </div>
                                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <span>{selectedCategorySession.discussions.length} 轮讨论</span>
                                    <span>更新于 {selectedCategorySession.updatedAt.toLocaleDateString('zh-CN')}</span>
                                  </div>
                                </div>
                                {selectedCategorySession.status === 'ongoing' && (
                                  <Button size="sm" variant="outline" onClick={() => handleContinueDiscussion(selectedCategorySession.id)}>
                                    继续讨论
                                  </Button>
                                )}
                              </div>
                            </CardHeader>
                            <CardContent className="pt-6 space-y-5">
                              {selectedCategorySession.discussions.map((discussion, index) => (
                                <div key={index} className="rounded-lg border p-4 space-y-3">
                                  <div className="flex items-center justify-between">
                                    <h4 className="font-semibold text-sm">第 {discussion.round} 轮讨论</h4>
                                    <span className="text-xs text-muted-foreground">{discussion.date.toLocaleDateString('zh-CN')}</span>
                                  </div>
                                  <div>
                                    <p className="text-xs font-semibold mb-1 text-orange-600">当时的疑惑</p>
                                    <p className="text-sm text-muted-foreground">{discussion.concern}</p>
                                  </div>
                                  <div>
                                    <p className="text-xs font-semibold mb-1 text-blue-600">问题本质分析</p>
                                    <p className="text-sm text-muted-foreground">{discussion.rootCause}</p>
                                  </div>
                                  <div>
                                    <p className="text-xs font-semibold mb-1 text-purple-600">应对策略</p>
                                    <ul className="space-y-1">
                                      {discussion.strategies.map((strategy, i) => (
                                        <li key={i} className="text-sm text-muted-foreground">• {strategy}</li>
                                      ))}
                                    </ul>
                                  </div>
                                  {discussion.outcome && (
                                    <div>
                                      <p className="text-xs font-semibold mb-1 text-green-600">实施效果</p>
                                      <p className="text-sm text-green-700 dark:text-green-300">{discussion.outcome}</p>
                                    </div>
                                  )}
                                </div>
                              ))}

                              {selectedCategorySession.finalReflection && (
                                <div className="rounded-lg border-2 border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-950/30 p-4">
                                  <h5 className="font-semibold text-sm text-green-700 dark:text-green-400 mb-2">问题解决总结</h5>
                                  <p className="text-sm text-green-800 dark:text-green-300 whitespace-pre-wrap">
                                    {selectedCategorySession.finalReflection}
                                  </p>
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        </div>
                      )}
                    </>
                  );
                })()
              )}
            </div>
          </ScrollArea>
        ) : (
          /* 数据分析面板 */
          <ScrollArea className="flex-1 p-6">
            <div className="max-w-6xl mx-auto space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">数据回顾与洞察</h2>
                <p className="text-muted-foreground">深入分析您的教学反思历程</p>
              </div>

              {/* 整体统计 */}
              <div>
                <h3 className="text-lg font-semibold mb-4">整体概览</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm font-medium">总记录数</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold">{getAllTimeStats().totalSessions}</div>
                      <p className="text-xs text-muted-foreground mt-1">个教育问题</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm font-medium">解决率</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-green-600">
                        {getAllTimeStats().resolveRate}%
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {getAllTimeStats().resolvedSessions}/{getAllTimeStats().totalSessions} 已解决
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm font-medium">平均讨论</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-blue-600">
                        {getAllTimeStats().avgDiscussions}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">轮/问题</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm font-medium">总讨论次数</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold">
                        {getAllTimeStats().totalDiscussions}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">次深度对话</p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* 本月洞察 */}
              {getMonthlyStats().length > 0 && (
                <Card className="border-primary/20">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center">
                          <Calendar className="h-5 w-5 mr-2 text-primary" />
                          本月洞察 · {getMonthlyStats()[0].month}
                        </CardTitle>
                      </div>
                      <Badge variant="outline" className="text-lg px-4 py-2">
                        {getMonthlyStats()[0].totalSessions} 个问题
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 gap-6">
                      {/* 本月主要探讨的问题 */}
                      <div>
                        <h4 className="font-semibold text-sm mb-3 flex items-center">
                          <MessageSquare className="h-4 w-4 mr-2 text-primary" />
                          主要探讨的问题类型
                        </h4>
                        <div className="space-y-3">
                          {getMonthlyStats()[0].topCategories.map((cat, index) => (
                            <div key={cat.name} className="space-y-2">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                                    {index + 1}
                                  </span>
                                  <span className="font-medium">{cat.name}</span>
                                </div>
                                <span className="text-sm text-muted-foreground">{cat.count} 个</span>
                              </div>
                              <div className="h-2 bg-accent rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-primary rounded-full transition-all"
                                  style={{ width: `${(cat.count / getMonthlyStats()[0].totalSessions) * 100}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* 本月洞察文字 */}
                    <div className="p-5 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 border-2 border-blue-200 dark:border-blue-800">
                      <div className="flex items-start gap-3">
                        <div className="shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <AlertCircle className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm leading-relaxed whitespace-pre-line">
                            {getMonthlyStats()[0].insights.split('\n\n').map((paragraph, index) => {
                              if (paragraph.startsWith('💡')) {
                                return (
                                  <span key={index} className="block mt-3 p-3 bg-amber-100/80 dark:bg-amber-900/20 rounded-lg border-l-4 border-amber-500">
                                    <span className="font-semibold text-amber-900 dark:text-amber-100">{paragraph}</span>
                                  </span>
                                );
                              }
                              return (
                                <span key={index} className="block text-muted-foreground">
                                  {paragraph.split('。').map((sentence, i) => {
                                    if (sentence.includes('解决率') || sentence.includes('表现出色') || sentence.includes('值得肯定')) {
                                      return <span key={i} className="font-medium text-foreground">{sentence}。</span>;
                                    }
                                    return <span key={i}>{sentence}{i < paragraph.split('。').length - 1 ? '。' : ''}</span>;
                                  })}
                                </span>
                              );
                            })}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* 本月结果 */}
                    <div>
                      <h4 className="font-semibold text-sm mb-3 flex items-center">
                        <CheckCircle2 className="h-4 w-4 mr-2 text-green-500" />
                        本月成果
                      </h4>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center p-4 rounded-lg bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800">
                          <div className="text-2xl font-bold text-green-700 dark:text-green-400">
                            {getMonthlyStats()[0].resolved}
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">已解决</p>
                        </div>
                        <div className="text-center p-4 rounded-lg bg-orange-50 dark:bg-orange-950 border border-orange-200 dark:border-orange-800">
                          <div className="text-2xl font-bold text-orange-700 dark:text-orange-400">
                            {getMonthlyStats()[0].ongoing}
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">进行中</p>
                        </div>
                        <div className="text-center p-4 rounded-lg bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800">
                          <div className="text-2xl font-bold text-blue-700 dark:text-blue-400">
                            {getMonthlyStats()[0].totalSessions > 0 
                              ? Math.round((getMonthlyStats()[0].resolved / getMonthlyStats()[0].totalSessions) * 100)
                              : 0}%
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">解决率</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* 近期月度趋势 */}
              <Card>
                <CardHeader>
                  <CardTitle>近半年趋势</CardTitle>
                  <CardDescription>了解您的教学反思节奏</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {getMonthlyStats().slice(0, 6).map((stat) => (
                      <div key={stat.month} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{stat.month}</span>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="text-green-600">✓ {stat.resolved}</span>
                            <span className="text-orange-600">◷ {stat.ongoing}</span>
                            <span>总计 {stat.totalSessions}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <div className="flex-1 h-2 bg-accent rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-green-500 rounded-full"
                              style={{ width: `${(stat.resolved / stat.totalSessions) * 100}%` }}
                            />
                          </div>
                          <div className="flex-1 h-2 bg-accent rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-orange-500 rounded-full"
                              style={{ width: `${(stat.ongoing / stat.totalSessions) * 100}%` }}
                            />
                          </div>
                        </div>
                        {stat.topCategories.length > 0 && (
                          <p className="text-xs text-muted-foreground">
                            主要关注：{stat.topCategories.map(c => c.name).join('、')}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 年度回顾 */}
              {getYearlyStats().map((yearStat) => {
                // 生成年度洞察
                const yearInsight = yearStat.resolveRate >= 70 
                  ? `这一年您的执行力很强，解决了大部分问题`
                  : yearStat.resolveRate >= 50
                  ? `这一年您稳步推进，有一半以上的问题得到解决`
                  : `这一年您探索了很多问题，可以更多地跟进和调整策略`;

                const discussionInsight = yearStat.avgDiscussionsPerSession >= 2
                  ? `您习惯深入分析问题`
                  : `可以尝试对问题进行更深入的持续讨论`;

                return (
                  <Card key={yearStat.year} className="border-2">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-xl flex items-center gap-2">
                            {yearStat.year} 年度回顾
                            <Badge variant="outline" className="text-xs font-normal">
                              {yearStat.totalSessions} 个问题
                            </Badge>
                          </CardTitle>
                          <div className="mt-3 space-y-1">
                            <p className="text-sm">
                              <span className="font-medium text-foreground">✓ {yearInsight}</span>
                              <span className="text-muted-foreground">，{discussionInsight}</span>
                            </p>
                            {yearStat.topCategories[0] && (
                              <p className="text-sm text-muted-foreground">
                                最关注 <span className="font-medium text-primary">{yearStat.topCategories[0].name}</span>
                                ，占比 {Math.round((yearStat.topCategories[0].count / yearStat.totalSessions) * 100)}%
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="text-6xl font-bold text-primary/20">
                          {yearStat.year}
                        </div>
                      </div>
                    </CardHeader>
                  <CardContent className="space-y-6">
                    {/* 年度关键指标 */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-4 rounded-lg bg-accent">
                        <div className="text-2xl font-bold">{yearStat.totalSessions}</div>
                        <p className="text-xs text-muted-foreground mt-1">总问题数</p>
                      </div>
                      <div className="text-center p-4 rounded-lg bg-green-50 dark:bg-green-950">
                        <div className="text-2xl font-bold text-green-600">{yearStat.resolveRate}%</div>
                        <p className="text-xs text-muted-foreground mt-1">解决率</p>
                      </div>
                      <div className="text-center p-4 rounded-lg bg-blue-50 dark:bg-blue-950">
                        <div className="text-2xl font-bold text-blue-600">{yearStat.avgDiscussionsPerSession}</div>
                        <p className="text-xs text-muted-foreground mt-1">平均讨论轮次</p>
                      </div>
                      <div className="text-center p-4 rounded-lg bg-purple-50 dark:bg-purple-950">
                        <div className="text-2xl font-bold text-purple-600">{yearStat.totalDiscussions}</div>
                        <p className="text-xs text-muted-foreground mt-1">总讨论次数</p>
                      </div>
                    </div>

                    {/* 年度问题分类 */}
                    <div>
                      <h4 className="font-semibold mb-3">年度关注领域</h4>
                      <div className="space-y-3">
                        {yearStat.topCategories.map((cat) => (
                          <div key={cat.name} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="font-medium">{cat.name}</span>
                              <span className="text-sm text-muted-foreground">
                                {cat.count} 个 ({Math.round((cat.count / yearStat.totalSessions) * 100)}%)
                              </span>
                            </div>
                            <div className="h-2 bg-accent rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full transition-all"
                                style={{ width: `${(cat.count / yearStat.totalSessions) * 100}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 月度分布 */}
                    <div>
                      <h4 className="font-semibold mb-3">全年分布</h4>
                      <div className="flex items-end justify-between gap-1 h-32">
                        {yearStat.monthlyTrend.map((month) => {
                          const maxCount = Math.max(...yearStat.monthlyTrend.map(m => m.count));
                          const height = maxCount > 0 ? (month.count / maxCount) * 100 : 0;
                          return (
                            <div key={month.month} className="flex-1 flex flex-col items-center gap-1">
                              <div 
                                className="w-full bg-primary rounded-t transition-all hover:bg-primary/80 relative group"
                                style={{ height: `${height}%`, minHeight: month.count > 0 ? '8px' : '0' }}
                              >
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-popover border rounded px-2 py-1 text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                                  {month.count} 个
                                </div>
                              </div>
                              <span className="text-xs text-muted-foreground">
                                {month.month.split('-')[1]}月
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
              })}

              {/* 全部数据分析 */}
              <Card className="border-2 border-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Sparkles className="h-5 w-5 mr-2 text-primary" />
                    全部数据洞察
                  </CardTitle>
                  <CardDescription>从整体视角看您的教学成长</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* 整体问题分类 */}
                  <div>
                    <h4 className="font-semibold mb-3">整体问题分布</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {getAllTimeStats().allCategories.map((cat) => (
                        <div key={cat.name} className="p-4 rounded-lg border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">{cat.name}</span>
                            <Badge variant="secondary">{cat.count}</Badge>
                          </div>
                          <div className="h-2 bg-accent rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-primary rounded-full"
                              style={{ width: `${(cat.count / getAllTimeStats().totalSessions) * 100}%` }}
                            />
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            占比 {Math.round((cat.count / getAllTimeStats().totalSessions) * 100)}%
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 成长洞察 */}
                  <div className="p-6 rounded-lg bg-gradient-to-br from-primary/10 to-purple-500/10 border-2 border-primary/20">
                    <h4 className="font-semibold text-lg mb-4 flex items-center">
                      <Sparkles className="h-5 w-5 mr-2 text-primary" />
                      关于您的教学风格
                    </h4>
                    <div className="space-y-4">
                      {/* 核心数据洞察 */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 rounded-lg bg-background/50">
                          <p className="text-xs text-muted-foreground mb-1">解决率</p>
                          <p className="text-2xl font-bold text-foreground">{getAllTimeStats().resolveRate}%</p>
                          <p className="text-xs mt-1">
                            {getAllTimeStats().resolveRate >= 70 ? (
                              <span className="text-green-600 font-medium">✓ 执行力很强</span>
                            ) : getAllTimeStats().resolveRate >= 50 ? (
                              <span className="text-blue-600 font-medium">→ 稳步推进中</span>
                            ) : (
                              <span className="text-orange-600 font-medium">⚡ 需要更多跟进</span>
                            )}
                          </p>
                        </div>
                        <div className="p-3 rounded-lg bg-background/50">
                          <p className="text-xs text-muted-foreground mb-1">平均讨论</p>
                          <p className="text-2xl font-bold text-foreground">{getAllTimeStats().avgDiscussions} 轮</p>
                          <p className="text-xs mt-1">
                            {getAllTimeStats().avgDiscussions >= 2 ? (
                              <span className="text-green-600 font-medium">✓ 深度思考型</span>
                            ) : (
                              <span className="text-orange-600 font-medium">→ 可以更深入</span>
                            )}
                          </p>
                        </div>
                      </div>

                      {/* 个性化洞察 */}
                      <div className="space-y-3 pt-2 border-t">
                        {getAllTimeStats().topCategory && (
                          <div className="flex items-start gap-2">
                            <span className="text-primary font-bold text-lg shrink-0">①</span>
                            <p className="text-sm">
                              您在 <span className="font-bold text-primary">{getAllTimeStats().topCategory!.name}</span> 上投入最多
                              <span className="text-muted-foreground">（{getAllTimeStats().topCategory!.count}个问题）</span>
                              {getAllTimeStats().topCategory!.count > getAllTimeStats().totalSessions * 0.4 ? (
                                <span className="block mt-1 text-xs text-orange-600">
                                  💡 这个领域占比较高，建议也关注其他领域的平衡发展
                                </span>
                              ) : (
                                <span className="block mt-1 text-xs text-green-600">
                                  ✓ 在关注重点的同时，也兼顾了其他领域
                                </span>
                              )}
                            </p>
                          </div>
                        )}

                        <div className="flex items-start gap-2">
                          <span className="text-primary font-bold text-lg shrink-0">②</span>
                          <p className="text-sm">
                            记录了 <span className="font-bold text-primary">{getAllTimeStats().totalSessions}</span> 个问题，
                            讨论 <span className="font-bold text-primary">{getAllTimeStats().totalDiscussions}</span> 轮
                            {getAllTimeStats().totalSessions < 10 ? (
                              <span className="block mt-1 text-xs text-orange-600">
                                💡 继续保持记录习惯，积累更多案例会帮助您建立系统性认知
                              </span>
                            ) : getAllTimeStats().totalSessions < 30 ? (
                              <span className="block mt-1 text-xs text-blue-600">
                                ✓ 已经建立了良好的反思习惯，继续保持
                              </span>
                            ) : (
                              <span className="block mt-1 text-xs text-green-600">
                                ✓ 丰富的实践积累让您具备了系统化的问题解决能力
                              </span>
                            )}
                          </p>
                        </div>
                      </div>

                      {/* 改进建议 */}
                      <div className="pt-3 border-t bg-amber-50/50 dark:bg-amber-950/20 -mx-6 -mb-6 px-6 py-4 rounded-b-lg">
                        <h5 className="font-semibold text-sm mb-2 text-amber-900 dark:text-amber-100">💪 可以尝试的方向</h5>
                        <ul className="space-y-1 text-xs text-amber-800 dark:text-amber-200">
                          {getAllTimeStats().resolveRate < 50 && (
                            <li>• 对进行中的问题，尝试继续跟进讨论，调整策略直到有效</li>
                          )}
                          {getAllTimeStats().avgDiscussions < 1.5 && (
                            <li>• 策略实施后记得回来反馈效果，深入分析会带来更好的解决方案</li>
                          )}
                          {getAllTimeStats().allCategories.length < 4 && (
                            <li>• 尝试记录更多元化的教育问题，建立全面的教育视角</li>
                          )}
                          {getAllTimeStats().totalSessions >= 10 && (
                            <li>• 定期回顾已解决的问题，总结您独特的教育策略和方法论</li>
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </ScrollArea>
        )}
      </div>
    </div>
  );
}
