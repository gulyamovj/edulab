class Employee:

    def __init__(self, first_name, last_name, patronymic = ""):
        self.first_name = first_name
        self.last_name = last_name
        self.patronymic = patronymic
        self.role = None

    def get_role(self):
        return self.role

    def set_role(self, new_role):
        self.role = new_role

    def get_patronymic(self):
        return self.patronymic

    def set_patronymic(self, new_patronymic):
        self.patronymic = new_patronymic

    def name(self):
        if self.patronymic:
            return f'{self.last_name} {self.first_name} {self.patronymic}'
        return f'{self.last_name} {self.first_name}'

