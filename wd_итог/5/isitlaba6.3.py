# ЗАДАНИЕ 3: Простой калькулятор

a = float(input("Введите первое число: "))
b = float(input("Введите второе число: "))
znak = input("Выберите операцию (:, +, -, *)?: ")

if znak == "+":
    c = a + b  
    print("Результат a + b = " + str(c))
elif znak == "-":
    c = a - b 
    print("Результат a - b = " + str(c))
elif znak == ":":
    if b != 0:
        c = a / b 
        print("Результат a : b = " + str(c))
    else:
        print("Ошибка! Деление на ноль невозможно.")
elif znak == "*":
    c = a * b
    print("Результат a * b = " + str(c))
else:
    print("Неправильно выбрана операция.")