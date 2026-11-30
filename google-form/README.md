# Google Form Quiz — TEST 1 Diagnostic Unit

Misma evaluación que el Kahoot (26 preguntas), pero en **Google Forms** (modo Quiz, con puntuación).

## Crear el Form en 1 minuto

1. Abrí [script.google.com](https://script.google.com) → **New project**
2. Borrá el código por defecto y pegá todo el contenido de `create_diagnostic_quiz.gs`
3. Guardá → seleccioná la función **`createDiagnosticQuiz`** → **Run**
4. Autorizá tu cuenta de Google cuando lo pida
5. En **Executions** / **View → Logs** vas a ver:
   - link de **edición** del Form
   - link para que los alumnos **respondan**

## Qué crea

- Formulario en modo **Quiz** (1 punto por pregunta)
- Campo de nombre (+ clase opcional)
- 26 multiple choice con respuesta correcta marcada
- Barra de progreso

## Ajustes útiles después de crearlo

En el Form → ⚙️ Settings → Quizzes:
- Release marks: Immediately / Later
- Respondent can see: Missed questions / Correct answers / Point values
