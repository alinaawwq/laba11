# Комментарии. Создаем переменные
# Целого типа INT
i = 5
print('i = ', i, ' id(i) = ', id(i), ' type(i) = ', type(i), '\n')

# Вещественного типа float
x = 10.5
print('x = ', x, ' id(x) = ', id(x), ' type(x) = ', type(x), '\n')

# Символьного типа str
name = 'УИР!'
print('Ваше имя ' + name)
print('name = ' + name + ' id(name) = ' + str(id(name)) + ' type(name) = ', type(name))

#Объекты целого типа INT
i = 5
print("i = ", i, "     id(i) =   ", id(i), " type(i) = ", type(i), "\n")
i = i + 5
# Проверяем идентификатор измененной переменной i типа int
print("i = ", i, "    id(i) =   ", id(i), " type(i) = ", type(i), "\n")

# Вещественноготипа float
x=10.5
print("x = ", x, "  id(x) =   ", id(x), "   type(x) = ", type(x), "\n")
x=10.5 + 12.5
# Проверяем идентификатор измененной переменной x типа float
print("x = ", x, "  id(x) =   ", id(x), "   type(x) = ", type(x), "\n")

# Символьного типа str
name = "УИР!"   # илиname = 'УИР!'
print("Вашеимя " + name)
print("name = " + name + " id(name) = " + str(id(name)) + "    type(name) = ", type(name))
name = name + " Лучший!!"
# Проверяем идентификатор измененной переменной name типа str
print("name = " + name + " id(name) = " + str(id(name)) + "    type(name) = ", type(name))
