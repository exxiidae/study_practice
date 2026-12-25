# Постановщик: только пишет задания в файл, C++ не запускает
tasks = ["add 2 3", "sub 10 4", "mul 6 7", "div 20 8", "div 5 0"]
with open("tasks.txt", "w", encoding="utf-8") as f:
    f.write("\n".join(tasks) + "\n")
open("answers.txt", "w").close()  # очищаем старые ответы
print("Заданий записано:", len(tasks))
