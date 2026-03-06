'use client'

import { useState, useEffect, useRef } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { startTest, submitTest } from '@/services/courseService'

export default function TestPage() {

  const params = useParams()
  const router = useRouter()

  const courseId = params?.courseId
  const moduleId = params?.moduleId

  const [questions, setQuestions] = useState([])
  const [attemptId, setAttemptId] = useState(null)
  const [selected, setSelected] = useState({})
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const [timeLeft, setTimeLeft] = useState(0.5 * 60) // 30 minutes

  const timerRef = useRef(null)
  const submittedRef = useRef(false)
  const selectedRef = useRef({})
  const startedRef = useRef(false)

  // keep latest answers
  useEffect(() => {
    selectedRef.current = selected
  }, [selected])



  // 🚀 FETCH TEST
  useEffect(() => {

    if (!courseId || !moduleId) return
    if (startedRef.current) return

    startedRef.current = true

    async function fetchTest() {

      try {

        const data = await startTest(courseId, moduleId)

        setAttemptId(data.attemptId)
        setQuestions(data.questions)

      } catch (err) {

        console.error(err)

      } finally {

        setLoading(false)

      }

    }

    fetchTest()

  }, [courseId, moduleId])



  // TIMER
  useEffect(() => {

    if (!attemptId) return
    if (timerRef.current) return

    timerRef.current = setInterval(() => {

      setTimeLeft(prev => {

        if (prev <= 1) {

          clearInterval(timerRef.current)
          timerRef.current = null

          handleSubmit(true)

          return 0
        }

        return prev - 1

      })

    }, 1000)

    return () => {

      if (timerRef.current) {

        clearInterval(timerRef.current)
        timerRef.current = null

      }

    }

  }, [attemptId])



  // ⚠️ 5 min warning
  useEffect(() => {

    if (timeLeft === 5 * 60) {
      alert("⚠️ Only 5 minutes remaining!")
    }

  }, [timeLeft])



  // 🚫 TAB SWITCH DETECT
  useEffect(() => {

    if (!attemptId) return

    const handleVisibilityChange = () => {

      if (document.visibilityState === "hidden") {

        console.log("Tab switch detected")

        handleSubmit(true)

      }

    }

    document.addEventListener("visibilitychange", handleVisibilityChange)

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange)
    }

  }, [attemptId])



  // 🚫 WINDOW BLUR DETECT
  useEffect(() => {

    if (!attemptId) return

    const handleBlur = () => {

      console.log("Window blur detected")

      handleSubmit(true)

    }

    window.addEventListener("blur", handleBlur)

    return () => {
      window.removeEventListener("blur", handleBlur)
    }

  }, [attemptId])



  // 🚫 REFRESH / CLOSE DETECT
  useEffect(() => {

    const handleBeforeUnload = () => {

      if (!submittedRef.current) {

        sessionStorage.setItem("autoSubmitTest", "true")

      }

    }

    window.addEventListener("beforeunload", handleBeforeUnload)

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload)
    }

  }, [])



  // 🔁 AUTO SUBMIT AFTER REFRESH
  useEffect(() => {

    if (!attemptId) return

    const shouldSubmit = sessionStorage.getItem("autoSubmitTest")

    if (shouldSubmit === "true") {

      sessionStorage.removeItem("autoSubmitTest")

      handleSubmit(true)

    }

  }, [attemptId])



  const formatTime = () => {

    const minutes = Math.floor(timeLeft / 60)
    const seconds = timeLeft % 60

    return `${minutes}:${seconds.toString().padStart(2, '0')}`

  }



  const getTimerColor = () => {

    const minutes = timeLeft / 60

    if (minutes > 10) return 'text-green-600'
    if (minutes > 5) return 'text-orange-500'
    return 'text-red-600'

  }



  const handleSubmit = async (auto = false) => {

    if (submittedRef.current) return

    submittedRef.current = true

    if (timerRef.current) {

      clearInterval(timerRef.current)
      timerRef.current = null

    }

    if (!attemptId) return

    setSubmitting(true)

    const currentAnswers = selectedRef.current

    const answers = questions.map(q => {

      let option = currentAnswers[q.questionId]

      if (!option) {

        const optionKeys = Object.keys(q.options)

        option = optionKeys[Math.floor(Math.random() * optionKeys.length)]

      }

      return {

        question_id: q.questionId,
        selected_option: option

      }

    })



    try {

      const result = await submitTest(attemptId, answers)

      const message = `
📊 Test Result

Total Questions : ${result.totalQuestions}
Correct Answers : ${result.correctAnswers}
Wrong Answers : ${result.wrongAnswers}

Marks Obtained : ${result.obtainedMarks} / ${result.totalMarks}

Percentage : ${result.percentage}%

Result : ${result.result}
`

      setTimeout(() => {

        if (auto) {
          alert(`⏰ Test auto-submitted!\n${message}`)
        } else {
          alert(`✅ Test submitted successfully!\n${message}`)
        }

        router.push(`/student_courses/${courseId}`)

      }, 100)

    } catch (err) {

      console.error(err)

      alert("❌ Submission failed")

      submittedRef.current = false
      setSubmitting(false)

    }

  }



  if (loading) return <p>Loading test...</p>



  return (

    <div className="p-8 bg-gray-50 min-h-screen">

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-2xl font-bold">
          Module Test
        </h1>

        <div className={`text-xl font-bold ${getTimerColor()}`}>
          ⏳ {formatTime()}
        </div>

      </div>



      <div className="space-y-6">

        {questions.map(q => (

          <div key={q.questionId} className="bg-white p-5 rounded-xl shadow">

            <h3 className="font-medium mb-3">
              {q.question}
            </h3>

            {Object.entries(q.options).map(([key, value]) => (

              <label key={key} className="block cursor-pointer">

                <input
                  type="radio"
                  name={`q-${q.questionId}`}
                  value={key}
                  checked={selected[q.questionId] === key}
                  onChange={() =>
                    setSelected(prev => ({
                      ...prev,
                      [q.questionId]: key
                    }))
                  }
                />

                <span className="ml-2">
                  {key}. {value}
                </span>

              </label>

            ))}

          </div>

        ))}



        <button
          disabled={submitting}
          onClick={() => handleSubmit(false)}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >

          {submitting ? "Submitting..." : "Submit Test"}

        </button>

      </div>

    </div>

  )

}