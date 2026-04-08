'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import Image from 'next/image'
import { motion, useSpring, useTransform } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Users, Download, Eye, FileText, TrendingUp, Shield } from 'lucide-react'

function AnimatedCounter({ target }: { target: number }) {
  const spring = useSpring(0, { stiffness: 50, damping: 30 })
  const display = useTransform(spring, (v) => Math.round(v))

  useEffect(() => {
    spring.set(target)
  }, [spring, target])

  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const unsubscribe = display.on('change', (v) => {
      setDisplayValue(v)
    })
    return unsubscribe
  }, [display])

  return <span>{displayValue.toLocaleString('pt-BR')}</span>
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

const scaleVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export default function Home() {
  const [visitCount, setVisitCount] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isDownloading, setIsDownloading] = useState(false)
  const downloadAttempted = useRef(false)

  const fetchVisits = useCallback(async () => {
    try {
      const res = await fetch('/api/visits')
      if (res.ok) {
        const data = await res.json()
        setVisitCount(data.count)
      }
    } catch (err) {
      console.error('Failed to fetch visit count:', err)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchVisits()
  }, [fetchVisits])

  const handleDownload = useCallback(() => {
    if (isDownloading) return
    setIsDownloading(true)
    downloadAttempted.current = true

    const link = document.createElement('a')
    link.href = '/arado-2-facas.pdf'
    link.download = 'arado-2-facas.pdf'
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    setTimeout(() => setIsDownloading(false), 2000)
  }, [isDownloading])

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="bg-emerald-600 text-white shadow-lg">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500 rounded-lg p-2">
              <FileText className="h-5 w-5" />
            </div>
            <span className="font-semibold text-lg tracking-tight">AradoPro</span>
          </div>
          <Badge variant="secondary" className="bg-emerald-500 text-white border-0 text-xs sm:text-sm">
            <Eye className="h-3.5 w-3.5" />
            {visitCount !== null ? visitCount.toLocaleString('pt-BR') : '...'} visitas
          </Badge>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50 to-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center"
            >
              {/* Text Content */}
              <motion.div variants={itemVariants} className="text-center lg:text-left">
                <Badge className="mb-4 bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-100">
                  <Shield className="h-3.5 w-3.5" />
                  Catálogo Oficial
                </Badge>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-4">
                  Arado{' '}
                  <span className="text-emerald-600">2 Facas</span>
                </h1>
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6 max-w-lg mx-auto lg:mx-0">
                  Conheça nosso catálogo digital completo do Arado 2 Facas. 
                  Projeto robusto para máxima eficiência no preparo do solo, 
                  ideal para pequenas e médias propriedades rurais.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                  <Button
                    size="lg"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-base px-8 py-6 h-auto min-h-[44px] shadow-md hover:shadow-lg transition-shadow"
                    onClick={handleDownload}
                    disabled={isDownloading}
                  >
                    <Download className="h-5 w-5" />
                    {isDownloading ? 'Baixando...' : 'Baixar Catálogo PDF'}
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="text-base px-8 py-6 h-auto min-h-[44px] border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                  >
                    <Eye className="h-5 w-5" />
                    Mais Detalhes
                  </Button>
                </div>
              </motion.div>

              {/* Hero Image */}
              <motion.div variants={scaleVariants} className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="/plow-hero.png"
                    alt="Arado 2 Facas - Equipamento agrícola"
                    width={672}
                    height={384}
                    className="w-full h-auto object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/20 to-transparent" />
                </div>
                {/* Floating Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8, type: 'spring', stiffness: 200 }}
                  className="absolute -bottom-4 -right-2 sm:right-4 bg-white rounded-xl shadow-lg p-3 border border-emerald-100"
                >
                  <div className="flex items-center gap-2">
                    <div className="bg-emerald-100 rounded-full p-1.5">
                      <TrendingUp className="h-4 w-4 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Alta Performance</p>
                      <p className="text-sm font-semibold text-gray-900">Profissional</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Stats & Download Section */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {/* Visitor Counter Card */}
              <motion.div variants={itemVariants}>
                <Card className="h-full border-emerald-100 hover:border-emerald-200 transition-colors shadow-sm hover:shadow-md">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="bg-emerald-100 rounded-lg p-2.5">
                        <Users className="h-5 w-5 text-emerald-600" />
                      </div>
                      <div>
                        <CardTitle className="text-base">Total de Visitantes</CardTitle>
                        <CardDescription>Acessos ao catálogo</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl font-bold text-emerald-600 tabular-nums">
                      {isLoading ? (
                        <div className="flex items-center gap-2">
                          <div className="h-10 w-3 bg-emerald-200 rounded animate-pulse" />
                          <div className="h-10 w-3 bg-emerald-200 rounded animate-pulse [animation-delay:150ms]" />
                          <div className="h-10 w-3 bg-emerald-200 rounded animate-pulse [animation-delay:300ms]" />
                        </div>
                      ) : visitCount !== null ? (
                        <AnimatedCounter target={visitCount} />
                      ) : '—'}
                    </div>
                    <p className="text-sm text-gray-500 mt-2">
                      {visitCount !== null && visitCount > 1
                        ? 'pessoas já visitaram esta página'
                        : visitCount === 1
                          ? 'pessoa já visitou esta página'
                          : 'Contando visitantes...'}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Download Card */}
              <motion.div variants={itemVariants}>
                <Card className="h-full border-emerald-100 hover:border-emerald-200 transition-colors shadow-sm hover:shadow-md">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-100 rounded-lg p-2.5">
                        <FileText className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-base">Catálogo Digital</CardTitle>
                        <CardDescription>Documento em PDF</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex-1 bg-gray-50 rounded-lg p-3 flex items-center gap-3">
                        <div className="bg-red-100 rounded p-2">
                          <FileText className="h-6 w-6 text-red-500" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-gray-900 truncate">arado-2-facas.pdf</p>
                          <p className="text-xs text-gray-500">Arquivo PDF</p>
                        </div>
                      </div>
                    </div>
                    <Button
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white min-h-[44px]"
                      size="lg"
                      onClick={handleDownload}
                      disabled={isDownloading}
                    >
                      <Download className="h-4 w-4" />
                      {isDownloading ? 'Preparando Download...' : 'Download Gratuito'}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Features Card */}
              <motion.div variants={itemVariants} className="sm:col-span-2 lg:col-span-1">
                <Card className="h-full border-emerald-100 hover:border-emerald-200 transition-colors shadow-sm hover:shadow-md">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="bg-amber-100 rounded-lg p-2.5">
                        <Shield className="h-5 w-5 text-amber-600" />
                      </div>
                      <div>
                        <CardTitle className="text-base">Características</CardTitle>
                        <CardDescription>Destaques do produto</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {[
                        'Duas facas de aço de alta resistência',
                        'Design robusto para solos duros',
                        'Fácil acoplamento em tratores',
                        'Manutenção simplificada',
                      ].map((feature, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-start gap-2 text-sm text-gray-700"
                        >
                          <div className="mt-0.5 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <FileText className="h-4 w-4" />
              <span>Arado 2 Facas — Catálogo Digital</span>
            </div>
            <p className="text-xs text-gray-400">
              © {new Date().getFullYear()} Todos os direitos reservados
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
