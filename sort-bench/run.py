# Запускает C++ как внешний процесс и сравнивает с sorted()
import os
import random
import subprocess
import time

exe = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                   "sorter.exe" if os.name == "nt" else "sorter")
data = [random.randint(-10**9, 10**9) for _ in range(1_000_000)]

start = time.perf_counter()
result = subprocess.run([exe], input="\n".join(map(str, data)),
                        capture_output=True, text=True, check=True)
cpp = list(map(int, result.stdout.split()))
cpp_total = time.perf_counter() - start

start = time.perf_counter()
py = sorted(data)
py_time = time.perf_counter() - start

print(f"Чисел: {len(data)}")
print(f"C++ только сортировка:        {float(result.stderr):.3f} с")
print(f"C++ с запуском и передачей:   {cpp_total:.3f} с")
print(f"Python sorted():              {py_time:.3f} с")
print("Результаты совпадают:", cpp == py)
