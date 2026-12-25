# Проверка ответов C++ и сравнение с решением на чистом Python
import operator

OPS = {"add": operator.add, "sub": operator.sub,
       "mul": operator.mul, "div": operator.truediv}

def solve(line):
    op, a, b = line.split()
    try:
        return f"{OPS[op](float(a), float(b)):g}"
    except ZeroDivisionError:
        return "error"

with open("tasks.txt", encoding="utf-8") as f:
    tasks = f.read().splitlines()
with open("answers.txt", encoding="utf-8") as f:
    answers = f.read().splitlines()

if len(tasks) != len(answers):
    raise SystemExit(f"Ошибка: заданий {len(tasks)}, ответов {len(answers)}")

for task, answer in zip(tasks, answers):
    status = "OK" if solve(task) == answer else "РАСХОЖДЕНИЕ"
    print(f"{task:10} C++: {answer:6} Python: {solve(task):6} {status}")
