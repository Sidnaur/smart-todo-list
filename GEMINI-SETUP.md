# Gemini setup

You need your own Gemini API key to use Gemini suggestions in Smart To-Do List.

1. Sign in to [Google AI Studio](https://aistudio.google.com/apikey). Create an API key and copy it.
2. In the project folder, make a copy of `.env.example` named `.env`. Open `.env` in Notepad, paste your key after `GEMINI_API_KEY=`, and save.
3. Double-click `Start.cmd` and open [http://127.0.0.1:8790/](http://127.0.0.1:8790/).
4. Load the sample tasks, choose a task under **Suggestions**, and click **Suggest steps**. A result labeled **Gemini** confirms the API is working.

Keep your `.env` file private.
