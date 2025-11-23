'use client'

import styled from 'styled-components'
import { useState } from 'react'

const GlobalStyle = styled.div`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    color: #1a1a1a;
    background: #ffffff;
    line-height: 1.6;
  }
`

const Header = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid #f0f0f0;
  z-index: 1000;
  transition: all 0.3s ease;

  &.scrolled {
    box-shadow: 0 2px 20px rgba(0, 0, 0, 0.05);
  }
`

const Nav = styled.nav`
  max-width: 1200px;
  margin: 0 auto;
  padding: 1.5rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.5rem;
  font-weight: 800;
  color: #1a1a1a;
  cursor: pointer;

  .logo-icon {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #FF6B35 0%, #ff8c5a 100%);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: 900;
    font-size: 1.25rem;
  }
`

const NavLinks = styled.div`
  display: flex;
  gap: 2.5rem;
  align-items: center;

  @media (max-width: 768px) {
    display: none;
  }
`

const NavLink = styled.a`
  color: #666;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
  cursor: pointer;

  &:hover {
    color: #FF6B35;
  }
`

const CTAButton = styled.button`
  background: #FF6B35;
  color: white;
  border: none;
  padding: 0.875rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #ff8c5a;
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(255, 107, 53, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`

const Hero = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #ffffff 0%, #fff5f2 100%);
  padding: 8rem 2rem 4rem;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -20%;
    width: 800px;
    height: 800px;
    background: radial-gradient(circle, rgba(255, 107, 53, 0.1) 0%, transparent 70%);
    border-radius: 50%;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -50%;
    left: -20%;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(255, 107, 53, 0.08) 0%, transparent 70%);
    border-radius: 50%;
  }
`

const HeroContent = styled.div`
  max-width: 900px;
  position: relative;
  z-index: 1;
  width: 100%;
`

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 1rem;
  color: #1a1a1a;
  text-align: center;

  span {
    color: #FF6B35;
    position: relative;
    display: inline-block;
  }

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`

const HeroSubtitle = styled.p`
  font-size: 1.125rem;
  color: #666;
  margin-bottom: 3rem;
  line-height: 1.8;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`

const GeneratorBox = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  margin-top: 2rem;

  @media (max-width: 768px) {
    padding: 1.5rem;
  }
`

const GeneratorTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
  text-align: center;
`

const GeneratorSubtext = styled.p`
  color: #666;
  text-align: center;
  margin-bottom: 2rem;
  font-size: 0.95rem;
`

const FreeGenBadge = styled.div`
  display: inline-block;
  background: linear-gradient(135deg, #FF6B35 0%, #ff8c5a 100%);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.875rem;
  margin-bottom: 1.5rem;
`

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`

const Label = styled.label`
  font-weight: 600;
  color: #333;
  font-size: 0.95rem;
`

const Select = styled.select`
  padding: 0.875rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 1rem;
  font-family: 'Inter', sans-serif;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #FF6B35;
  }

  &:hover {
    border-color: #FF6B35;
  }
`

const Textarea = styled.textarea`
  padding: 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 1rem;
  font-family: 'Inter', sans-serif;
  resize: vertical;
  min-height: 120px;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #FF6B35;
  }

  &::placeholder {
    color: #999;
  }
`

const GenerateButton = styled.button`
  background: linear-gradient(135deg, #FF6B35 0%, #ff8c5a 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 10px;
  font-weight: 700;
  font-size: 1.125rem;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(255, 107, 53, 0.4);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`

const PreviewModal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 2rem;
  overflow-y: auto;
`

const PreviewContent = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2.5rem;
  max-width: 1100px;
  width: 100%;
  text-align: center;
  max-height: 90vh;
  overflow-y: auto;
  margin: auto;

  @media (max-width: 768px) {
    max-width: 100%;
    padding: 1.5rem;
  }
`

const PreviewTitle = styled.h2`
  font-size: 2rem;
  font-weight: 800;
  color: #1a1a1a;
  margin-bottom: 1rem;
`

const PreviewText = styled.p`
  color: #666;
  margin-bottom: 2rem;
  line-height: 1.6;
`

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`

const PreviewButton = styled.button`
  background: linear-gradient(135deg, #FF6B35 0%, #ff8c5a 100%);
  color: white;
  border: none;
  padding: 0.875rem 2rem;
  border-radius: 10px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(255, 107, 53, 0.3);
  }
`

const CloseButton = styled.button`
  background: #f0f0f0;
  color: #666;
  border: none;
  padding: 0.875rem 2rem;
  border-radius: 10px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #e0e0e0;
  }
`

const PriceList = styled.div`
  margin-top: 2rem;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const PriceTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 800;
  color: #1a1a1a;
  margin-bottom: 1.5rem;
  text-align: center;
  grid-column: 1 / -1;
`

const PriceCard = styled.div`
  background: ${props => props.popular ? 'linear-gradient(135deg, #FF6B35 0%, #ff8c5a 100%)' : 'white'};
  border: ${props => props.popular ? 'none' : '2px solid #f0f0f0'};
  border-radius: 16px;
  padding: 1.5rem;
  position: relative;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(255, 107, 53, 0.2);
    border-color: #FF6B35;
  }
`

const PriceBadge = styled.div`
  position: absolute;
  top: -10px;
  right: 15px;
  background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
  color: #1a1a1a;
  padding: 0.4rem 1rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  box-shadow: 0 4px 15px rgba(255, 215, 0, 0.4);
`

const PriceName = styled.h4`
  font-size: 1.125rem;
  font-weight: 700;
  color: ${props => props.light ? 'white' : '#1a1a1a'};
  margin: 0;
`

const PriceAmount = styled.div`
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  margin: 0.5rem 0;
`

const PriceValue = styled.span`
  font-size: 2rem;
  font-weight: 800;
  color: ${props => props.light ? 'white' : '#FF6B35'};
`

const PriceOld = styled.span`
  font-size: 1rem;
  color: ${props => props.light ? 'rgba(255,255,255,0.7)' : '#999'};
  text-decoration: line-through;
`

const PriceFeatures = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0.5rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
`

const PriceFeature = styled.li`
  font-size: 0.875rem;
  color: ${props => props.light ? 'rgba(255,255,255,0.95)' : '#666'};
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:before {
    content: '✓';
    color: ${props => props.light ? '#FFD700' : '#FF6B35'};
    font-weight: bold;
    font-size: 1rem;
  }
`

const BuyButton = styled.button`
  background: ${props => props.light ? 'white' : 'linear-gradient(135deg, #FF6B35 0%, #ff8c5a 100%)'};
  color: ${props => props.light ? '#FF6B35' : 'white'};
  border: none;
  padding: 0.875rem 1.5rem;
  border-radius: 10px;
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px ${props => props.light ? 'rgba(255,255,255,0.3)' : 'rgba(255, 107, 53, 0.3)'};
  }
`

const Section = styled.section`
  padding: 6rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
`

const SectionTitle = styled.h2`
  font-size: 3rem;
  font-weight: 800;
  text-align: center;
  margin-bottom: 1rem;
  color: #1a1a1a;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`

const SectionSubtitle = styled.p`
  text-align: center;
  color: #666;
  font-size: 1.125rem;
  margin-bottom: 4rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`

const CasesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-top: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const CaseCard = styled.div`
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
  }
`

const CaseImage = styled.div`
  width: 100%;
  height: 240px;
  background: ${props => props.bg || 'linear-gradient(135deg, #FF6B35 0%, #ff8c5a 100%)'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  position: relative;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.1);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  ${CaseCard}:hover &::after {
    opacity: 1;
  }
`

const CaseContent = styled.div`
  padding: 1.75rem;
`

const CaseCategory = styled.span`
  display: inline-block;
  background: #fff5f2;
  color: #FF6B35;
  padding: 0.375rem 0.875rem;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 1rem;
`

const CaseTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
  color: #1a1a1a;
`

const CaseDescription = styled.p`
  color: #666;
  line-height: 1.6;
  font-size: 1rem;
`

const TestimonialsSection = styled(Section)`
  background: #fafafa;
  margin: 0;
  max-width: 100%;
  padding: 6rem 2rem;
`

const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const TestimonialCard = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
  }

  &::before {
    content: '"';
    position: absolute;
    top: 1rem;
    left: 1.5rem;
    font-size: 4rem;
    color: #FF6B35;
    opacity: 0.2;
    font-family: Georgia, serif;
    line-height: 1;
  }
`

const TestimonialText = styled.p`
  color: #333;
  font-size: 1rem;
  line-height: 1.7;
  margin-bottom: 1.5rem;
  position: relative;
  z-index: 1;
`

const TestimonialAuthor = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`

const AuthorAvatar = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #FF6B35 0%, #ff8c5a 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 1.125rem;
`

const AuthorInfo = styled.div`
  display: flex;
  flex-direction: column;
`

const AuthorName = styled.span`
  font-weight: 600;
  color: #1a1a1a;
  font-size: 1rem;
`

const AuthorPosition = styled.span`
  color: #999;
  font-size: 0.875rem;
`

const Footer = styled.footer`
  background: #1a1a1a;
  color: white;
  padding: 4rem 2rem 2rem;
  text-align: center;
`

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`

const FooterLogo = styled.div`
  font-size: 2rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;

  .logo-icon {
    width: 48px;
    height: 48px;
    background: linear-gradient(135deg, #FF6B35 0%, #ff8c5a 100%);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 900;
    font-size: 1.5rem;
  }
`

const FooterText = styled.p`
  color: #999;
  margin-bottom: 2rem;
  font-size: 1.125rem;
`

const SocialLinks = styled.div`
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  margin-bottom: 3rem;
`

const SocialLink = styled.a`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 107, 53, 0.1);
  color: #FF6B35;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    background: #FF6B35;
    color: white;
    transform: translateY(-2px);
  }

  svg {
    width: 20px;
    height: 20px;
  }
`

const FooterBottom = styled.div`
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  color: #666;
  font-size: 0.875rem;
`

const App = () => {
  const [scrolled, setScrolled] = useState(false)
  const [siteType, setSiteType] = useState('Лендинг')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [generatedHtml, setGeneratedHtml] = useState('')
  const [showPreview, setShowPreview] = useState(false)
  const [hasUsedFreeGen, setHasUsedFreeGen] = useState(false)

  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => {
      setScrolled(window.scrollY > 50)
    })
  }

  // Проверяем использовал ли пользователь бесплатную генерацию
  useState(() => {
    if (typeof window !== 'undefined') {
      const used = localStorage.getItem('bangstudio_free_gen_used')
      setHasUsedFreeGen(used === 'true')
    }
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleGenerate = async (e) => {
    e.preventDefault()
    
    if (!description.trim()) {
      alert('Пожалуйста, опишите что вы хотите создать')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/generate-site', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ siteType, description }),
      })

      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Ошибка при генерации сайта')
      }
      
      setGeneratedHtml(data.html)
      setShowPreview(true)
      
      // Отмечаем что пользователь использовал бесплатную генерацию
      if (typeof window !== 'undefined') {
        localStorage.setItem('bangstudio_free_gen_used', 'true')
        setHasUsedFreeGen(true)
      }
    } catch (err) {
      alert(err.message)
      console.error('Error generating site:', err)
    } finally {
      setLoading(false)
    }
  }

  const openPreview = () => {
    const previewWindow = window.open('', '_blank')
    previewWindow.document.write(generatedHtml)
    previewWindow.document.close()
  }

  const cases = [
    {
      category: 'Лендинг',
      title: 'TechStart',
      description: 'Промо-сайт для IT стартапа с анимациями и интерактивными элементами',
      bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      category: 'Интернет-магазин',
      title: 'Fashion Store',
      description: 'Полнофункциональный магазин одежды с корзиной, фильтрами и личным кабинетом',
      bg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      category: 'Корпоративный сайт',
      title: 'BizPro Solutions',
      description: 'Многостраничный сайт для B2B компании с CRM интеграцией',
      bg: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      category: 'Портфолио',
      title: 'Creative Designer',
      description: 'Минималистичное портфолио дизайнера с галереей работ',
      bg: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    },
    {
      category: 'Блог',
      title: 'TravelBlog',
      description: 'Платформа для путешественников с системой публикаций и комментариями',
      bg: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    },
    {
      category: 'Веб-приложение',
      title: 'Task Manager Pro',
      description: 'SaaS приложение для управления проектами и задачами команды',
      bg: 'linear-gradient(135deg, #FF6B35 0%, #ff8c5a 100%)'
    }
  ]

  const testimonials = [
    {
      text: 'Bang Studio создали для нас невероятный сайт! Проект был сдан в срок, все пожелания учтены. Конверсия выросла на 40% за первый месяц.',
      author: 'Алексей Морозов',
      position: 'CEO, TechVision',
      initial: 'А'
    },
    {
      text: 'Профессиональный подход на всех этапах разработки. Ребята предложили решения, о которых мы даже не думали. Рекомендую!',
      author: 'Мария Петрова',
      position: 'Маркетолог, GreenLife',
      initial: 'М'
    },
    {
      text: 'Отличная команда! Сделали интернет-магазин быстро и качественно. Сайт работает стабильно, клиенты довольны удобством.',
      author: 'Дмитрий Козлов',
      position: 'Владелец, FashionHub',
      initial: 'Д'
    },
    {
      text: 'Обратились в Bang Studio за корпоративным сайтом. Результат превзошёл ожидания - современный дизайн и удобная админка.',
      author: 'Елена Соколова',
      position: 'Директор, BizConsult',
      initial: 'Е'
    },
    {
      text: 'Спасибо за веб-приложение! Теперь управлять проектами стало намного проще. Интерфейс интуитивный, всё работает как часы.',
      author: 'Игорь Волков',
      position: 'PM, DevTeam',
      initial: 'И'
    },
    {
      text: 'Сотрудничество с Bang Studio - это всегда качество и надёжность. Уже третий проект делаем с ними, и каждый раз на высоте!',
      author: 'Ольга Новикова',
      position: 'Основатель, CreativeSpace',
      initial: 'О'
    }
  ]

  return (
    <GlobalStyle>
      <Header className={scrolled ? 'scrolled' : ''}>
        <Nav>
          <Logo onClick={() => scrollToSection('hero')}>
            <div className="logo-icon">B</div>
            <span>Bang Studio</span>
          </Logo>
          <NavLinks>
            <NavLink onClick={() => scrollToSection('cases')}>Кейсы</NavLink>
            <NavLink onClick={() => scrollToSection('testimonials')}>Отзывы</NavLink>
            <NavLink onClick={() => scrollToSection('contact')}>Контакты</NavLink>
          </NavLinks>
        </Nav>
      </Header>

      <Hero id="hero">
        <HeroContent>
          <HeroTitle>
            Создай сайт <span>прямо сейчас</span>
          </HeroTitle>
          <HeroSubtitle>
            AI генерирует профессиональный сайт за минуту.<br />
            Первая генерация — бесплатно! 🎁
          </HeroSubtitle>
          
          <GeneratorBox>
            <GeneratorTitle>🚀 Генератор сайтов</GeneratorTitle>
            <GeneratorSubtext>
              {!hasUsedFreeGen ? (
                <>У вас есть <strong style={{color: '#FF6B35'}}>1 бесплатная генерация</strong>! Используйте её прямо сейчас.</>
              ) : (
                'Вы уже использовали бесплатную генерацию. Для продолжения свяжитесь с нами.'
              )}
            </GeneratorSubtext>
            
            {!hasUsedFreeGen && (
              <Form onSubmit={handleGenerate}>
                <FormGroup>
                  <Label>Тип сайта</Label>
                  <Select 
                    value={siteType} 
                    onChange={(e) => setSiteType(e.target.value)}
                  >
                    <option value="Лендинг">Лендинг</option>
                    <option value="Портфолио">Портфолио</option>
                    <option value="Визитка">Визитка</option>
                    <option value="Блог">Блог</option>
                    <option value="Интернет-магазин">Интернет-магазин</option>
                  </Select>
                </FormGroup>

                <FormGroup>
                  <Label>Опишите ваш проект</Label>
                  <Textarea 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Например: Сайт для кофейни в центре города. Нужно показать меню, фотографии интерьера и контакты..."
                    required
                  />
                </FormGroup>

                <GenerateButton type="submit" disabled={loading}>
                  {loading ? '⏳ Генерируем...' : '✨ Сгенерировать сайт'}
                </GenerateButton>
              </Form>
            )}

            {hasUsedFreeGen && (
              <CTAButton onClick={() => scrollToSection('contact')}>
                Связаться с нами
              </CTAButton>
            )}
          </GeneratorBox>
        </HeroContent>
      </Hero>

      {showPreview && (
        <PreviewModal onClick={() => setShowPreview(false)}>
          <PreviewContent onClick={(e) => e.stopPropagation()}>
            <PreviewTitle>🎉 Сайт готов!</PreviewTitle>
            <PreviewText>
              Ваш сайт успешно сгенерирован! Нажмите кнопку ниже, чтобы открыть его в новой вкладке.
            </PreviewText>
            
            <ButtonGroup>
              <PreviewButton onClick={openPreview}>
                Открыть сайт
              </PreviewButton>
              <CloseButton onClick={() => setShowPreview(false)}>
                Закрыть
              </CloseButton>
            </ButtonGroup>

            <PriceList>
              <PriceTitle>💰 Выберите свой тариф</PriceTitle>
              
              <PriceCard>
                <PriceName>Стартовый</PriceName>
                <PriceAmount>
                  <PriceValue>99 ₽</PriceValue>
                  <span style={{fontSize: '0.875rem', color: '#666'}}>/ генерация</span>
                </PriceAmount>
                <PriceFeatures>
                  <PriceFeature>1 генерация сайта</PriceFeature>
                  <PriceFeature>Любой тип проекта</PriceFeature>
                  <PriceFeature>Мгновенный результат</PriceFeature>
                  <PriceFeature>Готовый HTML код</PriceFeature>
                </PriceFeatures>
                <BuyButton onClick={() => scrollToSection('contact')}>
                  Попробовать
                </BuyButton>
              </PriceCard>

              <PriceCard popular>
                <PriceBadge>🔥 Популярный</PriceBadge>
                <PriceName light>Базовый</PriceName>
                <PriceAmount>
                  <PriceValue light>890 ₽</PriceValue>
                  <PriceOld light>990 ₽</PriceOld>
                </PriceAmount>
                <PriceFeatures>
                  <PriceFeature light>10 генераций сайтов</PriceFeature>
                  <PriceFeature light>Экономия 100 ₽</PriceFeature>
                  <PriceFeature light>89 ₽ за генерацию</PriceFeature>
                  <PriceFeature light>Не сгорают</PriceFeature>
                </PriceFeatures>
                <BuyButton light onClick={() => scrollToSection('contact')}>
                  Купить пакет
                </BuyButton>
              </PriceCard>

              <PriceCard>
                <PriceBadge style={{background: 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)'}}>💎 Выгодно</PriceBadge>
                <PriceName>Профи</PriceName>
                <PriceAmount>
                  <PriceValue>3 990 ₽</PriceValue>
                  <PriceOld>4 950 ₽</PriceOld>
                </PriceAmount>
                <PriceFeatures>
                  <PriceFeature>50 генераций сайтов</PriceFeature>
                  <PriceFeature>Экономия 960 ₽</PriceFeature>
                  <PriceFeature>80 ₽ за генерацию</PriceFeature>
                  <PriceFeature>Приоритетная поддержка</PriceFeature>
                </PriceFeatures>
                <BuyButton onClick={() => scrollToSection('contact')}>
                  Купить пакет
                </BuyButton>
              </PriceCard>

              <PriceCard>
                <PriceName>Безлимит</PriceName>
                <PriceAmount>
                  <PriceValue>9 990 ₽</PriceValue>
                  <span style={{fontSize: '0.875rem', color: '#666'}}>/ месяц</span>
                </PriceAmount>
                <PriceFeatures>
                  <PriceFeature>∞ Неограниченно</PriceFeature>
                  <PriceFeature>Все типы сайтов</PriceFeature>
                  <PriceFeature>VIP поддержка 24/7</PriceFeature>
                  <PriceFeature>Доработка под ключ</PriceFeature>
                </PriceFeatures>
                <BuyButton onClick={() => scrollToSection('contact')}>
                  Оформить подписку
                </BuyButton>
              </PriceCard>
            </PriceList>

            <PreviewText style={{marginTop: '1.5rem', fontSize: '0.9rem'}}>
              Понравился результат? Покупайте генерации и создавайте неограниченное количество сайтов! 
              Для доработки под ключ и размещения на вашем домене - свяжитесь с нами. 🚀
            </PreviewText>
          </PreviewContent>
        </PreviewModal>
      )}

      <Section id="cases">
        <SectionTitle>Наши кейсы</SectionTitle>
        <SectionSubtitle>
          Каждый проект - это уникальное решение с душой и вниманием к деталям
        </SectionSubtitle>
        <CasesGrid>
          {cases.map((caseItem, index) => (
            <CaseCard key={index}>
              <CaseImage bg={caseItem.bg} />
              <CaseContent>
                <CaseCategory>{caseItem.category}</CaseCategory>
                <CaseTitle>{caseItem.title}</CaseTitle>
                <CaseDescription>{caseItem.description}</CaseDescription>
              </CaseContent>
            </CaseCard>
          ))}
        </CasesGrid>
      </Section>

      <TestimonialsSection id="testimonials">
        <SectionTitle>Отзывы клиентов</SectionTitle>
        <SectionSubtitle>
          Нам доверяют, потому что мы делаем работу на совесть
        </SectionSubtitle>
        <TestimonialsGrid>
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index}>
              <TestimonialText>{testimonial.text}</TestimonialText>
              <TestimonialAuthor>
                <AuthorAvatar>{testimonial.initial}</AuthorAvatar>
                <AuthorInfo>
                  <AuthorName>{testimonial.author}</AuthorName>
                  <AuthorPosition>{testimonial.position}</AuthorPosition>
                </AuthorInfo>
              </TestimonialAuthor>
            </TestimonialCard>
          ))}
        </TestimonialsGrid>
      </TestimonialsSection>

      <Footer id="contact">
        <FooterContent>
          <FooterLogo>
            <div className="logo-icon">B</div>
            <span>Bang Studio</span>
          </FooterLogo>
          <FooterText>
            Готовы обсудить ваш проект? Свяжитесь с нами!
          </FooterText>
          <SocialLinks>
            <SocialLink href="https://t.me/bangstudio" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z"/>
              </svg>
              Telegram
            </SocialLink>
          </SocialLinks>
          <FooterBottom>
            © 2025 Bang Studio. Все права защищены. Разработка сайтов по всей России.
          </FooterBottom>
        </FooterContent>
      </Footer>
    </GlobalStyle>
  )
}

export default App
