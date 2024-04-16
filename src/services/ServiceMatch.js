const Match = require('../app/api/mmc/models/Match')
const Team = require('../app/api/mmc/models/Team')

const allTeams = []
const statusError = { serverError: true }
const move = ['Passe', 'Lançamento']
const visitingTeamMoves = {
    defense: [
        [0, 1, 3, 4, 6, 7],
        [1, 2, 4, 5, 7, 8],
        [2,5, 8],
        [0, 1, 3, 4, 6,7],
        [1, 2, 4, 5, 7, 8],
        [2, 5, 8],
        [1, 3, 4, 6, 7],
        [1, 2, 4, 5, 7, 8],
        [2, 5, 8]
    ],
    attack: [
        [0, 3],
        [0, 1, 3, 4],
        [1, 2, 4, 5],
        [3],
        [0, 1, 3, 4, 6, 7],
        [1, 2, 4, 5, 7, 8],
        [0, 3, 6],
        [3, 4, 6, 7],
        [4, 5, 7, 8]
    ]
}

const homeTeamMoves = {
    defense: [
        [0, 3, 6],
        [0, 1, 3, 4, 6, 7],
        [1, 2, 4, 5, 7, 8],
        [0, 3, 6],
        [0, 1, 3, 4, 6, 7],
        [1, 2, 4, 5, 7, 8],
        [0, 3, 6],
        [0, 1, 3, 4, 6, 7],
        [1, 2, 4, 5, 7, 8]
    ],
    attack: [
        [0, 1, 3, 4],
        [1, 2, 4, 5],
        [2, 5],
        [0, 1, 3, 4, 6, 7],
        [1, 2, 4, 5, 7, 8],
        [5],
        [3, 4, 6, 7],
        [4, 5, 7, 8],
        [5, 8]
    ]
}
const moves = [
]
const ServiceMatch = {

    initGame: async function (match) {
        let contador = 0;
        const limite = time; // timer
        const temp1 = []
        let date = new Date()

        const intervalId = setInterval(() => {
            const numeroAleatorio = Math.floor(Math.random() * 101);
            console.log('Número aleatório gerado:', numeroAleatorio);
            temp1.push(numeroAleatorio)
            contador++;
            numbers[id] = { 'primeiro': temp1 }

            if (contador >= limite) {
                clearInterval(intervalId);
                console.log('Fim do primeiro tempo.');
                // intervalor(intervalo, id)
            }
        }, 1000); // 1 segundo
    },

    getAllTeams: async function () {
        try {
            console.log('Search teams')
            const teams = await Team.find()
            return allTeams.push(...teams)
        } catch (error) {
            console.log(error)
            return statusError
        }

    },

    delay: function (dl = 3000) {
        return new Promise(resolve => setTimeout(resolve, dl));
    },

    moves: function (ballPosition = 4, teamPlayer = true) {
        let ball = ballPosition
        let team = teamPlayer
        if (team) {
            console.log('Team A')
            return this.homeTeamMove(ball)
        } else {
            console.log('Team B')
            return this.visitingTeamMove(ball)
        }
    },

    homeTeamMove: function (ballPosition) {
        let prob = 0
        switch (ballPosition) {
            case 0:
                prob = this.randomProbability()
                if (prob < 0.5) {
                    console.log('continuar')
                    return this.stay(ballPosition, true)
                } else if (prob < 1) {
                    console.log('passar')
                    return this.playTheBall(ballPosition, true)
                }
                break;
            case 1:
                prob = this.randomProbability()
                if (prob < 0.3) {
                    console.log('voltar')
                    return this.toGoBack(ballPosition, true)
                } else if (prob < 0.66) {
                    console.log('continuar')
                    return this.stay(ballPosition, true)
                } else if (prob < 1) {
                    console.log('passar')
                    return this.playTheBall(ballPosition, true)
                }
                break;
            case 2:
                prob = this.randomProbability()
                if (prob < 0.01) {
                    console.log('chutar')
                    return this.kickTheBall(ballPosition, true)
                } else if (prob < 0.2) {
                    console.log('cruzar')
                    return this.crossTheBall(ballPosition, true)
                } else if (prob < 6) {
                    console.log('passar')
                    return this.playTheBall(ballPosition, true)
                } else if (prob < 1) {
                    console.log('voltar')
                    return this.toGoBack(ballPosition, true)
                }
                break;
            case 3:
                prob = this.randomProbability()
                if (prob < 0.5) {
                    console.log('continuar')
                    return this.stay(ballPosition, true)
                } else if (prob < 1) {
                    console.log('passar')
                    return this.playTheBall(ballPosition, true)
                }
                break;
            case 4:
                prob = this.randomProbability()
                if (prob < 0.3) {
                    console.log('voltar')
                    return this.toGoBack(ballPosition, true)
                } else if (prob < 0.66) {
                    console.log('continuar')
                    return this.stay(ballPosition, true)
                } else if (prob < 1) {
                    console.log('passar')
                    return this.playTheBall(ballPosition, true)
                }
                break;
            case 5:
                prob = this.randomProbability()
                if (prob < 0.3) {
                    console.log('chutar')
                    return this.kickTheBall(ballPosition, true)
                } else if (prob < 6) {
                    console.log('passar')
                    return this.playTheBall(ballPosition, true)
                } else if (prob < 1) {
                    console.log('voltar')
                    return this.toGoBack(ballPosition, true)
                }
                break;
            case 6:
                prob = this.randomProbability()
                if (prob < 0.5) {
                    console.log('continuar')
                    return this.stay(ballPosition, true)
                } else if (prob < 1) {
                    console.log('passar')
                    return this.playTheBall(ballPosition, true)
                }
                break;
            case 7:
                prob = this.randomProbability()
                if (prob < 0.3) {
                    console.log('voltar')
                    return this.toGoBack(ballPosition, true)
                } else if (prob < 0.66) {
                    console.log('continuar')
                    return this.stay(ballPosition, true)
                } else if (prob < 1) {
                    console.log('passar')
                    return this.playTheBall(ballPosition, true)
                }
                break;
            case 8:
                prob = this.randomProbability()
                if (prob < 0.01) {
                    console.log('chutar')
                    return this.kickTheBall(ballPosition, true)
                } else if (prob < 0.2) {
                    console.log('cruzar')
                    return this.crossTheBall(ballPosition, true)
                } else if (prob < 6) {
                    console.log('passar')
                    return this.playTheBall(ballPosition, true)
                } else if (prob < 1) {
                    console.log('voltar')
                    return this.toGoBack(ballPosition, true)
                }
                break;
            default:
                break;
        }
    },

    visitingTeamMove: function (ballPosition) {
        let prob = 0
        switch (ballPosition) {
            case 0:
                prob = this.randomProbability()
                if (prob < 0.01) {
                    console.log('chutar')
                    return this.kickTheBall(ballPosition, false)
                } else if (prob < 0.2) {
                    console.log('cruzar')
                    return this.crossTheBall(ballPosition, false)
                } else if (prob < 6) {
                    console.log('passar')
                    return this.playTheBall(ballPosition, false)
                } else if (prob < 1) {
                    console.log('voltar')
                    return this.toGoBack(ballPosition, false)
                }
                break;
            case 1:
                prob = this.randomProbability()
                if (prob < 0.3) {
                    console.log('voltar')
                    return this.toGoBack(ballPosition, false)
                } else if (prob < 0.66) {
                    console.log('continuar')
                    return this.stay(ballPosition, false)
                } else if (prob < 1) {
                    console.log('passar')
                    return this.playTheBall(ballPosition, false)
                }
                break;
            case 2:
                prob = this.randomProbability()
                if (prob < 0.5) {
                    console.log('continuar')
                    return this.stay(ballPosition, false)
                } else if (prob < 1) {
                    console.log('passar')
                    return this.playTheBall(ballPosition, false)
                }
                break;
            case 3:
                prob = this.randomProbability()
                if (prob < 0.3) {
                    console.log('chutar')
                    return this.kickTheBall(ballPosition, false)
                } else if (prob < 6) {
                    console.log('passar')
                    return this.playTheBall(ballPosition, false)
                } else if (prob < 1) {
                    console.log('voltar')
                    return this.toGoBack(ballPosition, false)
                }
                break;
            case 4:
                prob = this.randomProbability()
                if (prob < 0.3) {
                    console.log('voltar')
                    return this.toGoBack(ballPosition, false)
                } else if (prob < 0.66) {
                    console.log('continuar')
                    return this.stay(ballPosition, false)
                } else if (prob < 1) {
                    console.log('passar')
                    return this.playTheBall(ballPosition, false)
                }
                break;
            case 5:
                prob = this.randomProbability()
                if (prob < 0.5) {
                    console.log('continuar')
                    return this.stay(ballPosition, false)
                } else if (prob < 1) {
                    console.log('passar')
                    return this.playTheBall(ballPosition, false)
                }
                break;
            case 6:
                prob = this.randomProbability()
                if (prob < 0.01) {
                    console.log('chutar')
                    return this.kickTheBall(ballPosition, false)
                } else if (prob < 0.2) {
                    console.log('cruzar')
                    return this.crossTheBall(ballPosition, false)
                } else if (prob < 6) {
                    console.log('passar')
                    return this.playTheBall(ballPosition, false)
                } else if (prob < 1) {
                    console.log('voltar')
                    return this.toGoBack(ballPosition, false)
                }
                break;
            case 7:
                prob = this.randomProbability()
                if (prob < 0.3) {
                    console.log('voltar')
                    return this.toGoBack(ballPosition, false)
                } else if (prob < 0.66) {
                    console.log('continuar')
                    return this.stay(ballPosition, false)
                } else if (prob < 1) {
                    console.log('passar')
                    return this.playTheBall(ballPosition, false)
                }
                break;
            case 8:
                prob = this.randomProbability()
                if (prob < 0.5) {
                    console.log('continuar')
                    return this.stay(ballPosition, false)
                } else if (prob < 1) {
                    console.log('passar')
                    return this.playTheBall(ballPosition, false)
                }
                break;
            default:
                break;
        }

    },

    stay: function (ballPosition, team) {
        let ball = 0
        const prob = this.randomProbability()
        if (prob < 0.7) {
            console.log('acertou')
            if (team) {
                ball = this.random(homeTeamMoves.attack[ballPosition].length)
            } else {
                ball = this.random(homeTeamMoves.attack[ballPosition].length)
            }
            console.log(ball)
            return [ball, team, 1]
        } else {
            console.log('errou')
            return [ballPosition, !team, 0]
        }

    },

    toGoBack: function (ballPosition, team) {
        let ball = 0
        const prob = this.randomProbability()
        if (prob < 0.9) {
            console.log('acertou')
            if (team) {
                ball = this.random(homeTeamMoves.defense[ballPosition].length)
            } else {
                ball = this.random(homeTeamMoves.defense[ballPosition].length)
            }
            console.log(ball)
            return [ball, team, 2]
        } else {
            console.log('errou')
            return [ballPosition, !team, 0]
        }

    },

    playTheBall: function (ballPosition, team) {
        let ball = 0
        const prob = this.randomProbability()
        if (prob < 0.5) {
            console.log('acertou')
            if (team) {
                ball = this.random(homeTeamMoves.attack[ballPosition].length)
            } else {
                ball = this.random(homeTeamMoves.attack[ballPosition].length)
            }
            console.log(ball)
            return [ball, team, 3]
        } else {
            console.log('errou')
            return [ballPosition, !team, 0]
        }

    },

    kickTheBall: function (ballPosition, team) {
        let ball = 0
        const prob = this.randomProbability()
        if (prob < 0.2) {
            console.log('acertou o gol')
            if (team) {
                ball = 5
            } else {
                ball = 3
            }
            console.log(ball)
            return [ball, team, 4]
        } else {
            console.log('errou')
            return [ballPosition, !team, 0]
        }

    },

    crossTheBall: function (ballPosition, team) {
        let ball = 0
        const prob = this.randomProbability()
        if (prob < 0.4) {
            console.log('Cruzou pro gol')
            if (team) {
                ball = 5
            } else {
                ball = 3
            }
            console.log(ball)
            return [ball, team, 5]
        } else {
            console.log('errou')
            return [ballPosition, !team, 0]
        }

    },

    randomProbability: function () {
        return Math.random(1);
    },

    random: function (max) {
        return Math.floor(Math.random() * max);
    },

}

module.exports = ServiceMatch;