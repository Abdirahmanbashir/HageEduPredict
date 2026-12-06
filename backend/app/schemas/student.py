
from typing import Literal
from pydantic import BaseModel, Field


class StudentInput(BaseModel):

    # Student information
    school: Literal["GP", "MS"]
    sex: Literal["F", "M"]
    age: int = Field(ge=15, le=22)
    address: Literal["U", "R"]
    famsize: Literal["LE3", "GT3"]
    Pstatus: Literal["T", "A"]

    # Parents' education and occupations
    Medu: int = Field(ge=0, le=4)
    Fedu: int = Field(ge=0, le=4)

    Mjob: Literal[
        "teacher", "health", "services", "at_home", "other"
    ]

    Fjob: Literal[
        "teacher", "health", "services", "at_home", "other"
    ]

    # Student circumstances
    reason: Literal["home", "reputation", "course", "other"]
    guardian: Literal["mother", "father", "other"]

    traveltime: int = Field(ge=1, le=4)
    studytime: int = Field(ge=1, le=4)
    failures: int = Field(ge=0, le=3)
    

    # Educational support
    schoolsup: Literal["yes", "no"]
    famsup: Literal["yes", "no"]
    paid: Literal["yes", "no"]
    activities: Literal["yes", "no"]
    nursery: Literal["yes", "no"]
    higher: Literal["yes", "no"]

    # Lifestyle and personal circumstances
    internet: Literal["yes", "no"]
    romantic: Literal["yes", "no"]

    famrel: int = Field(ge=1, le=5)
    freetime: int = Field(ge=1, le=5)
    goout: int = Field(ge=1, le=5)
    Dalc: int = Field(ge=1, le=5)
    Walc: int = Field(ge=1, le=5)
    health: int = Field(ge=1, le=5)
    absences: int = Field(ge=0)


class PredictionResponse(BaseModel):
    predicted_grade: float
    risk_probability: float
    risk_status: str
    risk_threshold: float
    grade_scale: str
