export class City {
  constructor(name, condition, temp, wind, humidity, icon) {
    this._name = name;
    this._condition = condition;
    this._temp = temp;
    this._wind = wind;
    this._humidity = humidity;
    this._icon = icon;
  }
  get name() {
    return this._name;
  }
  get condition() {
    return this._condition;
  }
  get temp() {
    return this._temp;
  }
  get wind() {
    return this._wind;
  }
  get humidity() {
    return this._humidity;
  }
  get icon() {
    return this._icon;
  }
}
