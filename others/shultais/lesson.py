class Employee:

    def __init__(self, first_name, last_name, patronymic=""):
        self.first_name = first_name
        self.last_name = last_name
        self.patronymic = patronymic
        self.role = None

    def name(self):
        # Возвращаем полное имя
        if self.patronymic:
            return f"{self.last_name} {self.first_name} {self.patronymic}"
        return f"{self.last_name} {self.first_name}"

    def set_role(self, role):
        self.role = role

    def get_role(self):
        return self.role

    def set_patronymic(self, patronymic):
        self.patronymic = patronymic

    def get_patronymic(self):
        return self.patronymic

    def from_dict(self, obj):
        for k, v in obj.items():
            self[k] = v


empl = Employee("Дмитрий", "Иванов")

empl.from_dict({'first_name': 'Олег', 'salary': 300_000})
print(empl.name())