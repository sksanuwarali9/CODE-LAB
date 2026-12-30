import type {Problem} from '../../types/problem';
import {makeJavaWithHelpers, makeSolutions, makeTemplates} from './helpers';

function makeOopTemplates(
  py: string,
  javaHelpers: string,
  javaMain: string,
  js: string,
) {
  return {
    python: py.trim(),
    java: makeJavaWithHelpers(javaHelpers, javaMain),
    javascript: js.trim(),
  };
}

function makeOopSolutions(
  py: string,
  javaHelpers: string,
  javaMain: string,
  js: string,
) {
  return makeOopTemplates(py, javaHelpers, javaMain, js);
}

export const oopCoreProblems: Problem[] = [
  // =========================================================================
  // PART 3 · MODULE 1: OOP Basics (156–164) — 9 Single-Topic Problems
  // =========================================================================
  {
    id: 156,
    slug: 'oop-student-object',
    title: 'Student Profile Object',
    kind: 'WRITE',
    section: 'OOP',
    module: 'OOP Basics',
    topic: 'Classes & Objects',
    lecture: 1,
    difficulty: 'Easy',
    description:
      'Create a Student class with name, roll number, and GPA attributes and a summary() method. Read one student’s details from input and print "<name> (#<roll>) - GPA: <gpa>" formatted to 2 decimal places.',
    inputFormat: 'Three lines: name (string), roll (integer), gpa (float).',
    outputFormat: 'One line: "<name> (#<roll>) - GPA: <gpa>" with 2 decimal places.',
    templates: makeOopTemplates(
      `class Student:\n    def __init__(self, name, roll, gpa):\n        self.name = name\n        self.roll = roll\n        self.gpa = gpa\n\n    def summary(self):\n        # Return formatted summary string\n        pass\n\nname = input().strip()\nroll = int(input().strip())\ngpa = float(input().strip())\ns = Student(name, roll, gpa)\nprint(s.summary())`,
      `static class Student {\n    String name;\n    int roll;\n    double gpa;\n\n    Student(String name, int roll, double gpa) {\n        this.name = name;\n        this.roll = roll;\n        this.gpa = gpa;\n    }\n\n    String summary() {\n        // Return formatted summary string\n        return "";\n    }\n}`,
      `String name = sc.nextLine().trim();\nint roll = Integer.parseInt(sc.nextLine().trim());\ndouble gpa = Double.parseDouble(sc.nextLine().trim());\nStudent s = new Student(name, roll, gpa);\nSystem.out.println(s.summary());`,
      `class Student {\n  constructor(name, roll, gpa) {\n    this.name = name;\n    this.roll = roll;\n    this.gpa = gpa;\n  }\n  summary() {\n    // Return formatted summary string\n  }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst s = new Student(lines[0].trim(), parseInt(lines[1], 10), parseFloat(lines[2]));\nconsole.log(s.summary());`,
    ),
    solutions: makeOopSolutions(
      `class Student:\n    def __init__(self, name, roll, gpa):\n        self.name = name\n        self.roll = roll\n        self.gpa = gpa\n\n    def summary(self):\n        return f"{self.name} (#{self.roll}) - GPA: {self.gpa:.2f}"\n\nname = input().strip()\nroll = int(input().strip())\ngpa = float(input().strip())\ns = Student(name, roll, gpa)\nprint(s.summary())`,
      `static class Student {\n    String name;\n    int roll;\n    double gpa;\n\n    Student(String name, int roll, double gpa) {\n        this.name = name;\n        this.roll = roll;\n        this.gpa = gpa;\n    }\n\n    String summary() {\n        return String.format("%s (#%d) - GPA: %.2f", name, roll, gpa);\n    }\n}`,
      `String name = sc.nextLine().trim();\nint roll = Integer.parseInt(sc.nextLine().trim());\ndouble gpa = Double.parseDouble(sc.nextLine().trim());\nStudent s = new Student(name, roll, gpa);\nSystem.out.println(s.summary());`,
      `class Student {\n  constructor(name, roll, gpa) {\n    this.name = name;\n    this.roll = roll;\n    this.gpa = gpa;\n  }\n  summary() {\n    return \`\${this.name} (#\${this.roll}) - GPA: \${this.gpa.toFixed(2)}\`;\n  }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst s = new Student(lines[0].trim(), parseInt(lines[1], 10), parseFloat(lines[2]));\nconsole.log(s.summary());`,
    ),
    explanation:
      'A class bundles state (attributes) and behavior (methods). The constructor initializes each new object instance from input values.',
    tests: [
      {input: 'Aarav\n101\n8.5', expected: 'Aarav (#101) - GPA: 8.50'},
      {input: 'Meera\n42\n9.256', expected: 'Meera (#42) - GPA: 9.26'},
      {input: 'Rohan\n7\n7', expected: 'Rohan (#7) - GPA: 7.00', hidden: true},
      {input: 'Priya Sharma\n205\n8.9', expected: 'Priya Sharma (#205) - GPA: 8.90', hidden: true},
    ],
  },
  {
    id: 157,
    slug: 'oop-fan-object',
    title: 'Fan Object State Machine',
    kind: 'WRITE',
    section: 'OOP',
    module: 'OOP Basics',
    topic: 'Object State & Methods',
    lecture: 1,
    difficulty: 'Easy',
    description:
      'Model a Fan object with brand, speed (0 to 5, initially 0), and power state (is_on, initially False). Process Q commands: ON, OFF, SPEED <n> (only sets speed when ON and clamped to 1..5), or STATUS. STATUS prints "<brand> | ON | speed=<speed>" or "<brand> | OFF | speed=0".',
    inputFormat: 'Line 1: brand. Line 2: integer Q. Next Q lines: commands.',
    outputFormat: 'One line per STATUS command.',
    templates: makeOopTemplates(
      `class Fan:\n    def __init__(self, brand):\n        self.brand = brand\n        self.is_on = False\n        self.speed = 0\n\n    def turn_on(self):\n        pass\n\n    def turn_off(self):\n        pass\n\n    def set_speed(self, value):\n        pass\n\n    def status(self):\n        pass\n\nbrand = input().strip()\nq = int(input().strip())\nfan = Fan(brand)\nfor _ in range(q):\n    parts = input().strip().split()\n    cmd = parts[0]\n    # Handle ON, OFF, SPEED, STATUS\n`,
      `static class Fan {\n    String brand;\n    boolean isOn = false;\n    int speed = 0;\n\n    Fan(String brand) {\n        this.brand = brand;\n    }\n\n    void turnOn() {}\n    void turnOff() {}\n    void setSpeed(int value) {}\n    String status() { return ""; }\n}`,
      `String brand = sc.nextLine().trim();\nint q = Integer.parseInt(sc.nextLine().trim());\nFan fan = new Fan(brand);\nfor (int i = 0; i < q; i++) {\n    String[] parts = sc.nextLine().trim().split("\\\\s+");\n    // Handle ON, OFF, SPEED, STATUS\n}`,
      `class Fan {\n  constructor(brand) {\n    this.brand = brand;\n    this.isOn = false;\n    this.speed = 0;\n  }\n  turnOn() {}\n  turnOff() {}\n  setSpeed(value) {}\n  status() {}\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst fan = new Fan(lines[0].trim());\nconst q = parseInt(lines[1], 10);\n// Handle commands\n`,
    ),
    solutions: makeOopSolutions(
      `class Fan:\n    def __init__(self, brand):\n        self.brand = brand\n        self.is_on = False\n        self.speed = 0\n\n    def turn_on(self):\n        self.is_on = True\n        if self.speed == 0:\n            self.speed = 1\n\n    def turn_off(self):\n        self.is_on = False\n        self.speed = 0\n\n    def set_speed(self, value):\n        if self.is_on:\n            self.speed = max(1, min(5, value))\n\n    def status(self):\n        state = "ON" if self.is_on else "OFF"\n        return f"{self.brand} | {state} | speed={self.speed}"\n\nbrand = input().strip()\nq = int(input().strip())\nfan = Fan(brand)\nfor _ in range(q):\n    parts = input().strip().split()\n    cmd = parts[0]\n    if cmd == "ON":\n        fan.turn_on()\n    elif cmd == "OFF":\n        fan.turn_off()\n    elif cmd == "SPEED":\n        fan.set_speed(int(parts[1]))\n    elif cmd == "STATUS":\n        print(fan.status())`,
      `static class Fan {\n    String brand;\n    boolean isOn = false;\n    int speed = 0;\n\n    Fan(String brand) {\n        this.brand = brand;\n    }\n\n    void turnOn() {\n        isOn = true;\n        if (speed == 0) speed = 1;\n    }\n\n    void turnOff() {\n        isOn = false;\n        speed = 0;\n    }\n\n    void setSpeed(int value) {\n        if (isOn) {\n            speed = Math.max(1, Math.min(5, value));\n        }\n    }\n\n    String status() {\n        return brand + " | " + (isOn ? "ON" : "OFF") + " | speed=" + speed;\n    }\n}`,
      `String brand = sc.nextLine().trim();\nint q = Integer.parseInt(sc.nextLine().trim());\nFan fan = new Fan(brand);\nfor (int i = 0; i < q; i++) {\n    String[] parts = sc.nextLine().trim().split("\\\\s+");\n    String cmd = parts[0];\n    if (cmd.equals("ON")) fan.turnOn();\n    else if (cmd.equals("OFF")) fan.turnOff();\n    else if (cmd.equals("SPEED")) fan.setSpeed(Integer.parseInt(parts[1]));\n    else if (cmd.equals("STATUS")) System.out.println(fan.status());\n}`,
      `class Fan {\n  constructor(brand) {\n    this.brand = brand;\n    this.isOn = false;\n    this.speed = 0;\n  }\n  turnOn() {\n    this.isOn = true;\n    if (this.speed === 0) this.speed = 1;\n  }\n  turnOff() {\n    this.isOn = false;\n    this.speed = 0;\n  }\n  setSpeed(value) {\n    if (this.isOn) this.speed = Math.max(1, Math.min(5, value));\n  }\n  status() {\n    return \`\${this.brand} | \${this.isOn ? 'ON' : 'OFF'} | speed=\${this.speed}\`;\n  }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst fan = new Fan(lines[0].trim());\nconst q = parseInt(lines[1], 10);\nfor (let i = 0; i < q; i++) {\n  const parts = lines[2 + i].trim().split(/\\s+/);\n  if (parts[0] === 'ON') fan.turnOn();\n  else if (parts[0] === 'OFF') fan.turnOff();\n  else if (parts[0] === 'SPEED') fan.setSpeed(parseInt(parts[1], 10));\n  else if (parts[0] === 'STATUS') console.log(fan.status());\n}`,
    ),
    explanation:
      'Methods guard object invariants: turning the fan OFF resets speed to 0, turning it ON starts at speed 1 if it was 0, and SPEED updates only while ON.',
    tests: [
      {
        input: 'Usha\n5\nSTATUS\nON\nSPEED 3\nSTATUS\nOFF',
        expected: 'Usha | OFF | speed=0\nUsha | ON | speed=3',
      },
      {
        input: 'Havells\n4\nSPEED 4\nON\nSPEED 9\nSTATUS',
        expected: 'Havells | ON | speed=5',
      },
      {
        input: 'Orient\n5\nON\nSPEED -2\nSTATUS\nOFF\nSTATUS',
        expected: 'Orient | ON | speed=1\nOrient | OFF | speed=0',
        hidden: true,
      },
    ],
  },
  {
    id: 158,
    slug: 'oop-encapsulated-dog',
    title: 'Encapsulated Dog (Getters & Setters)',
    kind: 'WRITE',
    section: 'OOP',
    module: 'OOP Basics',
    topic: 'Encapsulation',
    lecture: 2,
    difficulty: 'Easy',
    description:
      'Build a Dog class with encapsulated name and age fields. Age must be between 0 and 30 inclusive; if an invalid age is passed to the setter, ignore it and print "INVALID AGE". Read initial name and age, then a new age update, and print the final "<name>:<age>".',
    inputFormat: 'Three lines: name, initial age (int), updated age (int).',
    outputFormat: 'Optional "INVALID AGE" line if update is invalid, then "<name>:<age>".',
    templates: makeOopTemplates(
      `class Dog:\n    def __init__(self, name, age):\n        self._name = name\n        self._age = age if 0 <= age <= 30 else 0\n\n    def set_age(self, age):\n        # Validate age in [0, 30]\n        pass\n\n    def get_name(self):\n        return self._name\n\n    def get_age(self):\n        return self._age\n\nname = input().strip()\ninit_age = int(input().strip())\nnew_age = int(input().strip())\nd = Dog(name, init_age)\nd.set_age(new_age)\nprint(f"{d.get_name()}:{d.get_age()}")`,
      `static class Dog {\n    private String name;\n    private int age;\n\n    Dog(String name, int age) {\n        this.name = name;\n        this.age = (age >= 0 && age <= 30) ? age : 0;\n    }\n\n    void setAge(int age) {\n        // Validate age in [0, 30]\n    }\n\n    String getName() { return name; }\n    int getAge() { return age; }\n}`,
      `String name = sc.nextLine().trim();\nint initAge = Integer.parseInt(sc.nextLine().trim());\nint updAge = Integer.parseInt(sc.nextLine().trim());\nDog d = new Dog(name, initAge);\nd.setAge(updAge);\nSystem.out.println(d.getName() + ":" + d.getAge());`,
      `class Dog {\n  constructor(name, age) {\n    this._name = name;\n    this._age = age >= 0 && age <= 30 ? age : 0;\n  }\n  setAge(age) {\n    // Validate age in [0, 30]\n  }\n  getName() { return this._name; }\n  getAge() { return this._age; }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst d = new Dog(lines[0].trim(), parseInt(lines[1], 10));\nd.setAge(parseInt(lines[2], 10));\nconsole.log(d.getName() + ':' + d.getAge());`,
    ),
    solutions: makeOopSolutions(
      `class Dog:\n    def __init__(self, name, age):\n        self._name = name\n        self._age = age if 0 <= age <= 30 else 0\n\n    def set_age(self, age):\n        if 0 <= age <= 30:\n            self._age = age\n        else:\n            print("INVALID AGE")\n\n    def get_name(self):\n        return self._name\n\n    def get_age(self):\n        return self._age\n\nname = input().strip()\ninit_age = int(input().strip())\nupd_age = int(input().strip())\nd = Dog(name, init_age)\nd.set_age(upd_age)\nprint(f"{d.get_name()}:{d.get_age()}")`,
      `static class Dog {\n    private String name;\n    private int age;\n\n    Dog(String name, int age) {\n        this.name = name;\n        this.age = (age >= 0 && age <= 30) ? age : 0;\n    }\n\n    void setAge(int age) {\n        if (age >= 0 && age <= 30) {\n            this.age = age;\n        } else {\n            System.out.println("INVALID AGE");\n        }\n    }\n\n    String getName() { return name; }\n    int getAge() { return age; }\n}`,
      `String name = sc.nextLine().trim();\nint initAge = Integer.parseInt(sc.nextLine().trim());\nint updAge = Integer.parseInt(sc.nextLine().trim());\nDog d = new Dog(name, initAge);\nd.setAge(updAge);\nSystem.out.println(d.getName() + ":" + d.getAge());`,
      `class Dog {\n  constructor(name, age) {\n    this._name = name;\n    this._age = age >= 0 && age <= 30 ? age : 0;\n  }\n  setAge(age) {\n    if (age >= 0 && age <= 30) {\n      this._age = age;\n    } else {\n      console.log('INVALID AGE');\n    }\n  }\n  getName() { return this._name; }\n  getAge() { return this._age; }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst d = new Dog(lines[0].trim(), parseInt(lines[1], 10));\nd.setAge(parseInt(lines[2], 10));\nconsole.log(d.getName() + ':' + d.getAge());`,
    ),
    explanation:
      'Encapsulation protects internal state by requiring updates to pass through validated setter methods instead of raw field assignment.',
    tests: [
      {input: 'Buddy\n3\n5', expected: 'Buddy:5'},
      {input: 'Rocky\n4\n-2', expected: 'INVALID AGE\nRocky:4'},
      {input: 'Bruno\n10\n31', expected: 'INVALID AGE\nBruno:10', hidden: true},
      {input: 'Luna\n2\n0', expected: 'Luna:0', hidden: true},
    ],
  },
  {
    id: 159,
    slug: 'oop-bank-account',
    title: 'BankAccount Deposit & Withdraw',
    kind: 'WRITE',
    section: 'OOP',
    module: 'OOP Basics',
    topic: 'Encapsulation',
    lecture: 2,
    difficulty: 'Easy',
    description:
      'Implement a BankAccount class keeping balance private. Handle Q transactions: DEPOSIT <amt> (adds if amt > 0), WITHDRAW <amt> (subtracts if 0 < amt <= balance, otherwise prints "INSUFFICIENT FUNDS"), and BALANCE (prints current balance).',
    inputFormat: 'Line 1: initial balance (int). Line 2: Q. Next Q lines: commands.',
    outputFormat: 'Outputs for WITHDRAW failures and BALANCE commands.',
    templates: makeOopTemplates(
      `class BankAccount:\n    def __init__(self, balance):\n        self._balance = balance\n\n    def deposit(self, amount):\n        pass\n\n    def withdraw(self, amount):\n        pass\n\n    def get_balance(self):\n        return self._balance\n\nbal = int(input().strip())\nq = int(input().strip())\nacc = BankAccount(bal)\nfor _ in range(q):\n    parts = input().strip().split()\n    # Process DEPOSIT, WITHDRAW, BALANCE\n`,
      `static class BankAccount {\n    private int balance;\n    BankAccount(int balance) { this.balance = balance; }\n    void deposit(int amount) {}\n    void withdraw(int amount) {}\n    int getBalance() { return balance; }\n}`,
      `int bal = Integer.parseInt(sc.nextLine().trim());\nint q = Integer.parseInt(sc.nextLine().trim());\nBankAccount acc = new BankAccount(bal);\nfor (int i = 0; i < q; i++) {\n    String[] parts = sc.nextLine().trim().split("\\\\s+");\n    // Process commands\n}`,
      `class BankAccount {\n  constructor(balance) { this._balance = balance; }\n  deposit(amount) {}\n  withdraw(amount) {}\n  getBalance() { return this._balance; }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst acc = new BankAccount(parseInt(lines[0], 10));\n// Process commands\n`,
    ),
    solutions: makeOopSolutions(
      `class BankAccount:\n    def __init__(self, balance):\n        self._balance = balance\n\n    def deposit(self, amount):\n        if amount > 0:\n            self._balance += amount\n\n    def withdraw(self, amount):\n        if 0 < amount <= self._balance:\n            self._balance -= amount\n        else:\n            print("INSUFFICIENT FUNDS")\n\n    def get_balance(self):\n        return self._balance\n\nbal = int(input().strip())\nq = int(input().strip())\nacc = BankAccount(bal)\nfor _ in range(q):\n    parts = input().strip().split()\n    cmd = parts[0]\n    if cmd == "DEPOSIT":\n        acc.deposit(int(parts[1]))\n    elif cmd == "WITHDRAW":\n        acc.withdraw(int(parts[1]))\n    elif cmd == "BALANCE":\n        print(acc.get_balance())`,
      `static class BankAccount {\n    private int balance;\n    BankAccount(int balance) { this.balance = balance; }\n    void deposit(int amount) {\n        if (amount > 0) balance += amount;\n    }\n    void withdraw(int amount) {\n        if (amount > 0 && amount <= balance) balance -= amount;\n        else System.out.println("INSUFFICIENT FUNDS");\n    }\n    int getBalance() { return balance; }\n}`,
      `int bal = Integer.parseInt(sc.nextLine().trim());\nint q = Integer.parseInt(sc.nextLine().trim());\nBankAccount acc = new BankAccount(bal);\nfor (int i = 0; i < q; i++) {\n    String[] parts = sc.nextLine().trim().split("\\\\s+");\n    String cmd = parts[0];\n    if (cmd.equals("DEPOSIT")) acc.deposit(Integer.parseInt(parts[1]));\n    else if (cmd.equals("WITHDRAW")) acc.withdraw(Integer.parseInt(parts[1]));\n    else if (cmd.equals("BALANCE")) System.out.println(acc.getBalance());\n}`,
      `class BankAccount {\n  constructor(balance) { this._balance = balance; }\n  deposit(amount) {\n    if (amount > 0) this._balance += amount;\n  }\n  withdraw(amount) {\n    if (amount > 0 && amount <= this._balance) this._balance -= amount;\n    else console.log('INSUFFICIENT FUNDS');\n  }\n  getBalance() { return this._balance; }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst acc = new BankAccount(parseInt(lines[0], 10));\nconst q = parseInt(lines[1], 10);\nfor (let i = 0; i < q; i++) {\n  const parts = lines[2 + i].trim().split(/\\s+/);\n  if (parts[0] === 'DEPOSIT') acc.deposit(parseInt(parts[1], 10));\n  else if (parts[0] === 'WITHDRAW') acc.withdraw(parseInt(parts[1], 10));\n  else if (parts[0] === 'BALANCE') console.log(acc.getBalance());\n}`,
    ),
    explanation:
      'Keep the account balance encapsulated behind deposit() and withdraw() methods so withdrawals cannot push the balance negative.',
    tests: [
      {
        input: '1000\n4\nDEPOSIT 500\nWITHDRAW 300\nWITHDRAW 2000\nBALANCE',
        expected: 'INSUFFICIENT FUNDS\n1200',
      },
      {
        input: '100\n3\nWITHDRAW 100\nBALANCE\nWITHDRAW 1',
        expected: '0\nINSUFFICIENT FUNDS',
      },
      {
        input: '50\n3\nDEPOSIT -10\nDEPOSIT 25\nBALANCE',
        expected: '75',
        hidden: true,
      },
    ],
  },
  {
    id: 160,
    slug: 'oop-shadowing-this-self',
    title: 'Shadowing & this / self Keyword',
    kind: 'WRITE',
    section: 'OOP',
    module: 'OOP Basics',
    topic: 'Shadowing & this/self',
    lecture: 2,
    difficulty: 'Easy',
    description:
      'Define a Box class with width, height, and depth. Use constructor and setter parameter names that match the field names (shadowing problem), resolved properly with self (Python) or this (Java/JavaScript). Read initial dimensions and a new width, then print the volume.',
    inputFormat: 'Line 1: width height depth. Line 2: updated width.',
    outputFormat: 'One integer: volume after updating width.',
    templates: makeOopTemplates(
      `class Box:\n    def __init__(self, width, height, depth):\n        # Resolve shadowing with self\n        pass\n\n    def set_width(self, width):\n        pass\n\n    def volume(self):\n        return self.width * self.height * self.depth\n\nw, h, d = map(int, input().split())\nuw = int(input().strip())\nbox = Box(w, h, d)\nbox.set_width(uw)\nprint(box.volume())`,
      `static class Box {\n    int width, height, depth;\n    Box(int width, int height, int depth) {\n        // Resolve shadowing with this\n    }\n    void setWidth(int width) {}\n    int volume() { return width * height * depth; }\n}`,
      `int w = sc.nextInt(), h = sc.nextInt(), d = sc.nextInt();\nint uw = sc.nextInt();\nBox box = new Box(w, h, d);\nbox.setWidth(uw);\nSystem.out.println(box.volume());`,
      `class Box {\n  constructor(width, height, depth) {\n    // Resolve shadowing with this\n  }\n  setWidth(width) {}\n  volume() { return this.width * this.height * this.depth; }\n}\nconst tokens = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst box = new Box(tokens[0], tokens[1], tokens[2]);\nbox.setWidth(tokens[3]);\nconsole.log(box.volume());`,
    ),
    solutions: makeOopSolutions(
      `class Box:\n    def __init__(self, width, height, depth):\n        self.width = width\n        self.height = height\n        self.depth = depth\n\n    def set_width(self, width):\n        self.width = width\n\n    def volume(self):\n        return self.width * self.height * self.depth\n\nw, h, d = map(int, input().split())\nuw = int(input().strip())\nbox = Box(w, h, d)\nbox.set_width(uw)\nprint(box.volume())`,
      `static class Box {\n    int width, height, depth;\n    Box(int width, int height, int depth) {\n        this.width = width;\n        this.height = height;\n        this.depth = depth;\n    }\n    void setWidth(int width) {\n        this.width = width;\n    }\n    int volume() { return width * height * depth; }\n}`,
      `int w = sc.nextInt(), h = sc.nextInt(), d = sc.nextInt();\nint uw = sc.nextInt();\nBox box = new Box(w, h, d);\nbox.setWidth(uw);\nSystem.out.println(box.volume());`,
      `class Box {\n  constructor(width, height, depth) {\n    this.width = width;\n    this.height = height;\n    this.depth = depth;\n  }\n  setWidth(width) {\n    this.width = width;\n  }\n  volume() { return this.width * this.height * this.depth; }\n}\nconst tokens = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst box = new Box(tokens[0], tokens[1], tokens[2]);\nbox.setWidth(tokens[3]);\nconsole.log(box.volume());`,
    ),
    explanation:
      'When a parameter has the same name as an instance field, it shadows the field inside the method. Prefixing with this. (Java/JS) or self. (Python) targets the instance attribute.',
    tests: [
      {input: '2 3 4\n5', expected: '60'},
      {input: '10 2 3\n1', expected: '6'},
      {input: '4 4 4\n6', expected: '96', hidden: true},
    ],
  },
  {
    id: 161,
    slug: 'oop-default-param-ctor',
    title: 'Default & Parameterized Constructor',
    kind: 'WRITE',
    section: 'OOP',
    module: 'OOP Basics',
    topic: 'Constructors',
    lecture: 2,
    difficulty: 'Easy',
    description:
      'Create a Point class supporting a default constructor (0, 0) and a parameterized constructor (x, y). If input is "DEFAULT", construct with no args; if input is two integers "x y", construct with those coordinates. Print "(<x>, <y>)".',
    inputFormat: 'Either "DEFAULT" or two space-separated integers x y.',
    outputFormat: 'One line: "(<x>, <y>)".',
    templates: makeOopTemplates(
      `class Point:\n    def __init__(self, x=0, y=0):\n        self.x = x\n        self.y = y\n\nline = input().strip()\n# Create Point using default or parameterized call\n`,
      `static class Point {\n    int x, y;\n    Point() { this.x = 0; this.y = 0; }\n    Point(int x, int y) { this.x = x; this.y = y; }\n}`,
      `String line = sc.nextLine().trim();\n// Create Point using default or parameterized constructor`,
      `class Point {\n  constructor(x = 0, y = 0) {\n    this.x = x;\n    this.y = y;\n  }\n}\nconst line = require('fs').readFileSync(0, 'utf8').trim();\n// Create Point\n`,
    ),
    solutions: makeOopSolutions(
      `class Point:\n    def __init__(self, x=0, y=0):\n        self.x = x\n        self.y = y\n\nline = input().strip()\nif line == "DEFAULT":\n    p = Point()\nelse:\n    x, y = map(int, line.split())\n    p = Point(x, y)\nprint(f"({p.x}, {p.y})")`,
      `static class Point {\n    int x, y;\n    Point() {\n        this.x = 0;\n        this.y = 0;\n    }\n    Point(int x, int y) {\n        this.x = x;\n        this.y = y;\n    }\n}`,
      `String line = sc.nextLine().trim();\nPoint p;\nif (line.equals("DEFAULT")) {\n    p = new Point();\n} else {\n    String[] parts = line.split("\\\\s+");\n    p = new Point(Integer.parseInt(parts[0]), Integer.parseInt(parts[1]));\n}\nSystem.out.println("(" + p.x + ", " + p.y + ")");`,
      `class Point {\n  constructor(x = 0, y = 0) {\n    this.x = x;\n    this.y = y;\n  }\n}\nconst line = require('fs').readFileSync(0, 'utf8').trim();\nlet p;\nif (line === 'DEFAULT') {\n  p = new Point();\n} else {\n  const [x, y] = line.split(/\\s+/).map(Number);\n  p = new Point(x, y);\n}\nconsole.log(\`(\${p.x}, \${p.y})\`);`,
    ),
    explanation:
      'Java supports separate zero-arg and two-arg constructors, while Python and JavaScript use default parameter values in a single constructor.',
    tests: [
      {input: 'DEFAULT', expected: '(0, 0)'},
      {input: '4 -7', expected: '(4, -7)'},
      {input: '12 9', expected: '(12, 9)', hidden: true},
    ],
  },
  {
    id: 162,
    slug: 'oop-constructor-overloading',
    title: 'Constructor Overloading (Rectangle)',
    kind: 'WRITE',
    section: 'OOP',
    module: 'OOP Basics',
    topic: 'Constructor Overloading',
    lecture: 2,
    difficulty: 'Easy',
    description:
      'Create a Rectangle class that can be created in 3 ways: 0 values (1x1 unit square), 1 value s (square s x s), or 2 values w h (rectangle w x h). Print its area.',
    inputFormat: 'One line: empty, or "NONE" for 0 args, or 1 integer, or 2 integers.',
    outputFormat: 'One integer: area.',
    templates: makeOopTemplates(
      `class Rectangle:\n    def __init__(self, w=1, h=None):\n        # If h is None, treat as square (w x w)\n        pass\n\n    def area(self):\n        return self.w * self.h\n\nline = input().strip()\n# Instantiate Rectangle and print area\n`,
      `static class Rectangle {\n    int w, h;\n    Rectangle() { this(1, 1); }\n    Rectangle(int s) { this(s, s); }\n    Rectangle(int w, int h) { this.w = w; this.h = h; }\n    int area() { return w * h; }\n}`,
      `String line = sc.nextLine().trim();\n// Instantiate Rectangle and print area`,
      `class Rectangle {\n  constructor(w = 1, h = w) {\n    this.w = w;\n    this.h = h;\n  }\n  area() { return this.w * this.h; }\n}\nconst line = require('fs').readFileSync(0, 'utf8').trim();\n// Instantiate Rectangle and print area\n`,
    ),
    solutions: makeOopSolutions(
      `class Rectangle:\n    def __init__(self, w=1, h=None):\n        self.w = w\n        self.h = w if h is None else h\n\n    def area(self):\n        return self.w * self.h\n\nline = input().strip()\nif line == "NONE":\n    r = Rectangle()\nelse:\n    nums = list(map(int, line.split()))\n    if len(nums) == 1:\n        r = Rectangle(nums[0])\n    else:\n        r = Rectangle(nums[0], nums[1])\nprint(r.area())`,
      `static class Rectangle {\n    int w, h;\n    Rectangle() { this.w = 1; this.h = 1; }\n    Rectangle(int s) { this.w = s; this.h = s; }\n    Rectangle(int w, int h) { this.w = w; this.h = h; }\n    int area() { return w * h; }\n}`,
      `String line = sc.nextLine().trim();\nRectangle r;\nif (line.equals("NONE")) {\n    r = new Rectangle();\n} else {\n    String[] p = line.split("\\\\s+");\n    if (p.length == 1) r = new Rectangle(Integer.parseInt(p[0]));\n    else r = new Rectangle(Integer.parseInt(p[0]), Integer.parseInt(p[1]));\n}\nSystem.out.println(r.area());`,
      `class Rectangle {\n  constructor(w = 1, h = w) {\n    this.w = w;\n    this.h = h;\n  }\n  area() { return this.w * this.h; }\n}\nconst line = require('fs').readFileSync(0, 'utf8').trim();\nlet r;\nif (line === 'NONE') r = new Rectangle();\nelse {\n  const nums = line.split(/\\s+/).map(Number);\n  r = nums.length === 1 ? new Rectangle(nums[0]) : new Rectangle(nums[0], nums[1]);\n}\nconsole.log(r.area());`,
    ),
    explanation:
      'Constructor overloading lets callers create an object with different argument counts—unit square (0), square (1), or general rectangle (2).',
    tests: [
      {input: 'NONE', expected: '1'},
      {input: '6', expected: '36'},
      {input: '4 7', expected: '28'},
      {input: '12', expected: '144', hidden: true},
    ],
  },
  {
    id: 163,
    slug: 'oop-constructor-chaining',
    title: 'Constructor Chaining (Employee)',
    kind: 'WRITE',
    section: 'OOP',
    module: 'OOP Basics',
    topic: 'Constructor Chaining',
    lecture: 2,
    difficulty: 'Easy',
    description:
      'Design an Employee class with chained defaults: missing department defaults to "General", and missing salary defaults to 30000. Read 1, 2, or 3 comma-separated fields and print "<name> | <dept> | <salary>".',
    inputFormat: 'One line: name[,dept[,salary]].',
    outputFormat: 'One line: "<name> | <dept> | <salary>".',
    templates: makeOopTemplates(
      `class Employee:\n    def __init__(self, name, dept="General", salary=30000):\n        self.name = name\n        self.dept = dept\n        self.salary = salary\n\n    def info(self):\n        return f"{self.name} | {self.dept} | {self.salary}"\n\nparts = [p.strip() for p in input().strip().split(",")]\n# Construct Employee using chained defaults\n`,
      `static class Employee {\n    String name, dept;\n    int salary;\n    Employee(String name) { this.name = name; this.dept = "General"; this.salary = 30000; }\n    Employee(String name, String dept) { this.name = name; this.dept = dept; this.salary = 30000; }\n    Employee(String name, String dept, int salary) { this.name = name; this.dept = dept; this.salary = salary; }\n    String info() { return name + " | " + dept + " | " + salary; }\n}`,
      `String[] parts = sc.nextLine().trim().split(",");\n// Construct Employee and print info()`,
      `class Employee {\n  constructor(name, dept = 'General', salary = 30000) {\n    this.name = name;\n    this.dept = dept;\n    this.salary = salary;\n  }\n  info() { return \`\${this.name} | \${this.dept} | \${this.salary}\`; }\n}\nconst parts = require('fs').readFileSync(0, 'utf8').trim().split(',').map((p) => p.trim());\n// Construct Employee\n`,
    ),
    solutions: makeOopSolutions(
      `class Employee:\n    def __init__(self, name, dept="General", salary=30000):\n        self.name = name\n        self.dept = dept\n        self.salary = salary\n\n    def info(self):\n        return f"{self.name} | {self.dept} | {self.salary}"\n\nparts = [p.strip() for p in input().strip().split(",")]\nif len(parts) == 1:\n    e = Employee(parts[0])\nelif len(parts) == 2:\n    e = Employee(parts[0], parts[1])\nelse:\n    e = Employee(parts[0], parts[1], int(parts[2]))\nprint(e.info())`,
      `static class Employee {\n    String name, dept;\n    int salary;\n    Employee(String name) {\n        this.name = name;\n        this.dept = "General";\n        this.salary = 30000;\n    }\n    Employee(String name, String dept) {\n        this.name = name;\n        this.dept = dept;\n        this.salary = 30000;\n    }\n    Employee(String name, String dept, int salary) {\n        this.name = name;\n        this.dept = dept;\n        this.salary = salary;\n    }\n    String info() { return name + " | " + dept + " | " + salary; }\n}`,
      `String[] parts = sc.nextLine().trim().split(",");\nEmployee e;\nif (parts.length == 1) e = new Employee(parts[0].trim());\nelse if (parts.length == 2) e = new Employee(parts[0].trim(), parts[1].trim());\nelse e = new Employee(parts[0].trim(), parts[1].trim(), Integer.parseInt(parts[2].trim()));\nSystem.out.println(e.info());`,
      `class Employee {\n  constructor(name, dept = 'General', salary = 30000) {\n    this.name = name;\n    this.dept = dept;\n    this.salary = salary;\n  }\n  info() { return \`\${this.name} | \${this.dept} | \${this.salary}\`; }\n}\nconst parts = require('fs').readFileSync(0, 'utf8').trim().split(',').map((p) => p.trim());\nconst e = parts.length === 1\n  ? new Employee(parts[0])\n  : parts.length === 2\n    ? new Employee(parts[0], parts[1])\n    : new Employee(parts[0], parts[1], parseInt(parts[2], 10));\nconsole.log(e.info());`,
    ),
    explanation:
      'Chained constructors avoid duplicating initialization logic by delegating simpler overloads to the full constructor with sensible default values.',
    tests: [
      {input: 'Ananya', expected: 'Ananya | General | 30000'},
      {input: 'Kabir,Engineering', expected: 'Kabir | Engineering | 30000'},
      {input: 'Neha,Design,55000', expected: 'Neha | Design | 55000'},
      {input: 'Vikram,Sales,42000', expected: 'Vikram | Sales | 42000', hidden: true},
    ],
  },
  {
    id: 164,
    slug: 'oop-immutable-value-record',
    title: 'Immutable Record / Value Object',
    kind: 'WRITE',
    section: 'OOP',
    module: 'OOP Basics',
    topic: 'Records & Immutability',
    lecture: 2,
    difficulty: 'Easy',
    description:
      'Create an immutable Book value object with title, author, and year. Print its formatted string "Book[title=<title>, author=<author>, year=<year>]".',
    inputFormat: 'Three lines: title, author, year (int).',
    outputFormat: 'One line: "Book[title=<title>, author=<author>, year=<year>]".',
    templates: makeOopTemplates(
      `class Book:\n    def __init__(self, title, author, year):\n        self._title = title\n        self._author = author\n        self._year = year\n\n    def __str__(self):\n        # Return formatted Book[...] representation\n        pass\n\ntitle = input().strip()\nauthor = input().strip()\nyear = int(input().strip())\nb = Book(title, author, year)\nprint(str(b))`,
      `static class Book {\n    private final String title;\n    private final String author;\n    private final int year;\n    Book(String title, String author, int year) {\n        this.title = title;\n        this.author = author;\n        this.year = year;\n    }\n    String format() { return ""; }\n}`,
      `String title = sc.nextLine().trim();\nString author = sc.nextLine().trim();\nint year = Integer.parseInt(sc.nextLine().trim());\nBook b = new Book(title, author, year);\nSystem.out.println(b.format());`,
      `class Book {\n  constructor(title, author, year) {\n    this.title = title;\n    this.author = author;\n    this.year = year;\n    Object.freeze(this);\n  }\n  toString() {\n    // Return formatted Book[...] string\n  }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst b = new Book(lines[0].trim(), lines[1].trim(), parseInt(lines[2], 10));\nconsole.log(b.toString());`,
    ),
    solutions: makeOopSolutions(
      `class Book:\n    def __init__(self, title, author, year):\n        self._title = title\n        self._author = author\n        self._year = year\n\n    def __str__(self):\n        return f"Book[title={self._title}, author={self._author}, year={self._year}]"\n\ntitle = input().strip()\nauthor = input().strip()\nyear = int(input().strip())\nb = Book(title, author, year)\nprint(str(b))`,
      `static class Book {\n    private final String title;\n    private final String author;\n    private final int year;\n    Book(String title, String author, int year) {\n        this.title = title;\n        this.author = author;\n        this.year = year;\n    }\n    String format() {\n        return "Book[title=" + title + ", author=" + author + ", year=" + year + "]";\n    }\n}`,
      `String title = sc.nextLine().trim();\nString author = sc.nextLine().trim();\nint year = Integer.parseInt(sc.nextLine().trim());\nBook b = new Book(title, author, year);\nSystem.out.println(b.format());`,
      `class Book {\n  constructor(title, author, year) {\n    this.title = title;\n    this.author = author;\n    this.year = year;\n    Object.freeze(this);\n  }\n  toString() {\n    return \`Book[title=\${this.title}, author=\${this.author}, year=\${this.year}]\`;\n  }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst b = new Book(lines[0].trim(), lines[1].trim(), parseInt(lines[2], 10));\nconsole.log(b.toString());`,
    ),
    explanation:
      'Value objects / records hold immutable data using final fields (Java), Object.freeze (JS), or read-only private attributes (Python), plus a canonical string representation.',
    tests: [
      {
        input: 'Clean Code\nRobert Martin\n2008',
        expected: 'Book[title=Clean Code, author=Robert Martin, year=2008]',
      },
      {
        input: 'Dune\nFrank Herbert\n1965',
        expected: 'Book[title=Dune, author=Frank Herbert, year=1965]',
      },
      {
        input: '1984\nGeorge Orwell\n1949',
        expected: 'Book[title=1984, author=George Orwell, year=1949]',
        hidden: true,
      },
    ],
  },

  // =========================================================================
  // PART 3 · MODULE 2: Static & Class Members (165–169) — 5 Single-Topic Problems
  // =========================================================================
  {
    id: 165,
    slug: 'oop-class-vs-instance-var',
    title: 'Class Variable vs Instance Variable',
    kind: 'WRITE',
    section: 'OOP',
    module: 'Static & Class Members',
    topic: 'Instance & Class Vars',
    lecture: 3,
    difficulty: 'Easy',
    description:
      'Define a Product class with a shared class/static variable tax_rate (in percent) and instance variables name and price. Read the shared tax_rate, then N products, and print each "<name>: <final_price>" rounded to 2 decimals.',
    inputFormat: 'Line 1: tax_rate (float). Line 2: N. Next N lines: "<name> <price>".',
    outputFormat: 'N lines: "<name>: <final_price>" with 2 decimal places.',
    templates: makeOopTemplates(
      `class Product:\n    tax_rate = 0.0\n\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n\n    def final_price(self):\n        # Apply Product.tax_rate\n        pass\n\nProduct.tax_rate = float(input().strip())\nn = int(input().strip())\nfor _ in range(n):\n    name, price = input().split()\n    p = Product(name, float(price))\n    print(f"{p.name}: {p.final_price():.2f}")`,
      `static class Product {\n    static double taxRate = 0.0;\n    String name;\n    double price;\n    Product(String name, double price) {\n        this.name = name;\n        this.price = price;\n    }\n    double finalPrice() {\n        return price;\n    }\n}`,
      `Product.taxRate = Double.parseDouble(sc.nextLine().trim());\nint n = Integer.parseInt(sc.nextLine().trim());\nfor (int i = 0; i < n; i++) {\n    String[] p = sc.nextLine().trim().split("\\\\s+");\n    Product prod = new Product(p[0], Double.parseDouble(p[1]));\n    System.out.printf("%s: %.2f%n", prod.name, prod.finalPrice());\n}`,
      `class Product {\n  static taxRate = 0;\n  constructor(name, price) {\n    this.name = name;\n    this.price = price;\n  }\n  finalPrice() {\n    return this.price;\n  }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nProduct.taxRate = parseFloat(lines[0]);\nconst n = parseInt(lines[1], 10);\n// Print each final price\n`,
    ),
    solutions: makeOopSolutions(
      `class Product:\n    tax_rate = 0.0\n\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n\n    def final_price(self):\n        return self.price * (1.0 + Product.tax_rate / 100.0)\n\nProduct.tax_rate = float(input().strip())\nn = int(input().strip())\nfor _ in range(n):\n    name, price = input().split()\n    p = Product(name, float(price))\n    print(f"{p.name}: {p.final_price():.2f}")`,
      `static class Product {\n    static double taxRate = 0.0;\n    String name;\n    double price;\n    Product(String name, double price) {\n        this.name = name;\n        this.price = price;\n    }\n    double finalPrice() {\n        return price * (1.0 + taxRate / 100.0);\n    }\n}`,
      `Product.taxRate = Double.parseDouble(sc.nextLine().trim());\nint n = Integer.parseInt(sc.nextLine().trim());\nfor (int i = 0; i < n; i++) {\n    String[] p = sc.nextLine().trim().split("\\\\s+");\n    Product prod = new Product(p[0], Double.parseDouble(p[1]));\n    System.out.println(prod.name + ": " + String.format("%.2f", prod.finalPrice()));\n}`,
      `class Product {\n  static taxRate = 0;\n  constructor(name, price) {\n    this.name = name;\n    this.price = price;\n  }\n  finalPrice() {\n    return this.price * (1 + Product.taxRate / 100);\n  }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nProduct.taxRate = parseFloat(lines[0]);\nconst n = parseInt(lines[1], 10);\nfor (let i = 0; i < n; i++) {\n  const [name, price] = lines[2 + i].trim().split(/\\s+/);\n  const prod = new Product(name, parseFloat(price));\n  console.log(\`\${prod.name}: \${prod.finalPrice().toFixed(2)}\`);\n}`,
    ),
    explanation:
      'A class/static variable is shared across every instance of the class, so updating Product.tax_rate automatically affects all Product objects.',
    tests: [
      {input: '18\n2\nBook 100\nPen 50', expected: 'Book: 118.00\nPen: 59.00'},
      {input: '10\n2\nTea 200\nCup 40', expected: 'Tea: 220.00\nCup: 44.00'},
      {input: '0\n1\nNotebook 75', expected: 'Notebook: 75.00', hidden: true},
    ],
  },
  {
    id: 166,
    slug: 'oop-object-counter',
    title: 'Static Object Counter',
    kind: 'WRITE',
    section: 'OOP',
    module: 'Static & Class Members',
    topic: 'Object Counting',
    lecture: 3,
    difficulty: 'Easy',
    description:
      'Create a User class with a static/class counter that increments inside the constructor every time a new User is created. Read N usernames, create N objects, and print "Total users: <count>".',
    inputFormat: 'Line 1: N. Next N lines: usernames.',
    outputFormat: 'One line: "Total users: <count>".',
    templates: makeOopTemplates(
      `class User:\n    count = 0\n\n    def __init__(self, username):\n        self.username = username\n        # Increment User.count\n\nn = int(input().strip())\nfor _ in range(n):\n    u = User(input().strip())\nprint(f"Total users: {User.count}")`,
      `static class User {\n    static int count = 0;\n    String username;\n    User(String username) {\n        this.username = username;\n        // Increment count\n    }\n}`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nfor (int i = 0; i < n; i++) {\n    new User(sc.nextLine().trim());\n}\nSystem.out.println("Total users: " + User.count);`,
      `class User {\n  static count = 0;\n  constructor(username) {\n    this.username = username;\n    // Increment User.count\n  }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst n = parseInt(lines[0], 10);\nfor (let i = 0; i < n; i++) new User(lines[1 + i]);\nconsole.log('Total users: ' + User.count);`,
    ),
    solutions: makeOopSolutions(
      `class User:\n    count = 0\n\n    def __init__(self, username):\n        self.username = username\n        User.count += 1\n\nn = int(input().strip())\nfor _ in range(n):\n    User(input().strip())\nprint(f"Total users: {User.count}")`,
      `static class User {\n    static int count = 0;\n    String username;\n    User(String username) {\n        this.username = username;\n        User.count++;\n    }\n}`,
      `User.count = 0;\nint n = Integer.parseInt(sc.nextLine().trim());\nfor (int i = 0; i < n; i++) {\n    new User(sc.nextLine().trim());\n}\nSystem.out.println("Total users: " + User.count);`,
      `class User {\n  static count = 0;\n  constructor(username) {\n    this.username = username;\n    User.count++;\n  }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst n = parseInt(lines[0], 10);\nfor (let i = 0; i < n; i++) new User(lines[1 + i]);\nconsole.log('Total users: ' + User.count);`,
    ),
    explanation:
      'Storing the counter as a class/static field ensures there is exactly one shared counter incremented by each constructor call.',
    tests: [
      {input: '3\nalice\nbob\ncharlie', expected: 'Total users: 3'},
      {input: '1\nadmin', expected: 'Total users: 1'},
      {input: '0', expected: 'Total users: 0', hidden: true},
    ],
  },
  {
    id: 167,
    slug: 'oop-static-utility-method',
    title: 'Static Utility Method (TempConverter)',
    kind: 'WRITE',
    section: 'OOP',
    module: 'Static & Class Members',
    topic: 'Static Methods',
    lecture: 3,
    difficulty: 'Easy',
    description:
      'Implement a TempConverter class with two static methods: c_to_f(c) and f_to_c(f). Read a mode ("C2F" or "F2C") and a temperature value, and print the converted value to 2 decimal places without instantiating the class.',
    inputFormat: 'One line: "<mode> <value>".',
    outputFormat: 'One line: converted temperature formatted to 2 decimals.',
    templates: makeOopTemplates(
      `class TempConverter:\n    @staticmethod\n    def c_to_f(c):\n        return c * 9 / 5 + 32\n\n    @staticmethod\n    def f_to_c(f):\n        return (f - 32) * 5 / 9\n\nmode, val = input().split()\n# Call static method on TempConverter\n`,
      `static class TempConverter {\n    static double cToF(double c) { return c * 9.0 / 5.0 + 32.0; }\n    static double fToC(double f) { return (f - 32.0) * 5.0 / 9.0; }\n}`,
      `String mode = sc.next();\ndouble val = sc.nextDouble();\n// Call static method on TempConverter`,
      `class TempConverter {\n  static cToF(c) { return c * 9 / 5 + 32; }\n  static fToC(f) { return (f - 32) * 5 / 9; }\n}\nconst [mode, valStr] = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Call static method\n`,
    ),
    solutions: makeOopSolutions(
      `class TempConverter:\n    @staticmethod\n    def c_to_f(c):\n        return c * 9 / 5 + 32\n\n    @staticmethod\n    def f_to_c(f):\n        return (f - 32) * 5 / 9\n\nmode, val = input().split()\nv = float(val)\nres = TempConverter.c_to_f(v) if mode == "C2F" else TempConverter.f_to_c(v)\nprint(f"{res:.2f}")`,
      `static class TempConverter {\n    static double cToF(double c) { return c * 9.0 / 5.0 + 32.0; }\n    static double fToC(double f) { return (f - 32.0) * 5.0 / 9.0; }\n}`,
      `String mode = sc.next();\ndouble val = sc.nextDouble();\ndouble res = mode.equals("C2F") ? TempConverter.cToF(val) : TempConverter.fToC(val);\nSystem.out.println(String.format("%.2f", res));`,
      `class TempConverter {\n  static cToF(c) { return c * 9 / 5 + 32; }\n  static fToC(f) { return (f - 32) * 5 / 9; }\n}\nconst [mode, valStr] = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/);\nconst v = parseFloat(valStr);\nconst res = mode === 'C2F' ? TempConverter.cToF(v) : TempConverter.fToC(v);\nconsole.log(res.toFixed(2));`,
    ),
    explanation:
      'Static methods belong to the class itself and do not depend on instance state, making them ideal for pure helper utilities.',
    tests: [
      {input: 'C2F 0', expected: '32.00'},
      {input: 'C2F 100', expected: '212.00'},
      {input: 'F2C 98.6', expected: '37.00'},
      {input: 'F2C 32', expected: '0.00', hidden: true},
    ],
  },
  {
    id: 168,
    slug: 'oop-farmer-loan-application',
    title: 'Farmer Loan Application (Static Rate)',
    kind: 'WRITE',
    section: 'OOP',
    module: 'Static & Class Members',
    topic: 'Static Business Rule',
    lecture: 3,
    difficulty: 'Easy',
    description:
      'Implement a FarmerLoan class where interest_rate is a shared static constant of 7.5% per year. Read N loan applications ("<principal> <years>") and print simple interest (P * R * T / 100) for each to 2 decimal places.',
    inputFormat: 'Line 1: N. Next N lines: principal (float) and years (float).',
    outputFormat: 'N lines: simple interest formatted to 2 decimals.',
    templates: makeOopTemplates(
      `class FarmerLoan:\n    interest_rate = 7.5\n\n    def __init__(self, principal, years):\n        self.principal = principal\n        self.years = years\n\n    def simple_interest(self):\n        # Return P * R * T / 100\n        pass\n\nn = int(input().strip())\nfor _ in range(n):\n    p, t = map(float, input().split())\n    loan = FarmerLoan(p, t)\n    print(f"{loan.simple_interest():.2f}")`,
      `static class FarmerLoan {\n    static double INTEREST_RATE = 7.5;\n    double principal, years;\n    FarmerLoan(double principal, double years) {\n        this.principal = principal;\n        this.years = years;\n    }\n    double simpleInterest() {\n        return 0.0;\n    }\n}`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nfor (int i = 0; i < n; i++) {\n    double p = sc.nextDouble();\n    double t = sc.nextDouble();\n    FarmerLoan loan = new FarmerLoan(p, t);\n    System.out.println(String.format("%.2f", loan.simpleInterest()));\n}`,
      `class FarmerLoan {\n  static INTEREST_RATE = 7.5;\n  constructor(principal, years) {\n    this.principal = principal;\n    this.years = years;\n  }\n  simpleInterest() { return 0; }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\n// Compute simple interest\n`,
    ),
    solutions: makeOopSolutions(
      `class FarmerLoan:\n    interest_rate = 7.5\n\n    def __init__(self, principal, years):\n        self.principal = principal\n        self.years = years\n\n    def simple_interest(self):\n        return (self.principal * FarmerLoan.interest_rate * self.years) / 100.0\n\nn = int(input().strip())\nfor _ in range(n):\n    p, t = map(float, input().split())\n    loan = FarmerLoan(p, t)\n    print(f"{loan.simple_interest():.2f}")`,
      `static class FarmerLoan {\n    static double INTEREST_RATE = 7.5;\n    double principal, years;\n    FarmerLoan(double principal, double years) {\n        this.principal = principal;\n        this.years = years;\n    }\n    double simpleInterest() {\n        return (principal * FarmerLoan.INTEREST_RATE * years) / 100.0;\n    }\n}`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nfor (int i = 0; i < n; i++) {\n    double p = sc.nextDouble();\n    double t = sc.nextDouble();\n    FarmerLoan loan = new FarmerLoan(p, t);\n    System.out.println(String.format("%.2f", loan.simpleInterest()));\n}`,
      `class FarmerLoan {\n  static INTEREST_RATE = 7.5;\n  constructor(principal, years) {\n    this.principal = principal;\n    this.years = years;\n  }\n  simpleInterest() {\n    return (this.principal * FarmerLoan.INTEREST_RATE * this.years) / 100;\n  }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst n = parseInt(lines[0], 10);\nfor (let i = 0; i < n; i++) {\n  const [p, t] = lines[1 + i].trim().split(/\\s+/).map(Number);\n  const loan = new FarmerLoan(p, t);\n  console.log(loan.simpleInterest().toFixed(2));\n}`,
    ),
    explanation:
      'Because every farmer receives the same scheme rate, storing it once as a static class member prevents wasting memory per object and keeps the rate consistent.',
    tests: [
      {input: '2\n10000 2\n5000 4', expected: '1500.00\n1500.00'},
      {input: '1\n20000 1.5', expected: '2250.00'},
      {input: '2\n8000 1\n12000 3', expected: '600.00\n2700.00', hidden: true},
    ],
  },
  {
    id: 169,
    slug: 'oop-singleton-pattern',
    title: 'Singleton AppConfig Pattern',
    kind: 'WRITE',
    section: 'OOP',
    module: 'Static & Class Members',
    topic: 'Singleton Pattern',
    lecture: 3,
    difficulty: 'Medium',
    description:
      'Implement a Singleton AppConfig class accessed via get_instance(). Read two theme names: set theme on the first reference, then fetch a second reference and set theme only if "CHANGE <theme>" is given on line 2. Print "<same_instance>:<theme>" where same_instance is true/false (or True/False → print YES/NO).',
    inputFormat: 'Line 1: initial theme. Line 2: KEEP or a new theme name.',
    outputFormat: 'One line: "YES:<final_theme>".',
    templates: makeOopTemplates(
      `# Singleton AppConfig Pattern\n# Read input using input() and write your solution here\nline = input().strip()`,
      `// Define helper classes here`,
      `// Read input with sc and solve: Singleton AppConfig Pattern`,
      `// Singleton AppConfig Pattern\nconst raw = require('fs').readFileSync(0, 'utf8').trim();\n// Write your solution here`,
    ),
    solutions: makeOopSolutions(
      `class AppConfig:\n    _instance = None\n\n    def __init__(self):\n        self.theme = "light"\n\n    @staticmethod\n    def get_instance():\n        if AppConfig._instance is None:\n            AppConfig._instance = AppConfig()\n        return AppConfig._instance\n\nt1 = input().strip()\nt2 = input().strip()\nc1 = AppConfig.get_instance()\nc1.theme = t1\nc2 = AppConfig.get_instance()\nif t2 != "KEEP":\n    c2.theme = t2\nsame = "YES" if c1 is c2 else "NO"\nprint(f"{same}:{c1.theme}")`,
      `static class AppConfig {\n    private static AppConfig instance = null;\n    String theme = "light";\n    static AppConfig getInstance() {\n        if (instance == null) instance = new AppConfig();\n        return instance;\n    }\n}`,
      `String t1 = sc.nextLine().trim();\nString t2 = sc.nextLine().trim();\nAppConfig c1 = AppConfig.getInstance();\nc1.theme = t1;\nAppConfig c2 = AppConfig.getInstance();\nif (!t2.equals("KEEP")) c2.theme = t2;\nSystem.out.println((c1 == c2 ? "YES" : "NO") + ":" + c1.theme);`,
      `class AppConfig {\n  static instance = null;\n  constructor() { this.theme = 'light'; }\n  static getInstance() {\n    if (!AppConfig.instance) AppConfig.instance = new AppConfig();\n    return AppConfig.instance;\n  }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst c1 = AppConfig.getInstance();\nc1.theme = lines[0].trim();\nconst c2 = AppConfig.getInstance();\nif (lines[1].trim() !== 'KEEP') c2.theme = lines[1].trim();\nconsole.log((c1 === c2 ? 'YES' : 'NO') + ':' + c1.theme);`,
    ),
    explanation:
      'The Singleton pattern guarantees a single shared instance across the entire application so mutating the second reference updates the first.',
    tests: [
      {input: 'dark\nKEEP', expected: 'YES:dark'},
      {input: 'light\ndark', expected: 'YES:dark'},
      {input: 'solarized\nmono', expected: 'YES:mono', hidden: true},
    ],
  },

  // =========================================================================
  // PART 3 · MODULE 3: Inheritance & Association (170–177) — 8 Single-Topic Problems
  // =========================================================================
  {
    id: 170,
    slug: 'oop-single-inheritance',
    title: 'Single Inheritance (Animal -> Dog)',
    kind: 'WRITE',
    section: 'OOP',
    module: 'Inheritance & Association',
    topic: 'Single Inheritance',
    lecture: 4,
    difficulty: 'Easy',
    description:
      'Create a base class Animal with name and an eat() method returning "<name> eats". Derive Dog from Animal adding a bark() method returning "<name> barks". Read a dog name and print both lines.',
    inputFormat: 'One line: dog name.',
    outputFormat: 'Two lines: "<name> eats" then "<name> barks".',
    templates: makeOopTemplates(
      `class Animal:\n    def __init__(self, name):\n        self.name = name\n    def eat(self):\n        return f"{self.name} eats"\n\nclass Dog(Animal):\n    # Add bark()\n    pass\n\nd = Dog(input().strip())\nprint(d.eat())\nprint(d.bark())`,
      `static class Animal {\n    String name;\n    Animal(String name) { this.name = name; }\n    String eat() { return name + " eats"; }\n}\nstatic class Dog extends Animal {\n    Dog(String name) { super(name); }\n    String bark() { return ""; }\n}`,
      `Dog d = new Dog(sc.nextLine().trim());\nSystem.out.println(d.eat());\nSystem.out.println(d.bark());`,
      `class Animal {\n  constructor(name) { this.name = name; }\n  eat() { return \`\${this.name} eats\`; }\n}\nclass Dog extends Animal {\n  bark() { return ''; }\n}\nconst name = require('fs').readFileSync(0, 'utf8').trim();\nconst d = new Dog(name);\nconsole.log(d.eat());\nconsole.log(d.bark());`,
    ),
    solutions: makeOopSolutions(
      `class Animal:\n    def __init__(self, name):\n        self.name = name\n    def eat(self):\n        return f"{self.name} eats"\n\nclass Dog(Animal):\n    def bark(self):\n        return f"{self.name} barks"\n\nd = Dog(input().strip())\nprint(d.eat())\nprint(d.bark())`,
      `static class Animal {\n    String name;\n    Animal(String name) { this.name = name; }\n    String eat() { return name + " eats"; }\n}\nstatic class Dog extends Animal {\n    Dog(String name) { super(name); }\n    String bark() { return name + " barks"; }\n}`,
      `Dog d = new Dog(sc.nextLine().trim());\nSystem.out.println(d.eat());\nSystem.out.println(d.bark());`,
      `class Animal {\n  constructor(name) { this.name = name; }\n  eat() { return \`\${this.name} eats\`; }\n}\nclass Dog extends Animal {\n  bark() { return \`\${this.name} barks\`; }\n}\nconst name = require('fs').readFileSync(0, 'utf8').trim();\nconst d = new Dog(name);\nconsole.log(d.eat());\nconsole.log(d.bark());`,
    ),
    explanation:
      'Dog inherits eat() and name from Animal while adding specialized Dog behavior (bark()).',
    tests: [
      {input: 'Rex', expected: 'Rex eats\nRex barks'},
      {input: 'Bruno', expected: 'Bruno eats\nBruno barks'},
      {input: 'Coco', expected: 'Coco eats\nCoco barks', hidden: true},
    ],
  },
  {
    id: 171,
    slug: 'oop-multilevel-inheritance',
    title: 'Multilevel Inheritance Chain',
    kind: 'WRITE',
    section: 'OOP',
    module: 'Inheritance & Association',
    topic: 'Multilevel Inheritance',
    lecture: 4,
    difficulty: 'Easy',
    description:
      'Build a 3-level chain: LivingBeing (breathe -> "<name>:breathe") -> Animal (move -> "<name>:move") -> Dog (fetch -> "<name>:fetch"). Read a name and call all three methods on a Dog instance.',
    inputFormat: 'One line: name.',
    outputFormat: 'Three lines: breathe, move, and fetch outputs.',
    templates: makeOopTemplates(
      `class LivingBeing:\n    def __init__(self, name):\n        self.name = name\n    def breathe(self):\n        return f"{self.name}:breathe"\n\nclass Animal(LivingBeing):\n    def move(self):\n        return f"{self.name}:move"\n\nclass Dog(Animal):\n    def fetch(self):\n        pass\n\nd = Dog(input().strip())\nprint(d.breathe())\nprint(d.move())\nprint(d.fetch())`,
      `static class LivingBeing {\n    String name;\n    LivingBeing(String name) { this.name = name; }\n    String breathe() { return name + ":breathe"; }\n}\nstatic class Animal extends LivingBeing {\n    Animal(String name) { super(name); }\n    String move() { return name + ":move"; }\n}\nstatic class Dog extends Animal {\n    Dog(String name) { super(name); }\n    String fetch() { return ""; }\n}`,
      `Dog d = new Dog(sc.nextLine().trim());\nSystem.out.println(d.breathe());\nSystem.out.println(d.move());\nSystem.out.println(d.fetch());`,
      `class LivingBeing {\n  constructor(name) { this.name = name; }\n  breathe() { return \`\${this.name}:breathe\`; }\n}\nclass Animal extends LivingBeing {\n  move() { return \`\${this.name}:move\`; }\n}\nclass Dog extends Animal {\n  fetch() { return ''; }\n}\nconst d = new Dog(require('fs').readFileSync(0, 'utf8').trim());\nconsole.log(d.breathe());\nconsole.log(d.move());\nconsole.log(d.fetch());`,
    ),
    solutions: makeOopSolutions(
      `class LivingBeing:\n    def __init__(self, name):\n        self.name = name\n    def breathe(self):\n        return f"{self.name}:breathe"\n\nclass Animal(LivingBeing):\n    def move(self):\n        return f"{self.name}:move"\n\nclass Dog(Animal):\n    def fetch(self):\n        return f"{self.name}:fetch"\n\nd = Dog(input().strip())\nprint(d.breathe())\nprint(d.move())\nprint(d.fetch())`,
      `static class LivingBeing {\n    String name;\n    LivingBeing(String name) { this.name = name; }\n    String breathe() { return name + ":breathe"; }\n}\nstatic class Animal extends LivingBeing {\n    Animal(String name) { super(name); }\n    String move() { return name + ":move"; }\n}\nstatic class Dog extends Animal {\n    Dog(String name) { super(name); }\n    String fetch() { return name + ":fetch"; }\n}`,
      `Dog d = new Dog(sc.nextLine().trim());\nSystem.out.println(d.breathe());\nSystem.out.println(d.move());\nSystem.out.println(d.fetch());`,
      `class LivingBeing {\n  constructor(name) { this.name = name; }\n  breathe() { return \`\${this.name}:breathe\`; }\n}\nclass Animal extends LivingBeing {\n  move() { return \`\${this.name}:move\`; }\n}\nclass Dog extends Animal {\n  fetch() { return \`\${this.name}:fetch\`; }\n}\nconst d = new Dog(require('fs').readFileSync(0, 'utf8').trim());\nconsole.log(d.breathe());\nconsole.log(d.move());\nconsole.log(d.fetch());`,
    ),
    explanation:
      'Multilevel inheritance passes methods transitively from grandparent (LivingBeing) through parent (Animal) down to child (Dog).',
    tests: [
      {input: 'Max', expected: 'Max:breathe\nMax:move\nMax:fetch'},
      {input: 'Bella', expected: 'Bella:breathe\nBella:move\nBella:fetch', hidden: true},
    ],
  },
  {
    id: 172,
    slug: 'oop-super-constructor-chain',
    title: 'Constructor Chaining with super()',
    kind: 'WRITE',
    section: 'OOP',
    module: 'Inheritance & Association',
    topic: 'super() Keyword',
    lecture: 4,
    difficulty: 'Easy',
    description:
      'Create a Person base class storing name and age, and a Student subclass calling super() to initialize Person fields while adding grade. Print "<name> (<age>) - Grade <grade>".',
    inputFormat: 'Three lines: name, age (int), grade (string).',
    outputFormat: 'One line: "<name> (<age>) - Grade <grade>".',
    templates: makeOopTemplates(
      `# Constructor Chaining with super()\n# Read input using input() and write your solution here\nline = input().strip()`,
      `// Define helper classes here`,
      `// Read input with sc and solve: Constructor Chaining with super()`,
      `// Constructor Chaining with super()\nconst raw = require('fs').readFileSync(0, 'utf8').trim();\n// Write your solution here`,
    ),
    solutions: makeOopSolutions(
      `class Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\nclass Student(Person):\n    def __init__(self, name, age, grade):\n        super().__init__(name, age)\n        self.grade = grade\n\nname = input().strip()\nage = int(input().strip())\ngrade = input().strip()\ns = Student(name, age, grade)\nprint(f"{s.name} ({s.age}) - Grade {s.grade}")`,
      `static class Person {\n    String name;\n    int age;\n    Person(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }\n}\nstatic class Student extends Person {\n    String grade;\n    Student(String name, int age, String grade) {\n        super(name, age);\n        this.grade = grade;\n    }\n}`,
      `String name = sc.nextLine().trim();\nint age = Integer.parseInt(sc.nextLine().trim());\nString grade = sc.nextLine().trim();\nStudent s = new Student(name, age, grade);\nSystem.out.println(s.name + " (" + s.age + ") - Grade " + s.grade);`,
      `class Person {\n  constructor(name, age) {\n    this.name = name;\n    this.age = age;\n  }\n}\nclass Student extends Person {\n  constructor(name, age, grade) {\n    super(name, age);\n    this.grade = grade;\n  }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst s = new Student(lines[0].trim(), parseInt(lines[1], 10), lines[2].trim());\nconsole.log(\`\${s.name} (\${s.age}) - Grade \${s.grade}\`);`,
    ),
    explanation:
      'Calling super() invokes the parent constructor first so inherited fields are initialized cleanly before subclass-specific fields.',
    tests: [
      {input: 'Riya\n19\nA', expected: 'Riya (19) - Grade A'},
      {input: 'Dev\n21\nB+', expected: 'Dev (21) - Grade B+'},
      {input: 'Sara\n18\nA+', expected: 'Sara (18) - Grade A+', hidden: true},
    ],
  },
  {
    id: 173,
    slug: 'oop-vehicle-hierarchy',
    title: 'Vehicle Hierarchy (Inherited vs Specialized)',
    kind: 'WRITE',
    section: 'OOP',
    module: 'Inheritance & Association',
    topic: 'Method Specialization',
    lecture: 4,
    difficulty: 'Easy',
    description:
      'Define Vehicle with start() returning "Vehicle starting". Derive Car (overrides start() -> "Car starts with key", adds open_trunk() -> "Trunk opened") and Bike (inherits start(), adds wheelie() -> "Doing wheelie"). Read "CAR" or "BIKE" and print its two actions.',
    inputFormat: 'One line: CAR or BIKE.',
    outputFormat: 'Two lines: start() output, then specialized method output.',
    templates: makeOopTemplates(
      `class Vehicle:\n    def start(self):\n        return "Vehicle starting"\n\nclass Car(Vehicle):\n    def start(self):\n        return "Car starts with key"\n    def open_trunk(self):\n        return "Trunk opened"\n\nclass Bike(Vehicle):\n    def wheelie(self):\n        return "Doing wheelie"\n\nkind = input().strip()\n# Instantiate and print actions\n`,
      `static class Vehicle {\n    String start() { return "Vehicle starting"; }\n}\nstatic class Car extends Vehicle {\n    @Override String start() { return "Car starts with key"; }\n    String openTrunk() { return "Trunk opened"; }\n}\nstatic class Bike extends Vehicle {\n    String wheelie() { return "Doing wheelie"; }\n}`,
      `String kind = sc.nextLine().trim();\n// Instantiate and print actions`,
      `class Vehicle { start() { return 'Vehicle starting'; } }\nclass Car extends Vehicle {\n  start() { return 'Car starts with key'; }\n  openTrunk() { return 'Trunk opened'; }\n}\nclass Bike extends Vehicle {\n  wheelie() { return 'Doing wheelie'; }\n}\nconst kind = require('fs').readFileSync(0, 'utf8').trim();\n// Instantiate and print actions\n`,
    ),
    solutions: makeOopSolutions(
      `class Vehicle:\n    def start(self):\n        return "Vehicle starting"\n\nclass Car(Vehicle):\n    def start(self):\n        return "Car starts with key"\n    def open_trunk(self):\n        return "Trunk opened"\n\nclass Bike(Vehicle):\n    def wheelie(self):\n        return "Doing wheelie"\n\nkind = input().strip()\nif kind == "CAR":\n    c = Car()\n    print(c.start())\n    print(c.open_trunk())\nelse:\n    b = Bike()\n    print(b.start())\n    print(b.wheelie())`,
      `static class Vehicle {\n    String start() { return "Vehicle starting"; }\n}\nstatic class Car extends Vehicle {\n    @Override String start() { return "Car starts with key"; }\n    String openTrunk() { return "Trunk opened"; }\n}\nstatic class Bike extends Vehicle {\n    String wheelie() { return "Doing wheelie"; }\n}`,
      `String kind = sc.nextLine().trim();\nif (kind.equals("CAR")) {\n    Car c = new Car();\n    System.out.println(c.start());\n    System.out.println(c.openTrunk());\n} else {\n    Bike b = new Bike();\n    System.out.println(b.start());\n    System.out.println(b.wheelie());\n}`,
      `class Vehicle { start() { return 'Vehicle starting'; } }\nclass Car extends Vehicle {\n  start() { return 'Car starts with key'; }\n  openTrunk() { return 'Trunk opened'; }\n}\nclass Bike extends Vehicle {\n  wheelie() { return 'Doing wheelie'; }\n}\nconst kind = require('fs').readFileSync(0, 'utf8').trim();\nif (kind === 'CAR') {\n  const c = new Car();\n  console.log(c.start());\n  console.log(c.openTrunk());\n} else {\n  const b = new Bike();\n  console.log(b.start());\n  console.log(b.wheelie());\n}`,
    ),
    explanation:
      'Subclasses can keep inherited methods as-is (Bike.start), override them (Car.start), and introduce specialized methods (openTrunk, wheelie).',
    tests: [
      {input: 'CAR', expected: 'Car starts with key\nTrunk opened'},
      {input: 'BIKE', expected: 'Vehicle starting\nDoing wheelie'},
      {input: 'CAR ', expected: 'Car starts with key\nTrunk opened', hidden: true},
    ],
  },
  {
    id: 174,
    slug: 'oop-plane-hierarchy',
    title: 'Plane Hierarchy (TakeOff, Fly, Land)',
    kind: 'WRITE',
    section: 'OOP',
    module: 'Inheritance & Association',
    topic: 'Hierarchical Inheritance',
    lecture: 4,
    difficulty: 'Easy',
    description:
      'Create a Plane base class with take_off() -> "Taking off" and land() -> "Landing". Subclasses override fly(): CargoPlane -> "Cargo flying low", PassengerPlane -> "Passenger flying medium", FighterPlane -> "Fighter flying high". Read plane type and print take_off, fly, land.',
    inputFormat: 'One line: CARGO, PASSENGER, or FIGHTER.',
    outputFormat: 'Three lines: take_off(), fly(), land().',
    templates: makeOopTemplates(
      `class Plane:\n    def take_off(self): return "Taking off"\n    def fly(self): return "Flying"\n    def land(self): return "Landing"\n\nclass CargoPlane(Plane):\n    def fly(self): return "Cargo flying low"\n\nclass PassengerPlane(Plane):\n    def fly(self): return "Passenger flying medium"\n\nclass FighterPlane(Plane):\n    def fly(self): return "Fighter flying high"\n\nkind = input().strip()\n# Print lifecycle lines\n`,
      `static class Plane {\n    String takeOff() { return "Taking off"; }\n    String fly() { return "Flying"; }\n    String land() { return "Landing"; }\n}\nstatic class CargoPlane extends Plane {\n    @Override String fly() { return "Cargo flying low"; }\n}\nstatic class PassengerPlane extends Plane {\n    @Override String fly() { return "Passenger flying medium"; }\n}\nstatic class FighterPlane extends Plane {\n    @Override String fly() { return "Fighter flying high"; }\n}`,
      `String kind = sc.nextLine().trim();\n// Select plane and print lifecycle`,
      `class Plane {\n  takeOff() { return 'Taking off'; }\n  fly() { return 'Flying'; }\n  land() { return 'Landing'; }\n}\nclass CargoPlane extends Plane { fly() { return 'Cargo flying low'; } }\nclass PassengerPlane extends Plane { fly() { return 'Passenger flying medium'; } }\nclass FighterPlane extends Plane { fly() { return 'Fighter flying high'; } }\nconst kind = require('fs').readFileSync(0, 'utf8').trim();\n// Select plane and print lifecycle\n`,
    ),
    solutions: makeOopSolutions(
      `class Plane:\n    def take_off(self): return "Taking off"\n    def fly(self): return "Flying"\n    def land(self): return "Landing"\n\nclass CargoPlane(Plane):\n    def fly(self): return "Cargo flying low"\n\nclass PassengerPlane(Plane):\n    def fly(self): return "Passenger flying medium"\n\nclass FighterPlane(Plane):\n    def fly(self): return "Fighter flying high"\n\nkind = input().strip()\nif kind == "CARGO":\n    p = CargoPlane()\nelif kind == "PASSENGER":\n    p = PassengerPlane()\nelse:\n    p = FighterPlane()\nprint(p.take_off())\nprint(p.fly())\nprint(p.land())`,
      `static class Plane {\n    String takeOff() { return "Taking off"; }\n    String fly() { return "Flying"; }\n    String land() { return "Landing"; }\n}\nstatic class CargoPlane extends Plane {\n    @Override String fly() { return "Cargo flying low"; }\n}\nstatic class PassengerPlane extends Plane {\n    @Override String fly() { return "Passenger flying medium"; }\n}\nstatic class FighterPlane extends Plane {\n    @Override String fly() { return "Fighter flying high"; }\n}`,
      `String kind = sc.nextLine().trim();\nPlane p;\nif (kind.equals("CARGO")) p = new CargoPlane();\nelse if (kind.equals("PASSENGER")) p = new PassengerPlane();\nelse p = new FighterPlane();\nSystem.out.println(p.takeOff());\nSystem.out.println(p.fly());\nSystem.out.println(p.land());`,
      `class Plane {\n  takeOff() { return 'Taking off'; }\n  fly() { return 'Flying'; }\n  land() { return 'Landing'; }\n}\nclass CargoPlane extends Plane { fly() { return 'Cargo flying low'; } }\nclass PassengerPlane extends Plane { fly() { return 'Passenger flying medium'; } }\nclass FighterPlane extends Plane { fly() { return 'Fighter flying high'; } }\nconst kind = require('fs').readFileSync(0, 'utf8').trim();\nconst p = kind === 'CARGO' ? new CargoPlane() : kind === 'PASSENGER' ? new PassengerPlane() : new FighterPlane();\nconsole.log(p.takeOff());\nconsole.log(p.fly());\nconsole.log(p.land());`,
    ),
    explanation:
      'All plane subtypes reuse takeOff() and land() from Plane while overriding fly() with subtype-specific altitude behavior.',
    tests: [
      {input: 'CARGO', expected: 'Taking off\nCargo flying low\nLanding'},
      {input: 'PASSENGER', expected: 'Taking off\nPassenger flying medium\nLanding'},
      {input: 'FIGHTER', expected: 'Taking off\nFighter flying high\nLanding', hidden: true},
    ],
  },
  {
    id: 175,
    slug: 'oop-has-a-constructor-injection',
    title: 'Has-A Relationship (Constructor Injection)',
    kind: 'WRITE',
    section: 'OOP',
    module: 'Inheritance & Association',
    topic: 'One-to-One Association',
    lecture: 4,
    difficulty: 'Easy',
    description:
      'Model a one-to-one HAS-A relationship: Student has a Laptop injected via the Student constructor. Read student name, laptop brand, and RAM GB, then print "<name> uses <brand> (<ram>GB)".',
    inputFormat: 'Three lines: student name, laptop brand, RAM (int).',
    outputFormat: 'One line: "<name> uses <brand> (<ram>GB)".',
    templates: makeOopTemplates(
      `class Laptop:\n    def __init__(self, brand, ram):\n        self.brand = brand\n        self.ram = ram\n\nclass Student:\n    def __init__(self, name, laptop):\n        self.name = name\n        self.laptop = laptop\n\n    def describe(self):\n        pass\n\nname = input().strip()\nbrand = input().strip()\nram = int(input().strip())\ns = Student(name, Laptop(brand, ram))\nprint(s.describe())`,
      `static class Laptop {\n    String brand;\n    int ram;\n    Laptop(String brand, int ram) { this.brand = brand; this.ram = ram; }\n}\nstatic class Student {\n    String name;\n    Laptop laptop;\n    Student(String name, Laptop laptop) { this.name = name; this.laptop = laptop; }\n    String describe() { return ""; }\n}`,
      `String name = sc.nextLine().trim();\nString brand = sc.nextLine().trim();\nint ram = Integer.parseInt(sc.nextLine().trim());\nStudent s = new Student(name, new Laptop(brand, ram));\nSystem.out.println(s.describe());`,
      `class Laptop {\n  constructor(brand, ram) { this.brand = brand; this.ram = ram; }\n}\nclass Student {\n  constructor(name, laptop) { this.name = name; this.laptop = laptop; }\n  describe() { return ''; }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst s = new Student(lines[0].trim(), new Laptop(lines[1].trim(), parseInt(lines[2], 10)));\nconsole.log(s.describe());`,
    ),
    solutions: makeOopSolutions(
      `class Laptop:\n    def __init__(self, brand, ram):\n        self.brand = brand\n        self.ram = ram\n\nclass Student:\n    def __init__(self, name, laptop):\n        self.name = name\n        self.laptop = laptop\n\n    def describe(self):\n        return f"{self.name} uses {self.laptop.brand} ({self.laptop.ram}GB)"\n\nname = input().strip()\nbrand = input().strip()\nram = int(input().strip())\ns = Student(name, Laptop(brand, ram))\nprint(s.describe())`,
      `static class Laptop {\n    String brand;\n    int ram;\n    Laptop(String brand, int ram) { this.brand = brand; this.ram = ram; }\n}\nstatic class Student {\n    String name;\n    Laptop laptop;\n    Student(String name, Laptop laptop) { this.name = name; this.laptop = laptop; }\n    String describe() { return name + " uses " + laptop.brand + " (" + laptop.ram + "GB)"; }\n}`,
      `String name = sc.nextLine().trim();\nString brand = sc.nextLine().trim();\nint ram = Integer.parseInt(sc.nextLine().trim());\nStudent s = new Student(name, new Laptop(brand, ram));\nSystem.out.println(s.describe());`,
      `class Laptop {\n  constructor(brand, ram) { this.brand = brand; this.ram = ram; }\n}\nclass Student {\n  constructor(name, laptop) { this.name = name; this.laptop = laptop; }\n  describe() { return \`\${this.name} uses \${this.laptop.brand} (\${this.laptop.ram}GB)\`; }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst s = new Student(lines[0].trim(), new Laptop(lines[1].trim(), parseInt(lines[2], 10)));\nconsole.log(s.describe());`,
    ),
    explanation:
      'Constructor injection passes a collaborator object (Laptop) into Student so Student HAS-A Laptop without creating a rigid subclass relationship.',
    tests: [
      {input: 'Ishaan\nMacBook\n16', expected: 'Ishaan uses MacBook (16GB)'},
      {input: 'Diya\nThinkPad\n8', expected: 'Diya uses ThinkPad (8GB)'},
      {input: 'Arjun\nDell XPS\n32', expected: 'Arjun uses Dell XPS (32GB)', hidden: true},
    ],
  },
  {
    id: 176,
    slug: 'oop-setter-di',
    title: 'Setter Dependency Injection',
    kind: 'WRITE',
    section: 'OOP',
    module: 'Inheritance & Association',
    topic: 'Setter Injection',
    lecture: 4,
    difficulty: 'Medium',
    description:
      'Create a NotificationService whose sender can be swapped at runtime via set_sender(). Implement EmailSender ("EMAIL: <msg>") and SmsSender ("SMS: <msg>"). Read a channel ("EMAIL" or "SMS") and a message, inject the sender, and print the result.',
    inputFormat: 'Two lines: channel ("EMAIL" or "SMS"), then message.',
    outputFormat: 'One line: "<channel>: <message>".',
    templates: makeOopTemplates(
      `# Setter Dependency Injection\n# Read input using input() and write your solution here\nline = input().strip()`,
      `// Define helper classes here`,
      `// Read input with sc and solve: Setter Dependency Injection`,
      `// Setter Dependency Injection\nconst raw = require('fs').readFileSync(0, 'utf8').trim();\n// Write your solution here`,
    ),
    solutions: makeOopSolutions(
      `class EmailSender:\n    def send(self, msg): return f"EMAIL: {msg}"\n\nclass SmsSender:\n    def send(self, msg): return f"SMS: {msg}"\n\nclass NotificationService:\n    def __init__(self):\n        self.sender = None\n    def set_sender(self, sender):\n        self.sender = sender\n    def notify(self, msg):\n        return self.sender.send(msg)\n\nchannel = input().strip()\nmsg = input().strip()\nsvc = NotificationService()\nif channel == "EMAIL":\n    svc.set_sender(EmailSender())\nelse:\n    svc.set_sender(SmsSender())\nprint(svc.notify(msg))`,
      `static class EmailSender {\n    String send(String msg) { return "EMAIL: " + msg; }\n}\nstatic class SmsSender {\n    String send(String msg) { return "SMS: " + msg; }\n}\nstatic class NotificationService {\n    Object sender;\n    void setSender(Object sender) { this.sender = sender; }\n    String notifyUser(String msg) {\n        if (sender instanceof EmailSender) return ((EmailSender) sender).send(msg);\n        return ((SmsSender) sender).send(msg);\n    }\n}`,
      `String channel = sc.nextLine().trim();\nString msg = sc.nextLine().trim();\nNotificationService svc = new NotificationService();\nif (channel.equals("EMAIL")) svc.setSender(new EmailSender());\nelse svc.setSender(new SmsSender());\nSystem.out.println(svc.notifyUser(msg));`,
      `class EmailSender { send(msg) { return \`EMAIL: \${msg}\`; } }\nclass SmsSender { send(msg) { return \`SMS: \${msg}\`; } }\nclass NotificationService {\n  setSender(sender) { this.sender = sender; }\n  notify(msg) { return this.sender.send(msg); }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst svc = new NotificationService();\nsvc.setSender(lines[0].trim() === 'EMAIL' ? new EmailSender() : new SmsSender());\nconsole.log(svc.notify(lines[1].trim()));`,
    ),
    explanation:
      'Setter injection decouples the service from concrete senders, allowing dependencies to be switched at runtime without modifying NotificationService.',
    tests: [
      {input: 'EMAIL\nWelcome aboard', expected: 'EMAIL: Welcome aboard'},
      {input: 'SMS\nOTP 4821', expected: 'SMS: OTP 4821'},
      {input: 'EMAIL\nInvoice ready', expected: 'EMAIL: Invoice ready', hidden: true},
    ],
  },
  {
    id: 177,
    slug: 'oop-one-to-many-aggregation',
    title: 'One-to-Many Aggregation (Department)',
    kind: 'WRITE',
    section: 'OOP',
    module: 'Inheritance & Association',
    topic: 'One-to-Many Aggregation',
    lecture: 4,
    difficulty: 'Medium',
    description:
      'Create a Department class that aggregates multiple Staff objects (name, salary). Read department name, N staff members, and print "<dept>: <count> staff, total=<sum>".',
    inputFormat: 'Line 1: dept name. Line 2: N. Next N lines: "<name> <salary>".',
    outputFormat: 'One line: "<dept>: <count> staff, total=<sum>".',
    templates: makeOopTemplates(
      `class Staff:\n    def __init__(self, name, salary):\n        self.name = name\n        self.salary = salary\n\nclass Department:\n    def __init__(self, name):\n        self.name = name\n        self.members = []\n    def add_member(self, s):\n        self.members.append(s)\n    def total_salary(self):\n        pass\n\ndept = Department(input().strip())\nn = int(input().strip())\nfor _ in range(n):\n    nm, sal = input().split()\n    dept.add_member(Staff(nm, int(sal)))\nprint(f"{dept.name}: {len(dept.members)} staff, total={dept.total_salary()}")`,
      `static class Staff {\n    String name;\n    int salary;\n    Staff(String name, int salary) { this.name = name; this.salary = salary; }\n}\nstatic class Department {\n    String name;\n    ArrayList<Staff> members = new ArrayList<>();\n    Department(String name) { this.name = name; }\n    void addMember(Staff s) { members.add(s); }\n    int totalSalary() { return 0; }\n}`,
      `Department dept = new Department(sc.nextLine().trim());\nint n = Integer.parseInt(sc.nextLine().trim());\nfor (int i = 0; i < n; i++) {\n    String[] p = sc.nextLine().trim().split("\\\\s+");\n    dept.addMember(new Staff(p[0], Integer.parseInt(p[1])));\n}\nSystem.out.println(dept.name + ": " + dept.members.size() + " staff, total=" + dept.totalSalary());`,
      `class Staff {\n  constructor(name, salary) { this.name = name; this.salary = salary; }\n}\nclass Department {\n  constructor(name) { this.name = name; this.members = []; }\n  addMember(s) { this.members.push(s); }\n  totalSalary() { return 0; }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\n// Build Department and print summary\n`,
    ),
    solutions: makeOopSolutions(
      `class Staff:\n    def __init__(self, name, salary):\n        self.name = name\n        self.salary = salary\n\nclass Department:\n    def __init__(self, name):\n        self.name = name\n        self.members = []\n    def add_member(self, s):\n        self.members.append(s)\n    def total_salary(self):\n        total = 0\n        for m in self.members:\n            total += m.salary\n        return total\n\ndept = Department(input().strip())\nn = int(input().strip())\nfor _ in range(n):\n    nm, sal = input().split()\n    dept.add_member(Staff(nm, int(sal)))\nprint(f"{dept.name}: {len(dept.members)} staff, total={dept.total_salary()}")`,
      `static class Staff {\n    String name;\n    int salary;\n    Staff(String name, int salary) { this.name = name; this.salary = salary; }\n}\nstatic class Department {\n    String name;\n    ArrayList<Staff> members = new ArrayList<>();\n    Department(String name) { this.name = name; }\n    void addMember(Staff s) { members.add(s); }\n    int totalSalary() {\n        int total = 0;\n        for (int i = 0; i < members.size(); i++) {\n            total += members.get(i).salary;\n        }\n        return total;\n    }\n}`,
      `Department dept = new Department(sc.nextLine().trim());\nint n = Integer.parseInt(sc.nextLine().trim());\nfor (int i = 0; i < n; i++) {\n    String[] p = sc.nextLine().trim().split("\\\\s+");\n    dept.addMember(new Staff(p[0], Integer.parseInt(p[1])));\n}\nSystem.out.println(dept.name + ": " + dept.members.size() + " staff, total=" + dept.totalSalary());`,
      `class Staff {\n  constructor(name, salary) { this.name = name; this.salary = salary; }\n}\nclass Department {\n  constructor(name) { this.name = name; this.members = []; }\n  addMember(s) { this.members.push(s); }\n  totalSalary() {\n    return this.members.reduce((sum, m) => sum + m.salary, 0);\n  }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst dept = new Department(lines[0].trim());\nconst n = parseInt(lines[1], 10);\nfor (let i = 0; i < n; i++) {\n  const [nm, sal] = lines[2 + i].trim().split(/\\s+/);\n  dept.addMember(new Staff(nm, parseInt(sal, 10)));\n}\nconsole.log(\`\${dept.name}: \${dept.members.length} staff, total=\${dept.totalSalary()}\`);`,
    ),
    explanation:
      'Aggregation represents a one-to-many HAS-A container (Department) holding references to independent Staff objects.',
    tests: [
      {input: 'Engineering\n2\nAlice 60000\nBob 75000', expected: 'Engineering: 2 staff, total=135000'},
      {input: 'HR\n1\nMeera 45000', expected: 'HR: 1 staff, total=45000'},
      {input: 'Empty\n0', expected: 'Empty: 0 staff, total=0', hidden: true},
    ],
  },

  // =========================================================================
  // PART 3 · MODULE 4: Polymorphism & Abstraction (178–186) — 9 Single-Topic Problems
  // =========================================================================
  {
    id: 178,
    slug: 'oop-method-overriding-speak',
    title: 'Method Overriding (Animal.speak)',
    kind: 'WRITE',
    section: 'OOP',
    module: 'Polymorphism & Abstraction',
    topic: 'Method Overriding',
    lecture: 5,
    difficulty: 'Easy',
    description:
      'Override speak() in Dog ("Woof"), Cat ("Meow"), and Cow ("Moo"). Read N animal types and print each animal’s sound.',
    inputFormat: 'Line 1: N. Next N lines: DOG, CAT, or COW.',
    outputFormat: 'N lines: the overridden speak() result.',
    templates: makeOopTemplates(
      `class Animal:\n    def speak(self): return "..."\nclass Dog(Animal):\n    def speak(self): return "Woof"\nclass Cat(Animal):\n    def speak(self): return "Meow"\nclass Cow(Animal):\n    def speak(self): return "Moo"\n\nn = int(input().strip())\nfor _ in range(n):\n    t = input().strip()\n    # Dispatch speak()\n`,
      `static class Animal { String speak() { return "..."; } }\nstatic class Dog extends Animal { @Override String speak() { return "Woof"; } }\nstatic class Cat extends Animal { @Override String speak() { return "Meow"; } }\nstatic class Cow extends Animal { @Override String speak() { return "Moo"; } }`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nfor (int i = 0; i < n; i++) {\n    String t = sc.nextLine().trim();\n    // Dispatch speak()\n}`,
      `class Animal { speak() { return '...'; } }\nclass Dog extends Animal { speak() { return 'Woof'; } }\nclass Cat extends Animal { speak() { return 'Meow'; } }\nclass Cow extends Animal { speak() { return 'Moo'; } }\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\n// Dispatch speak()\n`,
    ),
    solutions: makeOopSolutions(
      `class Animal:\n    def speak(self): return "..."\nclass Dog(Animal):\n    def speak(self): return "Woof"\nclass Cat(Animal):\n    def speak(self): return "Meow"\nclass Cow(Animal):\n    def speak(self): return "Moo"\n\nn = int(input().strip())\nfor _ in range(n):\n    t = input().strip()\n    if t == "DOG":\n        a = Dog()\n    elif t == "CAT":\n        a = Cat()\n    else:\n        a = Cow()\n    print(a.speak())`,
      `static class Animal { String speak() { return "..."; } }\nstatic class Dog extends Animal { @Override String speak() { return "Woof"; } }\nstatic class Cat extends Animal { @Override String speak() { return "Meow"; } }\nstatic class Cow extends Animal { @Override String speak() { return "Moo"; } }`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nfor (int i = 0; i < n; i++) {\n    String t = sc.nextLine().trim();\n    Animal a = t.equals("DOG") ? new Dog() : t.equals("CAT") ? new Cat() : new Cow();\n    System.out.println(a.speak());\n}`,
      `class Animal { speak() { return '...'; } }\nclass Dog extends Animal { speak() { return 'Woof'; } }\nclass Cat extends Animal { speak() { return 'Meow'; } }\nclass Cow extends Animal { speak() { return 'Moo'; } }\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst n = parseInt(lines[0], 10);\nfor (let i = 0; i < n; i++) {\n  const t = lines[1 + i].trim();\n  const a = t === 'DOG' ? new Dog() : t === 'CAT' ? new Cat() : new Cow();\n  console.log(a.speak());\n}`,
    ),
    explanation:
      'Method overriding lets each subclass provide its own implementation of speak() while callers invoke the same method name through the base type.',
    tests: [
      {input: '3\nDOG\nCAT\nCOW', expected: 'Woof\nMeow\nMoo'},
      {input: '2\nCOW\nDOG', expected: 'Moo\nWoof', hidden: true},
    ],
  },
  {
    id: 179,
    slug: 'oop-object-equality',
    title: 'Object Equality (equals / __eq__)',
    kind: 'WRITE',
    section: 'OOP',
    module: 'Polymorphism & Abstraction',
    topic: 'Object Equality',
    lecture: 5,
    difficulty: 'Easy',
    description:
      'Two Student objects are considered equal if they share the same numeric ID (even if their names differ). Implement __eq__ / equals(), read two students, and print "EQUAL" or "NOT EQUAL".',
    inputFormat: 'Two lines, each: "<id> <name>".',
    outputFormat: 'One line: "EQUAL" or "NOT EQUAL".',
    templates: makeOopTemplates(
      `# Object Equality (equals / __eq__)\n# Read input using input() and write your solution here\nline = input().strip()`,
      `// Define helper classes here`,
      `// Read input with sc and solve: Object Equality (equals / __eq__)`,
      `// Object Equality (equals / __eq__)\nconst raw = require('fs').readFileSync(0, 'utf8').trim();\n// Write your solution here`,
    ),
    solutions: makeOopSolutions(
      `class Student:\n    def __init__(self, sid, name):\n        self.sid = sid\n        self.name = name\n    def __eq__(self, other):\n        return self.sid == other.sid\n\nid1, n1 = input().split()\nid2, n2 = input().split()\ns1 = Student(int(id1), n1)\ns2 = Student(int(id2), n2)\nprint("EQUAL" if s1 == s2 else "NOT EQUAL")`,
      `static class Student {\n    int sid;\n    String name;\n    Student(int sid, String name) { this.sid = sid; this.name = name; }\n    boolean equalsStudent(Student other) { return this.sid == other.sid; }\n}`,
      `int id1 = sc.nextInt(); String n1 = sc.next();\nint id2 = sc.nextInt(); String n2 = sc.next();\nStudent s1 = new Student(id1, n1);\nStudent s2 = new Student(id2, n2);\nSystem.out.println(s1.equalsStudent(s2) ? "EQUAL" : "NOT EQUAL");`,
      `class Student {\n  constructor(sid, name) { this.sid = sid; this.name = name; }\n  equals(other) { return this.sid === other.sid; }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst [id1, n1] = lines[0].trim().split(/\\s+/);\nconst [id2, n2] = lines[1].trim().split(/\\s+/);\nconst s1 = new Student(Number(id1), n1);\nconst s2 = new Student(Number(id2), n2);\nconsole.log(s1.equals(s2) ? 'EQUAL' : 'NOT EQUAL');`,
    ),
    explanation:
      'Default equality checks memory identity; overriding __eq__ / equals() lets objects compare by logical identity such as a student ID.',
    tests: [
      {input: '101 Aarav\n101 AaravKumar', expected: 'EQUAL'},
      {input: '101 Aarav\n102 Aarav', expected: 'NOT EQUAL'},
      {input: '55 Maya\n55 Maya', expected: 'EQUAL', hidden: true},
    ],
  },
  {
    id: 180,
    slug: 'oop-vector-operator-overloading',
    title: 'Operator Overloading (Vector2D Add)',
    kind: 'WRITE',
    section: 'OOP',
    module: 'Polymorphism & Abstraction',
    topic: 'Operator Overloading',
    lecture: 5,
    difficulty: 'Medium',
    description:
      'Implement a Vector2D class supporting vector addition (__add__ in Python using v1 + v2, add() in Java/JS). Read two vectors (x1 y1 and x2 y2) and print their sum as "(<x>, <y>)".',
    inputFormat: 'Two lines: "x1 y1" and "x2 y2".',
    outputFormat: 'One line: "(<x1+x2>, <y1+y2>)".',
    templates: makeOopTemplates(
      `# Operator Overloading (Vector2D Add)\n# Read input using input() and write your solution here\nline = input().strip()`,
      `// Define helper classes here`,
      `// Read input with sc and solve: Operator Overloading (Vector2D Add)`,
      `// Operator Overloading (Vector2D Add)\nconst raw = require('fs').readFileSync(0, 'utf8').trim();\n// Write your solution here`,
    ),
    solutions: makeOopSolutions(
      `class Vector2D:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n    def __add__(self, other):\n        return Vector2D(self.x + other.x, self.y + other.y)\n    def __str__(self):\n        return f"({self.x}, {self.y})"\n\nx1, y1 = map(int, input().split())\nx2, y2 = map(int, input().split())\nv = Vector2D(x1, y1) + Vector2D(x2, y2)\nprint(str(v))`,
      `static class Vector2D {\n    int x, y;\n    Vector2D(int x, int y) { this.x = x; this.y = y; }\n    Vector2D add(Vector2D other) { return new Vector2D(this.x + other.x, this.y + other.y); }\n    String format() { return "(" + x + ", " + y + ")"; }\n}`,
      `Vector2D v1 = new Vector2D(sc.nextInt(), sc.nextInt());\nVector2D v2 = new Vector2D(sc.nextInt(), sc.nextInt());\nSystem.out.println(v1.add(v2).format());`,
      `class Vector2D {\n  constructor(x, y) { this.x = x; this.y = y; }\n  add(other) { return new Vector2D(this.x + other.x, this.y + other.y); }\n  toString() { return \`(\${this.x}, \${this.y})\`; }\n}\nconst t = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconsole.log(new Vector2D(t[0], t[1]).add(new Vector2D(t[2], t[3])).toString());`,
    ),
    explanation:
      'Python overloads the + operator via __add__, while Java and JavaScript express the same value-object combination via an explicit add() method.',
    tests: [
      {input: '2 3\n4 -1', expected: '(6, 2)'},
      {input: '0 0\n-5 7', expected: '(-5, 7)'},
      {input: '10 20\n30 40', expected: '(40, 60)', hidden: true},
    ],
  },
  {
    id: 181,
    slug: 'oop-abstract-shape-areas',
    title: 'Abstract Shape Areas (Polymorphism)',
    kind: 'WRITE',
    section: 'OOP',
    module: 'Polymorphism & Abstraction',
    topic: 'Abstract Classes',
    lecture: 5,
    difficulty: 'Medium',
    description:
      'Define an abstract Shape base with area(). Implement Circle(r), Rect(w, h), and Triangle(b, h). Read N shapes and print each area to 2 decimals (use pi = 3.141592653589793).',
    inputFormat: 'Line 1: N. Next N lines: "CIRCLE r", "RECT w h", or "TRI b h".',
    outputFormat: 'N lines: area rounded to 2 decimal places.',
    templates: makeOopTemplates(
      `import math\n\nclass Shape:\n    def area(self): raise NotImplementedError()\n\nclass Circle(Shape):\n    def __init__(self, r): self.r = r\n    def area(self): return math.pi * self.r * self.r\n\nclass Rect(Shape):\n    def __init__(self, w, h): self.w = w; self.h = h\n    def area(self): return self.w * self.h\n\nclass Triangle(Shape):\n    def __init__(self, b, h): self.b = b; self.h = h\n    def area(self): return 0.5 * self.b * self.h\n\nn = int(input().strip())\n# Read shapes and print areas\n`,
      `static abstract class Shape { abstract double area(); }\nstatic class Circle extends Shape {\n    double r; Circle(double r) { this.r = r; }\n    @Override double area() { return Math.PI * r * r; }\n}\nstatic class Rect extends Shape {\n    double w, h; Rect(double w, double h) { this.w = w; this.h = h; }\n    @Override double area() { return w * h; }\n}\nstatic class Triangle extends Shape {\n    double b, h; Triangle(double b, double h) { this.b = b; this.h = h; }\n    @Override double area() { return 0.5 * b * h; }\n}`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nfor (int i = 0; i < n; i++) {\n    String[] p = sc.nextLine().trim().split("\\\\s+");\n    // Instantiate Shape and print area()\n}`,
      `class Shape { area() { throw new Error('Abstract'); } }\nclass Circle extends Shape {\n  constructor(r) { super(); this.r = r; }\n  area() { return Math.PI * this.r * this.r; }\n}\nclass Rect extends Shape {\n  constructor(w, h) { super(); this.w = w; this.h = h; }\n  area() { return this.w * this.h; }\n}\nclass Triangle extends Shape {\n  constructor(b, h) { super(); this.b = b; this.h = h; }\n  area() { return 0.5 * this.b * this.h; }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\n// Print each area\n`,
    ),
    solutions: makeOopSolutions(
      `import math\n\nclass Shape:\n    def area(self): return 0.0\n\nclass Circle(Shape):\n    def __init__(self, r): self.r = r\n    def area(self): return math.pi * self.r * self.r\n\nclass Rect(Shape):\n    def __init__(self, w, h): self.w = w; self.h = h\n    def area(self): return self.w * self.h\n\nclass Triangle(Shape):\n    def __init__(self, b, h): self.b = b; self.h = h\n    def area(self): return 0.5 * self.b * self.h\n\nn = int(input().strip())\nfor _ in range(n):\n    p = input().split()\n    if p[0] == "CIRCLE":\n        sh = Circle(float(p[1]))\n    elif p[0] == "RECT":\n        sh = Rect(float(p[1]), float(p[2]))\n    else:\n        sh = Triangle(float(p[1]), float(p[2]))\n    print(f"{sh.area():.2f}")`,
      `static abstract class Shape { abstract double area(); }\nstatic class Circle extends Shape {\n    double r; Circle(double r) { this.r = r; }\n    @Override double area() { return Math.PI * r * r; }\n}\nstatic class Rect extends Shape {\n    double w, h; Rect(double w, double h) { this.w = w; this.h = h; }\n    @Override double area() { return w * h; }\n}\nstatic class Triangle extends Shape {\n    double b, h; Triangle(double b, double h) { this.b = b; this.h = h; }\n    @Override double area() { return 0.5 * b * h; }\n}`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nfor (int i = 0; i < n; i++) {\n    String[] p = sc.nextLine().trim().split("\\\\s+");\n    Shape sh;\n    if (p[0].equals("CIRCLE")) sh = new Circle(Double.parseDouble(p[1]));\n    else if (p[0].equals("RECT")) sh = new Rect(Double.parseDouble(p[1]), Double.parseDouble(p[2]));\n    else sh = new Triangle(Double.parseDouble(p[1]), Double.parseDouble(p[2]));\n    System.out.println(String.format("%.2f", sh.area()));\n}`,
      `class Shape { area() { throw new Error('Abstract'); } }\nclass Circle extends Shape {\n  constructor(r) { super(); this.r = r; }\n  area() { return Math.PI * this.r * this.r; }\n}\nclass Rect extends Shape {\n  constructor(w, h) { super(); this.w = w; this.h = h; }\n  area() { return this.w * this.h; }\n}\nclass Triangle extends Shape {\n  constructor(b, h) { super(); this.b = b; this.h = h; }\n  area() { return 0.5 * this.b * this.h; }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst n = parseInt(lines[0], 10);\nfor (let i = 0; i < n; i++) {\n  const p = lines[1 + i].trim().split(/\\s+/);\n  let sh;\n  if (p[0] === 'CIRCLE') sh = new Circle(parseFloat(p[1]));\n  else if (p[0] === 'RECT') sh = new Rect(parseFloat(p[1]), parseFloat(p[2]));\n  else sh = new Triangle(parseFloat(p[1]), parseFloat(p[2]));\n  console.log(sh.area().toFixed(2));\n}`,
    ),
    explanation:
      'An abstract base class establishes a shared contract (area()) so polymorphic code can handle Circle, Rect, and Triangle uniformly.',
    tests: [
      {input: '3\nCIRCLE 1\nRECT 4 5\nTRI 6 4', expected: '3.14\n20.00\n12.00'},
      {input: '2\nCIRCLE 2\nRECT 3 7', expected: '12.57\n21.00', hidden: true},
    ],
  },
  {
    id: 182,
    slug: 'oop-plane-polymorphic-dispatch',
    title: 'Polymorphic Dispatch (Unified Runner)',
    kind: 'WRITE',
    section: 'OOP',
    module: 'Polymorphism & Abstraction',
    topic: 'Runtime Polymorphism',
    lecture: 5,
    difficulty: 'Easy',
    description:
      'Write a single helper function dispatch(plane) that accepts any Plane subclass and returns plane.fly(). Read N plane names on one line (CARGO, JET, GLIDER) and print each fly() output.',
    inputFormat: 'One line: space-separated plane types.',
    outputFormat: 'One line per plane: "<TYPE>: <fly description>".',
    templates: makeOopTemplates(
      `class Plane:\n    def fly(self): return "flying"\nclass Cargo(Plane):\n    def fly(self): return "CARGO: heavy lift"\nclass Jet(Plane):\n    def fly(self): return "JET: supersonic"\nclass Glider(Plane):\n    def fly(self): return "GLIDER: silent soar"\n\ndef dispatch(p):\n    return p.fly()\n\nfor token in input().split():\n    # Build subclass and call dispatch(p)\n    pass`,
      `static class Plane { String fly() { return "flying"; } }\nstatic class Cargo extends Plane { @Override String fly() { return "CARGO: heavy lift"; } }\nstatic class Jet extends Plane { @Override String fly() { return "JET: supersonic"; } }\nstatic class Glider extends Plane { @Override String fly() { return "GLIDER: silent soar"; } }\nstatic String dispatch(Plane p) { return p.fly(); }`,
      `String[] tokens = sc.nextLine().trim().split("\\\\s+");\nfor (String t : tokens) {\n    // Call dispatch(p)\n}`,
      `class Plane { fly() { return 'flying'; } }\nclass Cargo extends Plane { fly() { return 'CARGO: heavy lift'; } }\nclass Jet extends Plane { fly() { return 'JET: supersonic'; } }\nclass Glider extends Plane { fly() { return 'GLIDER: silent soar'; } }\nfunction dispatch(p) { return p.fly(); }\n// Process tokens\n`,
    ),
    solutions: makeOopSolutions(
      `class Plane:\n    def fly(self): return "flying"\nclass Cargo(Plane):\n    def fly(self): return "CARGO: heavy lift"\nclass Jet(Plane):\n    def fly(self): return "JET: supersonic"\nclass Glider(Plane):\n    def fly(self): return "GLIDER: silent soar"\n\ndef dispatch(p):\n    return p.fly()\n\nfor token in input().split():\n    if token == "CARGO":\n        p = Cargo()\n    elif token == "JET":\n        p = Jet()\n    else:\n        p = Glider()\n    print(dispatch(p))`,
      `static class Plane { String fly() { return "flying"; } }\nstatic class Cargo extends Plane { @Override String fly() { return "CARGO: heavy lift"; } }\nstatic class Jet extends Plane { @Override String fly() { return "JET: supersonic"; } }\nstatic class Glider extends Plane { @Override String fly() { return "GLIDER: silent soar"; } }\nstatic String dispatch(Plane p) { return p.fly(); }`,
      `String[] tokens = sc.nextLine().trim().split("\\\\s+");\nfor (int i = 0; i < tokens.length; i++) {\n    String t = tokens[i];\n    Plane p = t.equals("CARGO") ? new Cargo() : t.equals("JET") ? new Jet() : new Glider();\n    System.out.println(dispatch(p));\n}`,
      `class Plane { fly() { return 'flying'; } }\nclass Cargo extends Plane { fly() { return 'CARGO: heavy lift'; } }\nclass Jet extends Plane { fly() { return 'JET: supersonic'; } }\nclass Glider extends Plane { fly() { return 'GLIDER: silent soar'; } }\nfunction dispatch(p) { return p.fly(); }\nconst tokens = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/);\nfor (const t of tokens) {\n  const p = t === 'CARGO' ? new Cargo() : t === 'JET' ? new Jet() : new Glider();\n  console.log(dispatch(p));\n}`,
    ),
    explanation:
      'One polymorphic helper dispatch(p) operates on the base Plane reference, selecting the actual subclass method at runtime.',
    tests: [
      {
        input: 'CARGO JET GLIDER',
        expected: 'CARGO: heavy lift\nJET: supersonic\nGLIDER: silent soar',
      },
      {input: 'JET CARGO', expected: 'JET: supersonic\nCARGO: heavy lift', hidden: true},
    ],
  },
  {
    id: 183,
    slug: 'oop-isinstance-type-check',
    title: 'Type Checking (isinstance / instanceof)',
    kind: 'WRITE',
    section: 'OOP',
    module: 'Polymorphism & Abstraction',
    topic: 'Runtime Type Inspection',
    lecture: 5,
    difficulty: 'Easy',
    description:
      'Store a mixed list of Dog and Cat instances (both extending Animal). Use isinstance() (Python) or instanceof (Java/JS) to count how many are Dogs and how many are Cats. Print "Dogs=<d> Cats=<c>".',
    inputFormat: 'One line: space-separated tokens of DOG and CAT.',
    outputFormat: 'One line: "Dogs=<d> Cats=<c>".',
    templates: makeOopTemplates(
      `class Animal: pass\nclass Dog(Animal): pass\nclass Cat(Animal): pass\n\npets = [Dog() if t == "DOG" else Cat() for t in input().split()]\n# Count using isinstance()\n`,
      `static class Animal {}\nstatic class Dog extends Animal {}\nstatic class Cat extends Animal {}`,
      `String[] tokens = sc.nextLine().trim().split("\\\\s+");\nArrayList<Animal> pets = new ArrayList<>();\nfor (int i = 0; i < tokens.length; i++) {\n    pets.add(tokens[i].equals("DOG") ? new Dog() : new Cat());\n}\n// Count using instanceof`,
      `class Animal {}\nclass Dog extends Animal {}\nclass Cat extends Animal {}\nconst tokens = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/);\nconst pets = tokens.map((t) => (t === 'DOG' ? new Dog() : new Cat()));\n// Count using instanceof\n`,
    ),
    solutions: makeOopSolutions(
      `class Animal:\n    pass\nclass Dog(Animal):\n    pass\nclass Cat(Animal):\n    pass\n\npets = [Dog() if t == "DOG" else Cat() for t in input().split()]\ndogs = 0\ncats = 0\nfor p in pets:\n    if isinstance(p, Dog):\n        dogs += 1\n    elif isinstance(p, Cat):\n        cats += 1\nprint(f"Dogs={dogs} Cats={cats}")`,
      `static class Animal {}\nstatic class Dog extends Animal {}\nstatic class Cat extends Animal {}`,
      `String[] tokens = sc.nextLine().trim().split("\\\\s+");\nArrayList<Animal> pets = new ArrayList<>();\nfor (int i = 0; i < tokens.length; i++) {\n    pets.add(tokens[i].equals("DOG") ? new Dog() : new Cat());\n}\nint dogs = 0;\nint cats = 0;\nfor (int i = 0; i < pets.size(); i++) {\n    Animal p = pets.get(i);\n    if (p instanceof Dog) dogs++;\n    else if (p instanceof Cat) cats++;\n}\nSystem.out.println("Dogs=" + dogs + " Cats=" + cats);`,
      `class Animal {}\nclass Dog extends Animal {}\nclass Cat extends Animal {}\nconst tokens = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/);\nconst pets = tokens.map((t) => (t === 'DOG' ? new Dog() : new Cat()));\nlet dogs = 0, cats = 0;\nfor (const p of pets) {\n  if (p instanceof Dog) dogs++;\n  else if (p instanceof Cat) cats++;\n}\nconsole.log(\`Dogs=\${dogs} Cats=\${cats}\`);`,
    ),
    explanation:
      'Runtime type inspection checks an object’s concrete class within a polymorphic collection.',
    tests: [
      {input: 'DOG CAT DOG DOG CAT', expected: 'Dogs=3 Cats=2'},
      {input: 'CAT CAT', expected: 'Dogs=0 Cats=2'},
      {input: 'DOG', expected: 'Dogs=1 Cats=0', hidden: true},
    ],
  },
  {
    id: 184,
    slug: 'oop-interface-loose-coupling',
    title: 'Interface & Loose Coupling (Payments)',
    kind: 'WRITE',
    section: 'OOP',
    module: 'Polymorphism & Abstraction',
    topic: 'Interfaces & Loose Coupling',
    lecture: 5,
    difficulty: 'Medium',
    description:
      'Define a PaymentMethod contract with pay(amount). Implement CardPayment (2% fee, "CARD paid <total>") and UpiPayment (0% fee, "UPI paid <total>"). Read method and amount, and print total rounded to 2 decimals.',
    inputFormat: 'One line: "CARD <amt>" or "UPI <amt>".',
    outputFormat: 'One line: "<method> paid <total>".',
    templates: makeOopTemplates(
      `class PaymentMethod:\n    def pay(self, amount): return ""\n\nclass CardPayment(PaymentMethod):\n    def pay(self, amount): return f"CARD paid {amount * 1.02:.2f}"\n\nclass UpiPayment(PaymentMethod):\n    def pay(self, amount): return f"UPI paid {amount:.2f}"\n\nmethod, amt = input().split()\n# Execute via PaymentMethod contract\n`,
      `interface PaymentMethod { String pay(double amount); }\nstatic class CardPayment implements PaymentMethod {\n    public String pay(double amount) { return "CARD paid " + String.format("%.2f", amount * 1.02); }\n}\nstatic class UpiPayment implements PaymentMethod {\n    public String pay(double amount) { return "UPI paid " + String.format("%.2f", amount); }\n}`,
      `String method = sc.next();\ndouble amt = sc.nextDouble();\n// Execute via PaymentMethod reference`,
      `class PaymentMethod { pay() { throw new Error('Abstract'); } }\nclass CardPayment extends PaymentMethod {\n  pay(amount) { return \`CARD paid \${(amount * 1.02).toFixed(2)}\`; }\n}\nclass UpiPayment extends PaymentMethod {\n  pay(amount) { return \`UPI paid \${amount.toFixed(2)}\`; }\n}\nconst [method, amtStr] = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Execute payment\n`,
    ),
    solutions: makeOopSolutions(
      `class PaymentMethod:\n    def pay(self, amount): return ""\n\nclass CardPayment(PaymentMethod):\n    def pay(self, amount): return f"CARD paid {amount * 1.02:.2f}"\n\nclass UpiPayment(PaymentMethod):\n    def pay(self, amount): return f"UPI paid {amount:.2f}"\n\nmethod, amt = input().split()\npay_obj = CardPayment() if method == "CARD" else UpiPayment()\nprint(pay_obj.pay(float(amt)))`,
      `interface PaymentMethod { String pay(double amount); }\nstatic class CardPayment implements PaymentMethod {\n    public String pay(double amount) { return "CARD paid " + String.format("%.2f", amount * 1.02); }\n}\nstatic class UpiPayment implements PaymentMethod {\n    public String pay(double amount) { return "UPI paid " + String.format("%.2f", amount); }\n}`,
      `String method = sc.next();\ndouble amt = sc.nextDouble();\nPaymentMethod payObj = method.equals("CARD") ? new CardPayment() : new UpiPayment();\nSystem.out.println(payObj.pay(amt));`,
      `class PaymentMethod { pay() { throw new Error('Abstract'); } }\nclass CardPayment extends PaymentMethod {\n  pay(amount) { return \`CARD paid \${(amount * 1.02).toFixed(2)}\`; }\n}\nclass UpiPayment extends PaymentMethod {\n  pay(amount) { return \`UPI paid \${amount.toFixed(2)}\`; }\n}\nconst [method, amtStr] = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/);\nconst payObj = method === 'CARD' ? new CardPayment() : new UpiPayment();\nconsole.log(payObj.pay(parseFloat(amtStr)));`,
    ),
    explanation:
      'Programming to an interface keeps checkout logic loosely coupled: new payment providers can be added without modifying existing payment callers.',
    tests: [
      {input: 'CARD 100', expected: 'CARD paid 102.00'},
      {input: 'UPI 250', expected: 'UPI paid 250.00'},
      {input: 'CARD 50', expected: 'CARD paid 51.00', hidden: true},
    ],
  },
  {
    id: 185,
    slug: 'oop-lambda-score-filter',
    title: 'Lambda / Functional Filter & Transform',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Lambda Map/Filter/Reduce',
    topic: 'Lambdas & Callbacks',
    lecture: 5,
    difficulty: 'Easy',
    description:
      'Read a threshold T and a line of integer scores. Using a predicate/lambda check (score >= T), keep passing scores, double each kept score, and print them space-separated (or "NONE" if empty).',
    inputFormat: 'Line 1: threshold T. Line 2: space-separated integers.',
    outputFormat: 'One line: space-separated doubled passing scores, or "NONE".',
    templates: makeOopTemplates(
      `# Lambda / Functional Filter & Transform\n# Read input using input() and write your solution here\nline = input().strip()`,
      `// Define helper classes here`,
      `// Read input with sc and solve: Lambda / Functional Filter & Transform`,
      `// Lambda / Functional Filter & Transform\nconst raw = require('fs').readFileSync(0, 'utf8').trim();\n// Write your solution here`,
    ),
    solutions: makeOopSolutions(
      `t = int(input().strip())\nscores = list(map(int, input().split()))\npassed = [x * 2 for x in scores if x >= t]\nprint(" ".join(map(str, passed)) if passed else "NONE")`,
      `static int applyBonus(int x) { return x * 2; }`,
      `int t = Integer.parseInt(sc.nextLine().trim());\nString[] parts = sc.nextLine().trim().split("\\\\s+");\nStringBuilder sb = new StringBuilder();\nfor (int i = 0; i < parts.length; i++) {\n    int s = Integer.parseInt(parts[i]);\n    if (s >= t) {\n        if (sb.length() > 0) sb.append(" ");\n        sb.append(applyBonus(s));\n    }\n}\nSystem.out.println(sb.length() > 0 ? sb.toString() : "NONE");`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst t = parseInt(lines[0], 10);\nconst scores = lines[1].trim().split(/\\s+/).map(Number);\nconst passed = scores.filter((s) => s >= t).map((s) => s * 2);\nconsole.log(passed.length ? passed.join(' ') : 'NONE');`,
    ),
    explanation:
      'Passing small predicate and transform functions decouples filtering logic from iteration.',
    tests: [
      {input: '50\n30 50 75 40 90', expected: '100 150 180'},
      {input: '80\n10 20 30', expected: 'NONE'},
      {input: '60\n60 61', expected: '120 122', hidden: true},
    ],
  },
  {
    id: 186,
    slug: 'oop-enum-order-status',
    title: 'Enum Workflow (OrderStatus)',
    kind: 'WRITE',
    section: 'OOP',
    module: 'Polymorphism & Abstraction',
    topic: 'Enums',
    lecture: 5,
    difficulty: 'Easy',
    description:
      'Model OrderStatus as an enum with states PENDING, SHIPPED, DELIVERED, and CANCELLED. Read the current state and print the next valid state (PENDING -> SHIPPED, SHIPPED -> DELIVERED, DELIVERED -> DELIVERED, CANCELLED -> CANCELLED).',
    inputFormat: 'One line: status name.',
    outputFormat: 'One line: next status name.',
    templates: makeOopTemplates(
      `class OrderStatus:\n    PENDING = "PENDING"\n    SHIPPED = "SHIPPED"\n    DELIVERED = "DELIVERED"\n    CANCELLED = "CANCELLED"\n\nstatus = input().strip()\n# Print next state\n`,
      `enum OrderStatus { PENDING, SHIPPED, DELIVERED, CANCELLED }`,
      `String status = sc.nextLine().trim();\n// Print next OrderStatus`,
      `const OrderStatus = Object.freeze({\n  PENDING: 'PENDING',\n  SHIPPED: 'SHIPPED',\n  DELIVERED: 'DELIVERED',\n  CANCELLED: 'CANCELLED',\n});\nconst status = require('fs').readFileSync(0, 'utf8').trim();\n// Print next status\n`,
    ),
    solutions: makeOopSolutions(
      `class OrderStatus:\n    PENDING = "PENDING"\n    SHIPPED = "SHIPPED"\n    DELIVERED = "DELIVERED"\n    CANCELLED = "CANCELLED"\n\nstatus = input().strip()\nif status == OrderStatus.PENDING:\n    print(OrderStatus.SHIPPED)\nelif status == OrderStatus.SHIPPED:\n    print(OrderStatus.DELIVERED)\nelif status == OrderStatus.DELIVERED:\n    print(OrderStatus.DELIVERED)\nelse:\n    print(OrderStatus.CANCELLED)`,
      `enum OrderStatus { PENDING, SHIPPED, DELIVERED, CANCELLED }`,
      `String status = sc.nextLine().trim();\nif (status.equals("PENDING")) System.out.println("SHIPPED");\nelse if (status.equals("SHIPPED")) System.out.println("DELIVERED");\nelse if (status.equals("DELIVERED")) System.out.println("DELIVERED");\nelse System.out.println("CANCELLED");`,
      `const OrderStatus = Object.freeze({\n  PENDING: 'PENDING',\n  SHIPPED: 'SHIPPED',\n  DELIVERED: 'DELIVERED',\n  CANCELLED: 'CANCELLED',\n});\nconst status = require('fs').readFileSync(0, 'utf8').trim();\nconst nextMap = {\n  [OrderStatus.PENDING]: OrderStatus.SHIPPED,\n  [OrderStatus.SHIPPED]: OrderStatus.DELIVERED,\n  [OrderStatus.DELIVERED]: OrderStatus.DELIVERED,\n  [OrderStatus.CANCELLED]: OrderStatus.CANCELLED,\n};\nconsole.log(nextMap[status] || OrderStatus.CANCELLED);`,
    ),
    explanation:
      'Enums constrain a variable to a fixed set of named constants, preventing typos and making state transitions explicit.',
    tests: [
      {input: 'PENDING', expected: 'SHIPPED'},
      {input: 'SHIPPED', expected: 'DELIVERED'},
      {input: 'DELIVERED', expected: 'DELIVERED'},
      {input: 'CANCELLED', expected: 'CANCELLED', hidden: true},
    ],
  },
];
