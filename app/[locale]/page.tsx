'use client';

import React, { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import {
  Lightbulb,
  Zap,
  Users,
  Trophy,
  ArrowRight,
  BookOpen,
  Target,
  Clock,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getLocalizedScenarioDataSync } from '@/lib/localized-data';
import { useSimulatorStore } from '@/store/simulator-store';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

export default function HomePage() {
  const t = useTranslations('homepage');
  const locale = useLocale();
  const router = useRouter();
  const loadScenario = useSimulatorStore((state) => state.loadScenario);

  // Carica scenari localizzati
  const TRAINING_SCENARIOS = useMemo(
    () => getLocalizedScenarioDataSync(locale).TRAINING_SCENARIOS,
    [locale]
  );

  const handleStartScenario = (scenarioId: string) => {
    const scenario = TRAINING_SCENARIOS.find((s) => s.id === scenarioId);
    if (scenario) {
      loadScenario(scenario);
      router.push('/simulator');
    }
  };

  const handleFreePlay = () => {
    router.push('/simulator');
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-500';
      case 'intermediate':
        return 'bg-yellow-500';
      case 'advanced':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return <BookOpen className="w-4 h-4" />;
      case 'intermediate':
        return <Target className="w-4 h-4" />;
      case 'advanced':
        return <Trophy className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Language Switcher */}
        <div className="flex justify-end mb-4">
          <LanguageSwitcher />
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-white mb-4">
            {t('title')}
          </h1>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        {/* Key Concepts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid md:grid-cols-4 gap-6 mb-12"
        >
          {[
            {
              icon: <Lightbulb className="w-8 h-8" />,
              key: 'contextBasics',
            },
            {
              icon: <Zap className="w-8 h-8" />,
              key: 'failureModes',
            },
            {
              icon: <Users className="w-8 h-8" />,
              key: 'solutionTactics',
            },
            {
              icon: <Trophy className="w-8 h-8" />,
              key: 'masterSkills',
            },
          ].map((concept, index) => (
            <Card key={index} className="bg-slate-800 border-slate-700 hover:border-blue-500 transition-colors">
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4 text-blue-400">
                  {concept.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {t(`keyConcepts.${concept.key}.title`)}
                </h3>
                <p className="text-sm text-slate-300">{t(`keyConcepts.${concept.key}.description`)}</p>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Training Scenarios */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold text-white mb-6">{t('scenarios.title')}</h2>
          <div className="grid lg:grid-cols-2 gap-6">
            {TRAINING_SCENARIOS.map((scenario, index) => (
              <motion.div
                key={scenario.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <Card className="bg-slate-800 border-slate-700 hover:border-blue-500 transition-all hover:shadow-xl">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <CardTitle className="text-white">{scenario.title}</CardTitle>
                      <Badge
                        className={`${getDifficultyColor(
                          scenario.difficulty
                        )} text-white flex items-center gap-1`}
                      >
                        {getDifficultyIcon(scenario.difficulty)}
                        {t(`scenarios.difficulty.${scenario.difficulty}`)}
                      </Badge>
                    </div>
                    <CardDescription className="text-slate-300">
                      {scenario.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-4 text-sm text-slate-400">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{scenario.estimatedTime} {t('scenarios.min')}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Target className="w-4 h-4" />
                        <span>{scenario.steps.length} {t('scenarios.steps')}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-sm font-medium text-white">
                        {t('scenarios.learningObjectives')}
                      </span>
                      <ul className="space-y-1">
                        {scenario.learningObjectives.slice(0, 3).map((obj, i) => (
                          <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                            <span className="text-blue-400 mt-1">•</span>
                            <span>{obj}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button
                      onClick={() => handleStartScenario(scenario.id)}
                      className="w-full"
                      size="lg"
                    >
                      {t('scenarios.startScenario')}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Free Play Mode */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="text-center"
        >
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-none">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                {t('freePlay.title')}
              </h3>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                {t('freePlay.description')}
              </p>
              <Button
                onClick={handleFreePlay}
                size="lg"
                variant="secondary"
                className="bg-white text-blue-600 hover:bg-blue-50"
              >
                {t('freePlay.button')}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12 text-slate-400 text-sm"
        >
          <p>
            {t('footer.built')}
          </p>
          <p className="mt-2">
            {t('footer.shortcuts')}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
